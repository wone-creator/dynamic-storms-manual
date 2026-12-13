# Release 1.0.1 synchronization

On December 12, 2026 the [v1.0.1 PDF](https://github.com/wone-creator/dynamic-storms-manual/releases/tag/v1.0.1)
was published on GitHub. The public download matched the reviewed SHA-256.
The [online manual](https://wone-creator.github.io/dynamic-storms-manual/) uses the same PDF.

Chapter
5.3 now explains that exposed equipment can take damage while the player is away
or underground. The in-game manual and print PDF now use this web edition's
brief-alert IC10 behavior. The displayed code and three downloadable scripts remain
identical to `docs/ic10-baseline.json`.

The PDF has 93 pages: Appendix C spans 84–89, Appendix D spans 90–93. It is copied
unchanged from the mod's reviewed export into
`assets/downloads/Dynamic-Storms-Weather-Field-Manual-v1.0.1.pdf`.
The download is relative to the web assets, so both the root page and chapter
pages work locally and on GitHub Pages without waiting for a separate release URL.
The older GitHub v1.0 release remains available; it was not overwritten.

All ten source files declare source version 1.0.1; revision dates only change for
changed content or folio metadata. Existing diagrams, fonts, layout and translation
protection remain intact. The optional foreword redesign and additional language
fonts are deferred.

Validation: source/build suite; full desktop/phone review of all ten sections;
local PDF link resolution and signature. The mod repository separately records
the independent 93-page PDF render/text/font/link checks.

For future updates, review the manual locally. Run `npm run build`,
`npm run check` and `npm run verify:full` after any further content changes.
