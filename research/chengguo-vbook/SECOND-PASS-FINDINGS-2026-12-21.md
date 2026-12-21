# ChengGuoDJ / VBook — second-pass findings (2026-12-21)

## Goal
Repair poster covers and preserve VBook's own native player controls / automatic CC. Do not replace the VBook CC feature with a custom subtitle system.

## Confirmed from current VBook API documentation
Source: https://github.com/Darkrai9x/vbook-extensions/blob/master/extension-api.md

- Video pipeline is detail -> toc -> chap -> track.
- `track.js` supports three resolvers: `native`, `auto`, `webview`.
- `native` requires a direct absolute media URL (HLS/MP4/etc.) and passes request headers such as Referer.
- `auto` resolves a page in a headless WebView and then plays extracted media natively.
- `webview` is the visible embedded-page path. The API docs explicitly state that `subtitles`, `timeSkip`, `audios`, and DRM do not apply to embedded webview playback.
- Therefore, keep ChengGuo's direct HLS/MP4 result on `type: "native"` whenever the API supplies a direct media URL. Use `auto` only if the API supplies a watch/embed page and it can be resolved. Do not use visible `webview` for the ordinary playback path if native controls/CC are required.
- The docs describe `subtitles` as explicit VTT/SRT tracks. This project must not fabricate such tracks as a replacement for the user's desired VBook built-in automatic CC.

## Confirmed cover API behavior
- VBook joins relative URLs with a host; protocol-relative URLs beginning `//` are not treated as absolute. Normalize them to `https:`.
- VBook fetches a cover with Referer set to the item's page/detail URL by default.
- A list/detail item may set `referrerpolicy: "origin"` or `"no-referrer"`. The setting also applies to fallback images.
- This makes Referer behavior a concrete test axis for the missing-cover bug, not a guess.

## Current ChengGuo site observations
- Current homepage is reachable at https://chengguodj.com/ and currently renders drama sections and detail links.
- A current detail route was reachable: https://chengguodj.com/drama/web-1856129862
- A current episode route was reachable: https://chengguodj.com/play/web-1856129862/1
- Web text extraction did not expose the actual cover URLs or playback API payload; the current API host `api2.chengguodj.com` is not readable through the web page fetcher. The VBook extension runtime / browser network log is still needed to validate the live API payload.

## Code-level defect found in the available legacy source
In the available legacy `helper.js`, `cgPlainCover(row)` currently chooses fallback this way:
```js
var fallback = typeof cover === "string" ? row.cover_fallback_url : (cover && cover.fallback_url) || "";
```
When `row.cover` is an object, a top-level `row.cover_fallback_url` is ignored. Also, protocol-relative primary/fallback URLs are not normalized. This can produce an empty cover even when the API returned a usable fallback.

Recommended safe normalization:
1. Read primary from string `cover` or `cover.url`.
2. Read fallback independently: prefer `cover.fallback_url`, then `row.cover_fallback_url`.
3. Normalize `//host/path` to `https://host/path`.
4. Preserve known full HTTPS URLs. Rewrite only known legacy image hosts when there is evidence the API's host mapping is still valid; do not rewrite arbitrary hosts.
5. Return both `cover` and `referrerpolicy` on list/search items and detail response.
6. Test `referrerpolicy: "origin"` first, then `no-referrer`, against the actual image host in VBook. The docs support both, but no policy has yet been proven correct for ChengGuo's current CDN.

## Important limitation / next validation
- The original accepted Alpha 0.2 source/binary has not been recovered from the current Library or runtime. The available old ZIPs are reference builds, not Alpha 2.
- Do not label a rebuild from those reference ZIPs as a preservation patch of Alpha 2.
- Next technical validation should capture one real API detail response and one episode response from VBook/browser, including cover object shape, fallback field, CDN host, HTTP status, and media URL. Then test the cover URL with default Referer, `origin`, and `no-referrer`; test playback using native direct media and verify the VBook `...`/CC menu in the installed app.
