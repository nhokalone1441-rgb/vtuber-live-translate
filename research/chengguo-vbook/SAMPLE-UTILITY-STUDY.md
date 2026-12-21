# Video utility comparison recovered from the earlier conversation

These are the reference utilities/sites the user asked us to study from the video-utility catalogue image. The old conversation's retrievable notes record these observations; no source ZIP for these named samples was attached in the accessible chat/library files.

| Reference | Observation recorded in the earlier chat | What is useful to study |
|---|---|---|
| HuangGuoAI | JSON API; separate image/video CDN; requests need the correct Referer | API extraction, CDN URL normalization, request headers |
| FreeReels (user called it FreeReal) | Very little useful server HTML; likely JavaScript/dynamic loading | Dynamic page data and browser-side loading |
| 2048AI | HTML was not publicly readable in the earlier inspection | Do not assume a DOM scraper can read its content; needs browser/network evidence |
| AllShorts / short-drama sample | JavaScript web app; metadata and episode list were visible, while published plugin scripts were encrypted | Detail/episode model, dynamic loading, AI subtitle fallback history |
| Hồng quả | Server-rendered HTML exposed categories, posters, titles and detail links | HTML extraction as a simpler fallback |
| JavML, Hsex TV/Hsex, Tiểu Bạch TV | Names were listed in the user's reference image; the earlier retrievable notes do not contain verified implementation details | Do not invent technical claims without their actual packages or observable responses |

## AllShorts public extension repository evidence

Public repository: https://github.com/Darkrai9x/vbook-extensions

The published AllShorts manifest currently declares:
- `metadata.type = "video"`
- `metadata.encrypt = true`
- scripts: `explore`, `genre`, `search`, `detail`, `toc`, `chap`, `track`
- a configurable domain and modest connection settings.

The repository's visible history records:
- adding the AllShorts video extension;
- adding AI subtitle fallback;
- decrypting sealed API responses and guiding Cloudflare handling;
- replaying the fetch User-Agent with the Cloudflare clearance cookie;
- loading explore sections independently.

The published ZIP's script files are encrypted. We inspected its manifest and commit history, not the hidden script internals. The project should not claim otherwise.

## Lessons for ChengGuo

- Separate API extraction from visible page rendering.
- Keep exact Referer / Origin behavior for media and image CDNs.
- Do not assume a cover URL is usable just because the API returns a string.
- Keep episode titles stable and unique; VBook uses track titles as server identity.
- Preserve the app's native player route when built-in CC is required.
