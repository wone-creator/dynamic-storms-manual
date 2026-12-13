# Figure and copy audit — complete English web edition

Chapter 1 uses the released manual's folios 6–10. There are no image assets on
those pages. Table 1.1 is generated as a semantic HTML table, with all cells and
headers in the chapter source. Callout labels are in `manual/en/site.json`.

No baked-in figure text exceptions exist in Chapter 1. No old proof HTML, PDFs,
game asset bundles, shader source, or mod repository history is copied into this repository.
The PDF is linked to its existing GitHub release attachment.

The chapter inventory below covers the 27 numbered figures selected for the web
edition, rather than copying the print renderer's complete artwork directory.

Prose was reconciled against the released `book.json` folios, using the chapter
draft for semantic structure. `source-baseline.json` records hashes of both inputs.
Chapter 1 web-only edits: stable anchors, warning wrappers, working web cross-references,
and preview/navigation labels. No gameplay wording was intentionally changed.

## Chapter 2

Source: released folios 11–22, reconciled with `ManualChapter02Draft.md`.
The draft omits the four daily-temperature charts that appear on release folios
18–19; the web chapter includes those charts and their explanatory copy.
Input hashes and the artwork inventory are recorded in `chapter-02-baseline.json`.

| Figure | Original vector source | Web treatment |
| --- | --- | --- |
| 2.1 Survey coordinates | survey-coordinates-04.svg | Original illustrative terrain and axes; live HTML direction/coordinate labels |
| 2.2 Weather in plan view | front-anatomy-mockup-10.svg | Four separate panels with the release's label simplifications; live HTML labels |
| 2.3 Mars temperature | temperature-mars-review3/mars-daily.svg | Original curves and axes; HTML annotations and flowing legend |
| 2.4 Europa temperature | temperature-europa-review3/europa-daily.svg | Same treatment |
| 2.5 Vulcan temperature | temperature-vulcan-review1/vulcan-daily.svg | Same treatment |
| 2.6 Venus temperature | temperature-venus-review1/venus-daily.svg | Same treatment |

All six figures (nine vector panels) have text-free geometry. Visible labels,
captions, legends and explanatory notes are in `manual/en/figures.json`. Coordinate
signs, variables, temperatures, time readings and units are protected from translation.
SVGs are decorative to assistive technology; their visible HTML labels and figure
captions remain accessible. No baked-text or native-UI exceptions are needed here.

Presentation adaptations: diagrams use internal horizontal scrolling on narrow
screens, chart legends reflow above the plot, label positions allow longer words,
and front panels stack vertically. These changes do not change the plotted data or
front geometry. A French-label fixture checks clipping and collisions at 1440 and
390 px; the user's browser-translation test remains the end-to-end language check.

## Chapters 3–6 and Appendices A–D

The assembled semantic proof supplies paragraph, list and table structure. The
released `ManualAssets/BoundPrototype/book.json` supplies the final page comparison.
`full-manual-import.json` records input hashes, folio ranges and figure/label counts.
The import helper reads those sources without modifying them; normal builds need
only this repository and its npm dependencies. Do not rerun the one-time importer
over editorial corrections or manually reviewed label placements.

| Figures | Content | Web treatment |
| --- | --- | --- |
| 3.1 | Four planetary front photographs | PNG photographs, flowing panel titles and caption |
| 3.2–3.4 | Weather Station, coverage and TX/RX | Text-free equipment/diagram geometry, live labels |
| 3.5–3.7 | Observation network, radio connection and arrival estimate | Separate map panels and live labels; long instructions flow below the artwork |
| 3.8 | Rocket Weather Scanner Head | Equipment drawing with live labels |
| 3.9–3.10 | Weather map and terrain coverage | Map artwork with live legends and annotations |
| 4.1 | Route development | Diagram with live labels and flowing note |
| 4.2–4.4 | Suits, rover and beacons | Equipment drawings with live labels |
| 4.5 | Cartridge (Tracker) | UI diagram with live field labels |
| 4.6 | Route cut off by a front | Diagram with live labels and flowing note |
| 5.1–5.2 | Shelter and window types | Shelter image and equipment drawings with live captions/labels |
| 6.1–6.3 | Turbines, power curves and solar panels | Equipment drawings and vector chart with live labels |

