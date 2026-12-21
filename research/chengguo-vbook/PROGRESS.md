# Recovered milestone timeline

## Alpha 0.1 — 2026-12-21

User-installed milestone:
- ZIP name recorded in the old conversation: `ChengGuo_VBook_alpha_0.1.zip`.
- User confirmed installation and video playback.
- In-video automatic CC/translation worked.
- Known defects at that milestone: missing covers, duplicated/malformed episode labels, and ChengGuo website UI text not translated.
- The exact Alpha 0.1 ZIP bytes/source are also not available in the current Library/session; only its historical sandbox path was recorded. Do not reuse that old sandbox path.

## Alpha 0.2 / Alpha 2 — 2026-12-21

- User later accepted `ChengGuo_VBook_Alpha_0.2.zip`.
- This is the required base for Alpha 0.3.
- The old conversation records acceptance and requested follow-up fixes, but does not contain the binary bytes, attachment ID, repository path, or a current-session sandbox file.
- Do not rebuild from the Dec 11 legacy ZIPs and mislabel it Alpha 0.2.

## Alpha 0.3 requested scope

- Restore cover display.
- Restore the VBook native player's `...` and built-in automatic CC settings.
- Preserve the accepted Alpha 0.2 website translation and every working browse/search/detail/episode/playback feature.
- No custom subtitle replacement.

## Current workspace

Research branch: `work/chengguo-vbook-research`

This branch contains VBook API research and utility comparisons. It is not yet an Alpha 0.3 package. The exact Alpha 0.2 source must be restored before safely applying the patch and exporting the final ZIP.
