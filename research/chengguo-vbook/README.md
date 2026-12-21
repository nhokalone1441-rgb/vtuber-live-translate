# ChengGuo VBook — recovery workspace

This branch is isolated from `main`. It is a research/staging area for the ChengGuo VBook extension.

## User-approved target

Restore the accepted ChengGuo VBook Alpha 0.2 as the base and produce Alpha 0.3 with only the requested fixes:
- Restore film cover display.
- Restore the VBook player's native `...` / automatic CC settings behavior.
- Preserve working video playback, translation, search, film selection, and episode selection.
- Do not replace VBook's own CC with a custom subtitle renderer.

## Recovered project history

- Alpha 0.1 was installed and played video; the in-video CC path worked.
- Alpha 2 / `ChengGuo_VBook_Alpha_0.2.zip` was accepted by the user on 2026-12-21.
- The actual Alpha 0.2 ZIP/source is not present in the currently accessible Library. Do not silently substitute the Dec 11 legacy ZIPs as Alpha 2.
- The three recovered legacy ZIPs are reference material only:
  - `ChengguoDJ-vBook-Video.zip`
  - `ChengguoDJ-vBook-extension-v1.zip`
  - `ChengguoDJ-vBook-extension-v2.zip`

## Legacy ChengGuo API findings

The recovered Video ZIP uses:
- API host: `https://api2.chengguodj.com`
- Website: `https://chengguodj.com`
- Image CDN: `https://imgpublic.ycomesc.live`
- `cgPlainCover(row)` to normalize `cover`, object `cover.url`, and fallback URL fields, including host rewriting.
- `detail.js` passes both `cover` and `cover_fallback_url` into `cgItem`, returns `cover`, and sets `locale: "zh-CN"`.
- `toc.js` creates episode rows; `chap.js` returns a track list; `track.js` resolves HLS/MP4 to `type: "native"`.

These functions are useful references, not a substitute for the accepted Alpha 2 code.

## VBook API research

Reference repository: https://github.com/Darkrai9x/vbook-extensions

Current VBook video pipeline:
`detail.js -> toc.js -> chap.js -> track.js`

Important playback contract:
- `chap.js` must return an array of tracks such as `[{title, data}]`; track titles must be unique and non-empty.
- `track.js` resolvers are `native`, `auto`, or `webview`.
- `native` is for direct media URLs such as HLS/MP4 and supports a `subtitles` array.
- `auto` accepts a page URL and tries to extract the stream.
- `webview` is for pages that must render in their own player; the documented webview path does not support `subtitles`, `timeSkip`, `audios`, or `drm`.

Do not infer that VBook's automatic CC setting is equivalent to adding a custom subtitle source. Preserve the accepted Alpha 2 player behavior and verify the native app's menu.

## AllShorts reference

AllShorts is a real VBook video extension in the public VBook extension repository:
- Manifest version 6, `type: "video"`, `encrypt: true`.
- Script map includes `explore`, `genre`, `search`, `detail`, `toc`, `chap`, and `track`.
- Git history includes commits for AI subtitle fallback, decrypting sealed API responses, Cloudflare clearance handling, replaying the fetch User-Agent, and loading explore sections independently.
- Its published plugin ZIP is encrypted; the manifest and history are inspectable, but do not claim its script internals were read.

## Hard rule

Never label a reconstructed legacy build as Alpha 0.3. Alpha 0.3 must be based on the accepted Alpha 0.2 source and regression-tested in VBook.
