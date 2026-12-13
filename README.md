# Weather Field Manual — Dynamic Storms

[Read the manual online](https://wone-creator.github.io/dynamic-storms-manual/)
· [Download the v1.0.1 PDF](https://github.com/wone-creator/dynamic-storms-manual/releases/download/v1.0.1/Dynamic-Storms-Weather-Field-Manual-v1.0.1.pdf)
· [Dynamic Storms on Steam Workshop](https://steamcommunity.com/sharedfiles/filedetails/?id=3845916445)

This repository contains the English web edition with Chapters 1–6
and Appendices A–D, with 27 numbered figures, two front-panel diagrams and three downloadable IC10 examples. It keeps
the manual's typography and paper palette while allowing the text to reflow on
phones. The online and print editions cover Dynamic Storms 1.0.1.

## Build from a clean clone

Install Node.js 22 or newer, then run this single command from the repository root:

```sh
npm ci && npm run build && npm run check
```

On Windows PowerShell 5, use `cmd /c "npm ci && npm run build && npm run check"`.
Output is `dist/`. Run `npm run preview`, then visit
`http://127.0.0.1:4173/dynamic-storms-manual/`. You can also open `dist/index.html`
directly. The site needs no JavaScript or remote font service to read it.

## Structure

- `manual/en/`: Markdown chapter text with JSON front matter and a shared `site.json`.
- `manual/en/figures.json`: translatable figure captions, labels and chart legends.
- `templates/figures/`: shared vector geometry and label placement, without baked-in text.
- `assets/`: language-neutral artwork, styles, self-hosted OFL fonts and IC10 downloads.
- `tools/`: renderer, build, local server, browser review and external-link check.
- `tests/`: source/build and translation-boundary checks.
- `docs/`: provenance, figure inventory and the source synchronization policy.

All interface labels and content live in language source files. Stable IDs preserve
section links when headings are translated. Future language directories are discovered
by the build; see `CONTRIBUTING.md`. Non-Latin font support is deliberately deferred.

## Typography and chapter navigation

Orbitron SemiBold (600) is the confirmed heading font; Inter is used for body text
and diagram labels. The heading fallback stack is Orbitron, Russo One, Noto Sans SC,
Noto Sans JP, Noto Sans KR, then sans-serif. Only Orbitron is currently self-hosted
from that stack; translations must supply and validate any needed fallback fonts.
Michroma is retained as an unused comparison asset and excluded from the deployed site.
The build converts the active fonts to WOFF2 without removing glyphs. Original
TTF files and font licenses stay in the source repository; only WOFF2 and licenses deploy.

Previous/Next chapter and appendix links follow the reading order in each locale's
`site.json`. Section and figure cross-references now use web anchors. The complete
PDF remains available as a separate download.

Appendix C uses the approved brief-alert IC10 example and supplies the three-station
arrival script as a download. The 1.0.1 PDF and in-game manual now use the same
brief-alert listing. Chapter 5 also clarifies damage while the player is away or underground.
The web edition includes the same PDF for offline use. See `docs/release-1.0.1-sync.md`.

## Browser checks

With Chrome installed, run `npm run verify:browser`. If Chrome is not in its usual
Windows location, set `CHROME_PATH` to the executable. It saves desktop and 390 px
screenshots and checks overflow, font loading, anchors, HTTP errors, table scrolling,
diagram labels, and a French-label layout fixture. The fixture checks longer strings;
it is not a French edition or an automated test of Chrome's translation service.
`review/` is local evidence and is not deployed. Check live downloads separately with
`npm run check:links`.
Run `npm run verify:full` for all ten sections at desktop and phone widths, including
cross-page links, figure-label bounds and overlaps, image loading and document overflow.
It saves a JSON report and figure screenshots under `review/full-manual/`.
The Workshop listing is public and is included in the external-link check.

For browser translation, open the local preview in Chrome, right-click and choose
Translate, then select French. Chapter 2 is at `en/mission-environment.html`.
Reload before retranslating after changes. SECURE's letters, coordinates, units and
chart readings use `translate="no"`; diagram labels and captions remain live HTML.
Large diagrams scroll within their own region on phones so labels stay readable.

## Hosting

The verification workflow builds each push and pull request and saves a review
artifact. To deploy a reviewed version, run **Publish reviewed manual** in GitHub
Actions on the main branch. GitHub Pages serves only the contents of `dist/`.

Original manual text and artwork are CC BY 4.0; third-party imagery and font software
are excluded from that grant. See `NOTICE.md`, `LICENSE`, and each font's `OFL.txt`.
