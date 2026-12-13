# Manual contributions

English is the source edition. The web edition includes Chapters 1–6 and Appendices A–D.
The PDF and in-game manual are separate published editions; changes here do not
automatically update either one.

## Content format

Each chapter is Markdown with JSON front matter between `---` lines. JSON is
used for unambiguous metadata; the prose stays easy to review in Markdown.
`manual/en/site.json` holds all interface text, publication details and chapter order.
No visible words belong in the templates or stylesheets.

Every heading has an explicit, language-independent ID: `## Weather hazards {#weather-hazards}`.
Keep those IDs unchanged when wording changes or a chapter is translated. Links
use these IDs, not generated English heading slugs. Preserve chapter IDs and slugs.

Warnings use `::: warning`, `::: danger`, or `::: notice`, followed by paragraphs
and a closing `:::`. Labels come from the language's `site.json`. Raw HTML is
disabled. Tables use ordinary Markdown; wide tables scroll inside their own region.
Table and listing captions use a single-line directive, for example
`::: caption Table 2.1. Categories and typical conditions {#table-2-1-categories-and-typical-conditions}`.
Keep these IDs stable. Captions do not belong in the heading outline.
Status symbols use `{signal:green}` or `{signal:red flashing}` followed by a color
word and explanation. Never rely on a colored dot alone to communicate a state.

## Chapter links

Add completed chapters to the locale's `site.json` in reading order. The renderer
adds Previous chapter and Next chapter links automatically, without placeholders
for unfinished chapters. When building a chapter, search all existing locale sources
for PDF `#page=` references to its content and replace them with links to the new
chapter's stable section IDs. Use `#section-id` within the current chapter and
`chapter-slug.html#section-id` across chapters. Review ranged references (such as
Chapters 4–6) individually; leave references to unavailable content pointing at the PDF.
Check these links from both the chapter URL and the root reading page.

## Text that must remain exact

- Fenced and inline code is automatically rendered with `translate="no"` and
  `class="notranslate"`. Never translate IC10 instructions, hashes or identifiers.
- Use `[[=VelocityMagnitude]]` for an exact logic identifier in prose.
- Protect mnemonic letters as `[[=E]]`, `[[=U]]`, and `[[=SECURE]]`, including
  headings and tables. Their action descriptions should still translate.
- Use `[[=F6]]`, `[[=70 m/s]]` or `[[=Weather Station]]` for an exact key,
  reading/unit, or canonical in-game device name when the English spelling must match.
- Ordinary descriptive prose remains translatable. A future reviewed glossary can
  pair official localized device names with their canonical names; do not silently
  translate code-facing terms. Browser tools may not all honor protection markup.

## Figures

Insert a figure with the single-line directive `::: figure survey-coordinates`.
`manual/en/figures.json` contains its title, caption, optional note and panels.
Each panel references a shared `templates/figures/<art>.json` label layout and either
matching SVG geometry or a PNG/WebP in `assets/figures/` named by the layout's `raster` field.
Use WebP for photos/screenshots, at about 1600 px on the long edge; keep line art
as SVG or lossless PNG. Raster images are lazy-loaded with explicit dimensions.
Set a figure's `columns` to 2 or 3 for small multiples. Panels stack below 720 px
of available figure width; three-column figures use three columns above 900 px.
Diagram labels are removed from the artwork before export. Label IDs map to strings in
the language catalog, and the renderer positions live HTML over the artwork. Captions and
chart legends flow normally. Protect exact label fragments with the same `[[=…]]`
notation. A newline in a label introduces a deliberate line break.

Translate `figures.json` with the chapter files. Keep figure IDs and panel IDs stable.
Longer strings need layout review at desktop and mobile widths; do not assume that
passing an English check guarantees all translations fit. The French fixture in
`tests/fixtures/` is a layout test, not an approved localized edition.

The sideways-scroll hint is a single localized string, `figureScrollHint`, in
`site.json`. The renderer places it once, before the page's first figure. It appears
only when the article is narrower than 720 px, the minimum width of the temperature
charts. This uses the reading column's width so it also works beside the desktop sidebar.

## Typography

Use Orbitron at weight 600 for section headings, including section-level H4s.
Use Inter at weight 600 and 14 px for table, figure and listing captions and panel
titles. These are caption elements or paragraphs with the `caption` class, not headings.
Use Inter for prose, chart legends and diagram labels. The heading stack is
`"Orbitron", "Russo One", "Noto Sans SC", "Noto Sans JP", "Noto Sans KR", sans-serif`.
Orbitron lacks Polish ą, ę and ł, so a Polish translation needs a backup font with
those glyphs. Check uppercase equivalents and the full translated character set too.
The named fallbacks are not bundled yet; naming a font in CSS does not download it.
Before publishing a translation, supply an appropriate licensed fallback, retain its
license, and verify mixed-glyph headings on a machine without that font installed.
Do not rely on synthetic bold. Cyrillic and CJK typography still need edition review.

## Translations (future)

Add `manual/<language-code>/`, mirroring the English chapter files and `site.json`.
Set `language`, `languageName`, and `direction` in that file. The build discovers
language directories automatically; no separate templates are needed.
Each chapter records `sourceVersion` and `revision`. When translating, also record
`translatedFromRevision` and `translatedFromSha256` from the English build manifest.
The English file hash and stable section IDs let reviewers identify stale editions.
Do not advertise translations as current until they have been reviewed against the
English source. Only English ships now. Cyrillic/CJK font selection is deferred;
adding a language with an unsupported script also needs font and layout validation.

Preserve code, protective instructions and measurements. Add descriptive alt text
and translated captions when introducing figures. For diagrams, keep geometry separate
from language strings and render labels as live SVG/HTML text. Never outline or bake
labels into an image. Screenshots containing native game UI need an explicit exception
and a text explanation. Record exceptions in `docs/figure-audit.md`.

By submitting original contributions or translations, you agree they can be distributed
under CC BY 4.0 and used in Dynamic Storms, including its in-game manual, with the
required attribution. Include the contributor name you want credited. Do not contribute
third-party material without documenting its permission and attribution requirements.

## Review

Run `npm ci && npm run build && npm run check`. Check 390 px and desktop widths,
keyboard navigation, section links and actual font loading. Use real font weights;
do not synthesize bold. Check the PDF download with `npm run check:links`.
Run `npm run verify:full` for the complete English edition and `npm run verify:browser`
for the longer-label French layout fixture. Neither replaces a real translation review.
No automatic translation service or translation platform is part of this project.