Dense equipment meshes and map geometry are rasterized after removing diagram text;
simpler linework stays SVG. Captions, callouts, diagram labels and table cells are
real HTML. Photographic details and small markings on equipment are illustrative,
not translation targets; surrounding captions/prose provide the instructions.
Equipment illustrations and in-game photographs retain the ownership exclusions
in `NOTICE.md`. No new Conthrax font files are distributed.

Native-UI exception: Figure 3.9 retains the screenshot's small “MAP”, “STORM
INTENSITY”, “Lower” and “Higher” labels. These are part of the pictured game screen,
not editable figure annotations. The adjacent section explains the intensity scale;
the front, core, surge and travel-direction annotations are live translatable text.

Reconciled content differences:

- Appendix A follows release folio 77: the upright turbine has separate power and
  data ports. The older assembled proof's combined-port instruction is superseded.
- Appendix C follows the later approved `ManualAppendixCDraft.md` and current IC10
  sources for brief arrival/escalation alerts. The older continuous-alarm listing
  in the assembled print source is superseded in this web preview.
- C.1 and C.2 listings match their downloadable files. C.3 includes the full
  128-line program as a download, plus pin assignments, coordinate setup and an
  output-code table. `ic10-baseline.json` records all three file hashes and line counts.
- Print page cross-references become stable web section/figure links. Page breaks
  and repeated running headers are omitted. Gameplay values and figure curves are
  retained; no new balance changes are introduced by the web conversion.

Validation: all ten sections at 1440 and 390 px; same-site links and anchors, images,
duplicate IDs, figure label bounds/collisions and document overflow. The source
tests also check table cell counts and exact IC10 listings. Screenshot evidence is
generated under ignored `review/full-manual/`. This verifies the English layout;
browser translation still needs language-specific human review.

## Web review corrections — November 29, 2026

- Restored 18 status dots (including three flashing symbols) in Tables 3.1, 3.4
  and 3.5, and the unnumbered TX/RX front panels from release pages 35–36.
  The diagrams use live HTML labels; CH, SIGNAL, TX1–TX6 and dial readings stay literal.
- Figure 3.4 now names Weather Data Receiver and Weather Data Transmitter in full.
- Fixed encoded-quote SVG paint references as well as ordinary URLs and linked
  resources. Figure 6.2's two damage bands and two legend swatches render again.
- Unified table, listing, figure and panel captions as Inter 600 at 14 px, outside
  the section outline. Added table anchors and links in Chapter 2. The repeated
  temperature-chart note now appears once, after Figure 2.6.
- Small multiples use two/three columns on desktop and stack on phones. Diagram
  label sizes are bounded at 11–15 px. Source stroke widths were not reduced.
- Photos/screenshots are WebP at up to 1600 px on the long edge. Raster assets have
  explicit dimensions and lazy/async loading. SVG path coordinates retain three
  decimal places; redundant inherited paint attributes were removed. Active fonts
  are delivered as full-glyph WOFF2; unused Michroma stays out of the deployment.
- Forecasting cold-page weight, including every image, CSS and fonts: approximately
  1.76 MB uncompressed. Estimated transfer with HTML/CSS gzip: 1.27 MB. The latter
  is an estimate, not a measurement of the eventual hosting response.
- Evidence: `node tools/review-handoff.mjs` saves the ten requested screenshots and
  a resource-by-resource weight report in `review/review-fixes/`.

Release 1.0.1 aligns the brief-alert example in Appendix C across the web, print and in-game editions. Chapter 5 clarifies how exposure works while the player is away or underground. The web edition includes the 93-page PDF.

## Source ownership during the pilot

The released English manual remains the baseline, with the corrections above. This web edition is a structured
migration candidate, not a second independent editorial authority. Record subsequent
English corrections here and reconcile them with the game/PDF source before publishing.
Once the pilot is approved, choose the canonical structured source and generate
edition-specific outputs from it. The current game renderer is not a web renderer;
this foundation does not claim that localization there is already implemented.
