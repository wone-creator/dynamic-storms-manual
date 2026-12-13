import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { parseSource, renderChapter, document } from './render.mjs';
import { loadFigures } from './figures.mjs';
import { compress } from 'wawoff2';
export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export async function build(output = path.join(root, 'dist')) {
  // Only this repository's dedicated generated directory may be replaced.
  if (path.resolve(output) !== path.join(root, 'dist')) throw Error('Build output must be repository/dist');
  await fs.rm(output, { recursive: true, force: true });
  await fs.mkdir(output, { recursive: true });
  await fs.cp(path.join(root, 'assets'), path.join(output, 'assets'), { recursive: true, filter: source => !source.split(path.sep).includes('Michroma') && !source.endsWith('.ttf') });
  // Preserve every glyph/weight; WOFF2 changes delivery format, not the type design.
  let css = await fs.readFile(path.join(root, 'assets/manual.css'), 'utf8');
  for (const [, font] of css.matchAll(/url\('([^']+\.ttf)'\)/g)) {
    const bytes = await fs.readFile(path.join(root, 'assets', font));
    await fs.writeFile(path.join(output, 'assets', font.replace(/\.ttf$/, '.woff2')), await compress(bytes));
  }
  css = css.replace(/\.ttf'\) format\('truetype'\)/g, ".woff2') format('woff2')");
  await fs.writeFile(path.join(output, 'assets/manual.css'), css);
  const manifest = { languages: {}, fontLicenses: ['Orbitron', 'Inter', 'IBMPlexMono'] };
  let defaultPage;
  for (const entry of await fs.readdir(path.join(root, 'manual'), { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const language = entry.name;
    if (!/^[a-z]{2,3}(?:-[A-Za-z0-9]+)*$/.test(language)) throw Error('Invalid language directory');
    const dir = path.join(root, 'manual', language);
    const site = JSON.parse(await fs.readFile(path.join(dir, 'site.json'), 'utf8'));
    if (site.language !== language || !['ltr', 'rtl'].includes(site.direction)) throw Error('Language metadata mismatch');
    const figures = await loadFigures(root, language, site);
    const chapters = await Promise.all(site.chapters.map(async name => {
      if (!/^[a-z0-9-]+\.md$/.test(name)) throw Error('Invalid chapter filename');
      const source = await fs.readFile(path.join(dir, name), 'utf8');
      return { ...parseSource(source), hash: createHash('sha256').update(source).digest('hex') };
    }));
    if (!chapters.length || new Set(chapters.map(c => c.meta.slug)).size !== chapters.length) throw Error('Empty or duplicate chapter slugs');
    const dest = path.join(output, language); await fs.mkdir(dest);
    manifest.languages[language] = [];
    for (const chapter of chapters) {
      if (chapter.meta.sourceVersion !== site.sourceVersion) throw Error('Chapter/source version mismatch');
      const rendered = renderChapter(chapter.body, site, figures);
      const args = { site, chapter: chapter.meta, chapters: chapters.map(c => c.meta), rendered };
      await fs.writeFile(path.join(dest, `${chapter.meta.slug}.html`), document(args));
      manifest.languages[language].push({ ...chapter.meta, sha256: chapter.hash, sections: rendered.headings });
      if (language === 'en' && !defaultPage) {
        // The entry point remains usable locally without redirects or JavaScript.
        defaultPage = document({ ...args, assetPrefix: 'assets/', chapterPrefix: 'en/' });
      }
    }
  }
  if (!defaultPage) throw Error('English edition required');
  await fs.writeFile(path.join(output, 'index.html'), defaultPage);
  await fs.writeFile(path.join(output, '.nojekyll'), '');
  await fs.writeFile(path.join(output, 'manifest.json'), JSON.stringify(manifest, null, 2));
  console.log('Built web manual: ' + output);
  return manifest;
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await build();
