# ChengGuoDJ Hybrid Test 0.3 — implementation record

Date: 2026-12-21

## User acceptance criteria
- Film covers display in lists and detail.
- Keep ChengGuoDJ website appearance.
- Translate text shown on the website.
- Preserve VBook's own `...` player menu and automatic CC.

## Reference study
- The VBook extension API's current video resolver documentation distinguishes `native`, `auto`, and `webview`.
- Current `webview` resolver behavior: first attempts headless media extraction and native playback; if extraction fails, embeds the original page. This is the best documented single-path compromise for retaining a native-player opportunity while preserving the site page as fallback.
- When native playback is used, it is the correct route to retain VBook's native player controls. Embedded WebView playback has documented limitations: subtitles, audio tracks, timeSkip and danmaku do not apply.
- VBook's image runtime supports per-item `referrerpolicy`; `no-referrer` and `origin` are valid candidates, but the correct ChengGuo CDN policy still requires on-device testing.
- VBook runtime includes CryptoJS; the old ChengGuo API scripts referenced a nonexistent local `crypto.js` via `load()`. The experimental package removes that invalid load and uses the runtime global.
- AllShorts sample archive stored in the research branch is encrypted, so it was not treated as decoded source. Its public manifest/script layout and commit history were used only as structural reference, not as proof of its internal player implementation.

## Confirmed legacy defects / changes
1. `cgPlainCover()` ignored `row.cover_fallback_url` whenever `row.cover` was an object.
2. Protocol-relative image URLs (`//cdn/...`) were not normalized to HTTPS.
3. The old package called `load('crypto.js')` but shipped no such file.
4. `track.js` now sends the original episode page to VBook's `webview` hybrid resolver. Newer VBook runtime tries to extract a direct media URL first; if successful it plays natively, otherwise it embeds the original ChengGuo page.

## Experimental package
- Local artifact: `/mnt/data/ChengGuoDJ_VBook_Hybrid_Experimental_0.3.zip`
- Label: **Hybrid (Test) 0.3**. It is not Alpha 2 and is not represented as a reconstruction of Alpha 2.
- Validation completed: manifest JSON parses; every manifest script exists; all JS files pass `node --check`; four cover URL normalization/fallback test cases pass; ZIP integrity test passes.
- Validation not completed: installation/runtime execution in the VBook Android app; actual CDN cover fetch; actual WebView DOM translation; actual native `...` / automatic CC visibility.

## Important product limitation
The VBook extension API does not expose a documented JavaScript-injection hook for translating the ChengGuo page's live DOM. The extension can localize its own labels/metadata, but translating all visible website text requires a translation feature in the VBook app/WebView/browser layer. Likewise, if the player falls back to embedded WebView, VBook documents that native subtitle/player controls are not available there. The hybrid resolver only gives the app a chance to use native playback when it can extract media.

## Next on-device test sequence
1. Install the ZIP in VBook.
2. Open home/search and confirm posters load.
3. Open a detail page and confirm its cover.
4. Open an episode; check whether VBook extracts media and switches to native playback.
5. If native: verify `...` and automatic CC.
6. If embedded: verify the ChengGuo page is visible; record that native CC is unavailable in this fallback mode.
7. Verify which cover referrer policy the ChengGuo CDN accepts; current test uses `no-referrer`.
8. Verify whether VBook's own page translation feature can translate live Chinese DOM text.
