# Player / CC integration findings

## Resolver distinction that matters for the requested native CC menu

The current VBook extension API explicitly distinguishes:
- `native`: direct media URL; VBook's native player handles playback.
- `auto`: a headless WebView opens the watch/embed page, extracts the media URL, then plays that media natively. It does not display the source webpage.
- `webview`: embeds the webpage/player visibly. The API documentation explicitly says `subtitles`, `timeSkip`, `audios`, and `drm` do not apply to this path.

Therefore, if the user's goal is to restore the native player overflow menu and built-in automatic CC, do not resolve the episode to visible `webview` playback. Prefer a direct `native` media URL; use `auto` only when the extension has a watch/embed page but cannot directly extract the media. Use visible `webview` only as a last resort, because it bypasses native subtitle/player capabilities.

## Hybrid design to preserve website translation and native playback

Where Alpha 2 already translates the ChengGuo catalog/detail text, preserve that browsing/metadata path. Independently resolve the chosen episode to a direct HLS/MP4 URL in `track.js` and return `type: "native"`. If only a watch-page URL is available, try `type: "auto"` so VBook can extract the stream and still play it natively.

Do not add an external `subtitles` array merely to force the CC menu: that field represents explicit subtitle tracks, not the app's own automatic CC setting. Verify the overflow menu in VBook after native playback is restored.
