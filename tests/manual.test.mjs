import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { build, root } from '../tools/build.mjs';
import { parseSource, renderChapter, document } from '../tools/render.mjs';
import { loadFigures, scopeSvg } from '../tools/figures.mjs';
const site = JSON.parse(await fs.readFile(path.join(root, 'manual/en/site.json'), 'utf8'));
const chapter = parseSource(await fs.readFile(path.join(root, 'manual/en/01-weather-survival.md'), 'utf8'));
test('Chapter 1 builds with stable navigation, semantic warnings, and a real table', async () => {
  const manifest = await build();
  const page = await fs.readFile(path.join(root, 'dist/en/weather-survival.html'), 'utf8');
  assert.equal(manifest.languages.en[0].sections.length, 11);
  assert.equal((page.match(/class="callout warning"/g) || []).length, 2);
  assert.equal((page.match(/class="callout notice"/g) || []).length, 1);
  assert.match(page, /rel="next" href="mission-environment.html">Next chapter/);
  const nextPage = await fs.readFile(path.join(root, 'dist/en/mission-environment.html'), 'utf8');
  assert.match(nextPage, /rel="prev" href="weather-survival.html">Previous chapter/);
  assert.match(nextPage, /rel="next" href="forecasting.html"/);
  const entryPage = await fs.readFile(path.join(root, 'dist/index.html'), 'utf8');
  const rootPdf = entryPage.match(/class="pdf-link" href="([^"]+)"/)[1];
  const chapterPdf = page.match(/class="pdf-link" href="([^"]+)"/)[1];
  const rootPdfPath = path.resolve(root, 'dist', rootPdf);
  assert.equal(rootPdfPath, path.resolve(root, 'dist/en', chapterPdf));
  assert.equal((await fs.readFile(rootPdfPath)).subarray(0,5).toString(), '%PDF-');
  assert(entryPage.includes('rel="next" href="en/mission-environment.html">Next chapter'));
  assert.match(page, /<table>/); assert.match(page, /<th>Action<\/th>/);
  assert.doesNotMatch(page, /Editorial and production notes|<script|data:image/);
  const ids = [...page.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(ids.length, new Set(ids).size);
  for (const [, id] of page.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(id), `Missing anchor ${id}`);
  const css = await fs.readFile(path.join(root, 'dist/assets/manual.css'), 'utf8');
  for (const [, file] of css.matchAll(/url\('([^']+)'\)/g)) await fs.access(path.join(root, 'dist/assets', file));
  for (const [, link] of page.matchAll(/href="([^"#]+)"/g)) if (!/^https:/.test(link)) await fs.access(path.resolve(root, 'dist/en', link.split('#')[0]));
});
test('Exact terms and code remain literal and protected from translation', () => {
  const result = renderChapter('## Test {#test}\n\n[[=Weather Station]] [[=70 m/s]] [[=F6]] `VelocityMagnitude`\n\n```ic10\nl r0 d0 Mode\ns db Setting r0\n```', site).html;
  assert.equal((result.match(/translate="no"/g) || []).length, 5);
  assert.match(result, /l r0 d0 Mode\ns db Setting r0/);
  assert.doesNotMatch(renderChapter('<script>alert(1)</script>', site).html, /<script>/);
  assert.throws(() => renderChapter('## Missing ID', site));
  assert.throws(() => renderChapter('## One {#same}\n## Two {#same}', site));
  assert.throws(() => renderChapter('::: warning\nOpen', site));
});

test('The SECURE mnemonic remains literal in headings, navigation and every table row', () => {
  const rendered = renderChapter(chapter.body, site);
  const page = document({site, chapter:chapter.meta, chapters:[chapter.meta], rendered});
  assert.doesNotMatch(page, /\[\[=/);
  const letters = [...rendered.html.matchAll(/<td><span translate="no" class="notranslate term">([SECUR])<\/span><\/td>/g)].map(m=>m[1]);
  assert.equal(letters.join(''), 'SECURE');
  assert.equal((rendered.html.match(/<h3[^>]*><span translate="no" class="notranslate term">[SECUR]<\/span>/g)||[]).length, 6);
  assert.match(page, /<h1>Weather survival and the <span translate="no" class="notranslate">SECURE<\/span> method/);
  assert.match(rendered.html, /<td>Establish a plan<\/td>/); // Descriptions must still translate.
});

test('Chapter 2 has all six release figures and four tables, with HTML labels over text-free vector art', async () => {
  const figures=await loadFigures(root,'en',site);
  const source=parseSource(await fs.readFile(path.join(root,'manual/en/02-mission-environment.md'),'utf8'));
  const rendered=renderChapter(source.body,site,figures);
  assert.equal((rendered.html.match(/class="manual-figure\b/g)||[]).length,6);
  assert.equal((rendered.html.match(/class="diagram-canvas"/g)||[]).length,9);
  assert.equal((rendered.html.match(/<table>/g)||[]).length,4);
  assert.equal((rendered.html.match(/class="figure-hint"/g)||[]).length,1);
  assert(rendered.html.includes('href="#superstorms">Superstorms</a>'));
  assert.doesNotMatch(rendered.html, /Superstorms,.*Section 2.2.1/);
  assert.match(rendered.html, /class="diagram-label"[^>]*>Leading edge<\/div>/);
  assert.match(rendered.html, /translate="no" class="notranslate">−z<\/span>/);
  assert.match(rendered.html, /translate="no" class="notranslate">08:00<\/span>/);
  assert.doesNotMatch(rendered.html, /\[\[=|Editorial and production notes|<text\b|<image\b|Conthrax|<script\b/);
  assert.equal(rendered.headings.filter(h=>h.level===2).length,4);
  assert.throws(()=>renderChapter('::: figure missing',site,figures),/Unknown figure/);
  const ids=[...rendered.html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(ids.length,new Set(ids).size,'SVG resource IDs must be scoped per panel');
  for(const [,id] of rendered.html.matchAll(/url\(#([^)]+)\)/g))assert(ids.includes(id),`Missing SVG resource ${id}`);
  const catalog=JSON.parse(await fs.readFile(path.join(root,'manual/en/figures.json'),'utf8'));
  for(const figure of Object.values(catalog))for(const panel of figure.panels){
    const layout=JSON.parse(await fs.readFile(path.join(root,'templates/figures',panel.art+'.json'),'utf8'));
    assert.deepEqual(Object.keys(panel.labels).sort(),layout.labels.map(l=>l.id).sort());
  }
});
test('Shared page chrome and callout labels come from the locale source', () => {
  const localized = { ...site, language: 'xx', direction: 'rtl', title: 'TITLE_TOKEN', onThisPage: 'CHAPTER_NAV_TOKEN', pdfLabel: 'PDF_TOKEN', callouts: { ...site.callouts, warning: 'WARNING_TOKEN' } };
  const page = document({ site: localized, chapter: chapter.meta, chapters: [chapter.meta], rendered: renderChapter(chapter.body, localized) });
  assert.match(page, /lang="xx" dir="rtl"/);
  for (const token of ['TITLE_TOKEN', 'CHAPTER_NAV_TOKEN', 'PDF_TOKEN', 'WARNING_TOKEN']) assert.ok(page.includes(token));
  assert.ok(!page.includes('Download complete manual (PDF)'));
});
test('Only the approved self-hosted font families are distributed', async () => {
  const families = (await fs.readdir(path.join(root, 'assets/fonts'), { withFileTypes: true })).filter(d => d.isDirectory()).map(d => d.name);
  assert.deepEqual(families.sort(), ['IBMPlexMono', 'Inter', 'Michroma', 'Orbitron']);
  for (const name of families) assert.match(await fs.readFile(path.join(root, 'assets/fonts', name, 'OFL.txt'), 'utf8'), /SIL OPEN FONT LICENSE/i);
  const deployed = (await fs.readdir(path.join(root, 'dist/assets/fonts'), {withFileTypes:true})).filter(d=>d.isDirectory()).map(d=>d.name).sort();
  assert.deepEqual(deployed, ['IBMPlexMono', 'Inter', 'Orbitron']);
});

test('The complete edition preserves tables, figures and web references across all ten sections', async () => {
  assert.equal(site.chapters.length, 10);
  const figures = await loadFigures(root, 'en', site);
  let figureCount = 0;
  for (const file of site.chapters) {
    const source = parseSource(await fs.readFile(path.join(root, 'manual/en', file), 'utf8'));
    const rendered = renderChapter(source.body, site, figures);
    assert.doesNotMatch(source.body, /#page=|Editorial and production notes/);
    assert.doesNotMatch(rendered.html, /\[\[=|<script\b|\*\*/);
    figureCount += (rendered.html.match(/class="manual-figure\b/g) || []).length;
    let columns = 0, rows = 0, tableCount = 0;
    for (const line of source.body.split(/\r?\n/)) {
      if (!line.startsWith('|')) { columns = 0; continue; }
      assert.ok(line.trim().endsWith('|'), `${file}: broken multiline table row`);
      const cells = line.trim().split(/(?<!\\)\|/).slice(1, -1);
      if (!columns) { columns = cells.length; tableCount++; }
      assert.equal(cells.length, columns, `${file}: missing table cell`);
      if (!cells.every(c => /^\s*:?-+:?\s*$/.test(c))) rows++;
    }
    assert.equal((rendered.html.match(/<table>/g) || []).length, tableCount, file);
    assert.equal((rendered.html.match(/<tr>/g) || []).length, rows, file);
    const ids = [...rendered.html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
    assert.equal(ids.length, new Set(ids).size, file);
    for (const [,id] of rendered.html.matchAll(/url\(#([^)]+)\)/g)) assert(ids.includes(id), `${file}: dangling SVG paint ${id}`);
    assert.doesNotMatch(rendered.html, /url\([^)]*&quot;/);
  }
  assert.equal(figureCount, 31); // 28 numbered figures, two front panels and the timing strip.
  const appendix = await fs.readFile(path.join(root, 'manual/en/appendix-a-device-reference.md'), 'utf8');
  assert.match(appendix, /Both turbine sizes have separate power and data ports/);
});

test('SVG paint servers and linked resources are scoped, including serialized quotes', () => {
  const svg='<svg><defs><pattern id="hatch"/></defs><rect fill="url(&quot;#hatch&quot;)"/><use href="#hatch"/><use xlink:href="#hatch"/></svg>';
  const scoped=scopeSvg(svg,'panel');
  assert.match(scoped,/fill="url\(#panel-hatch\)"/);
  assert.match(scoped,/href="#panel-hatch"/);
  assert.match(scoped,/xlink:href="#panel-hatch"/);
  assert.throws(()=>scopeSvg('<svg><rect fill="url(#missing)"/></svg>','panel'),/Dangling/);
});

test('Review symbols, captions and image delivery survive the complete build', async () => {
  const page=await fs.readFile(path.join(root,'dist/en/forecasting.html'),'utf8');
  assert.equal((page.match(/class="status-dot /g)||[]).length,18);
  assert.equal((page.match(/class="status-dot [^"]+ flashing"/g)||[]).length,3);
  for(const id of ['transmitter-panel','receiver-panel']) assert(page.includes(`id="${id}"`));
  assert.match(page,/class="notranslate">Weather Data Receiver/);
  assert.match(page,/class="notranslate">Weather Data Transmitter/);
  assert.doesNotMatch(page,/<h4[^>]*>(?:Table|Listing|A —|B —)/);
  for(const img of page.matchAll(/<img\b[^>]+>/g)) {
    assert.match(img[0],/loading="lazy"/); assert.match(img[0],/decoding="async"/);
    assert.match(img[0],/width="\d+" height="\d+"/);
  }
  const chapter2=await fs.readFile(path.join(root,'dist/en/mission-environment.html'),'utf8');
  assert.equal((chapter2.match(/Each graph shows one seasonal reference/g)||[]).length,1);
  for(const n of [1,2,3,4]) assert.match(chapter2,new RegExp(`class="caption" id="table-2-${n}-`));
  for(const file of await fs.readdir(path.join(root,'dist/en'))) if(file.endsWith('.html'))
    assert.doesNotMatch(await fs.readFile(path.join(root,'dist/en',file),'utf8'),/\*\*/,file);
});

test('Chapter 6 keeps surface inspections and microwave guidance in reading order', async () => {
  const page = await fs.readFile(path.join(root, 'dist/en/power-trading.html'), 'utf8');
  let cursor = 0;
  for (const marker of [
    'id="figure-6-2"', 'id="turbine-timing"', 'id="figure-6-3"',
    'After the storm, inspect exposed panels.', 'id="solar-power-in-low-orbit"',
    'id="6-3-backup-generation"', 'id="cables-and-pylons"', 'id="microwave-pylons"',
    'id="figure-6-4"', 'id="wireless-power"', 'id="6-5-reserve-capacity-and-continuity"',
    'If you rely on microwave power, check surface batteries separately.'
  ]) {
    const index = page.indexOf(marker, cursor);
    assert.ok(index >= 0, `Missing or out of order: ${marker}`);
    cursor = index + marker.length;
  }
});
test('IC10 downloads match the approved baseline and the displayed listings', async () => {
  const baseline = JSON.parse(await fs.readFile(path.join(root, 'docs/ic10-baseline.json'), 'utf8'));
  const source = await fs.readFile(path.join(root, 'manual/en/appendix-c-ic10-examples.md'), 'utf8');
  const listings = [...source.matchAll(/```ic10\r?\n([\s\S]*?)```/g)].map(m => m[1].replace(/\r/g, '').trim());
  assert.equal(listings.length, 3);
  assert.equal(listings[2], 'loop:\nyield\nl r0 d0 Progress\ns db Setting r0\nj loop');
  for (const [index, entry] of baseline.entries()) {
    const buffer = await fs.readFile(path.join(root, 'assets/downloads', entry.file));
    assert.equal(createHash('sha256').update(buffer).digest('hex'), entry.sha256, entry.file);
    const code = buffer.toString('utf8').replace(/\r/g, '').trim();
    assert.equal(code.split('\n').length, entry.lines, entry.file);
    assert.ok(entry.lines <= 128);
    if (index < 2) assert.equal(listings[index], code, entry.file);
    assert.ok(source.includes(`../assets/downloads/${entry.file}`));
  }
});
