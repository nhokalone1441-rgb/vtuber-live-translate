# Cover repair findings (patch candidate)

## Confirmed by the VBook API contract

The current VBook extension API says:
- A cover is requested with `Referer` set to the item's page URL (or the detail URL).
- List/search/explore items and `detail.js` may set `referrerpolicy` beside `cover`.
- Supported values include `no-referrer` and `origin`.
- Protocol-relative cover URLs (`//cdn/...`) are not treated as absolute; prefix them with `https:`.
- If a cover is actually encrypted/scrambled, VBook supports a cover URL fragment `#script=cover.js`, where `cover.js` returns bare base64 image bytes. Do not use this unless the image response is confirmed encrypted.

## Confirmed defect in the recovered legacy helper

Current `cgPlainCover(row)` reads:
- primary: `row.cover` or `row.cover.url`
- fallback: `row.cover_fallback_url` only when `cover` is a string; otherwise only `cover.fallback_url`

If the API returns an object in `row.cover` and a separate top-level `row.cover_fallback_url`, the existing function ignores the top-level fallback. This should be corrected by checking both locations regardless of the primary type.

It also rejects a protocol-relative primary URL instead of normalizing it to HTTPS.

## Safe patch direction for Alpha 0.3

1. Preserve the primary URL exactly when it is a valid absolute URL.
2. Normalize protocol-relative URLs to HTTPS.
3. If primary is absent/invalid, try `cover.fallback_url`, then `row.cover_fallback_url`, then known top-level fallback fields.
4. Rewrite only the known legacy image hosts already identified by the original project; never rewrite an unknown host speculatively.
5. Add `referrerpolicy: "origin"` to list items and detail output as the first test, because it preserves the ChengGuo origin while omitting the full detail path. If the image host explicitly requires no Referer, test `no-referrer` separately in VBook.
6. Validate the returned URL in the actual VBook image loader, not only by opening it in a desktop browser.

## Do not confuse these two things

- VBook's `subtitles` array in `track.js` describes external subtitle tracks.
- The user's request is to restore the native VBook player `...` / automatic CC settings. Do not inject a fabricated subtitle track or replace the app's built-in CC.
