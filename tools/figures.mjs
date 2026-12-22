import fs from 'node:fs/promises';
import path from 'node:path';
import { escape } from './render.mjs';

// Geometry and label placement are shared; all prose lives in the locale catalog.
// Labels are HTML siblings of the SVG, so browser translation can reach them.
export function labelText(value) {
  return String(value).split(/(\[\[=[\s\S]*?\]\])/g).map(part => part.startsWith('[[=')
    ? `<span translate="no" class="notranslate">${escape(part.slice(3, -2))}</span>`
    : escape(part)).join('').replace(/\n/g, '<br>');
}

export async function loadFigures(root, language, site) {
  const file = path.join(root, 'manual', language, 'figures.json');
  let catalog;
  try { catalog = JSON.parse(await fs.readFile(file, 'utf8')); }
  catch (error) { if (error.code === 'ENOENT') return {}; throw error; }
  const result = {};
  for (const [id, figure] of Object.entries(catalog)) {
    if (!/^[a-z0-9-]+$/.test(id)) throw Error('Invalid figure ID');
    const panels = [];
    for (const panel of figure.panels) {
      if (!/^[a-z0-9-]+$/.test(panel.art)) throw Error('Invalid figure asset');
      const base = path.join(root, 'templates/figures', panel.art);
      let svg;
      const layout = JSON.parse(await fs.readFile(base + '.json', 'utf8'));
      if (layout.raster) {
        if (!/^[a-z0-9-]+\.(?:png|webp)$/.test(layout.raster)) throw Error('Invalid raster figure');
        await fs.access(path.join(root, 'assets/figures', layout.raster));
        svg = '<img src="../assets/figures/' + layout.raster + '" alt="" aria-hidden="true" loading="lazy" decoding="async" width="' + Math.round(layout.width) + '" height="' + Math.round(layout.height) + '">';
      } else svg = await fs.readFile(base + '.svg', 'utf8');
      if (!layout.raster && /<(?:text|image|script|foreignObject)\b|data:|https?:\/\/(?!www\.w3\.org)/i.test(svg)) throw Error(`Figure geometry must be local, text-free vectors: ${panel.art}`);
      if (!layout.raster) svg = scopeSvg(svg, `${id}-${panel.art}`);
      const labels = layout.labels.map(label => {
        const copy = panel.labels[label.id];
        if (typeof copy !== 'string') throw Error(`Missing ${language} label ${panel.art}/${label.id}`);
        const style = `left:${label.x}%;top:${label.y}%;width:${label.width}%;font-size:clamp(11px, ${label.fontSize}cqw, 15px);font-weight:${label.weight};--rotation:${label.rotation}deg`;
        const ink = /^#[0-9a-f]{6}$/i.test(label.color) ? ';color:' + label.color : '';
        return `<div class="diagram-label" data-label="${escape(label.id)}" style="${style}${ink}">${labelText(copy)}</div>`;
      }).join('');
      const legend = panel.legend ? `<ul class="chart-legend">${panel.legend.map(item => `<li><span class="legend-line ${item.dashed ? 'dashed' : ''}" aria-hidden="true"></span>${labelText(item.text)}</li>`).join('')}</ul>` : '';
      const copy = `${panel.title ? `<p class="caption panel-title">${labelText(panel.title)}</p>` : ''}${panel.description ? `<p class="panel-description">${labelText(panel.description)}</p>` : ''}`;
      const art = `${legend}<div class="figure-scroll" tabindex="0" role="region" aria-label="${escape((panel.title || figure.title).replace(/\[\[=([^\]]+)\]\]/g,'$1'))}"><div class="diagram-canvas" style="aspect-ratio:${layout.width}/${layout.height};min-width:${layout.minWidth}px">${svg}${labels}</div></div>`;
      panels.push(`<section class="figure-panel">${figure.columns ? art + copy : copy + art}</section>`);
    }
    result[id] = `<figure id="${id}" class="manual-figure${figure.columns ? ' small-multiples columns-' + Number(figure.columns) : ''}"><figcaption><strong class="caption">${labelText(figure.title)}</strong> ${labelText(figure.caption)}</figcaption><div class="figure-panels">${panels.join('')}</div>${figure.note ? `<p class="figure-note">${labelText(figure.note)}</p>` : ''}</figure>`;
  }
  return result;
}

export function scopeSvg(svg, prefix) {
  // DOM serialization can entity-encode the quotes inside a paint URL.
  svg = svg.replace(/url\(\s*(?:&quot;|&#34;|&#x22;)#([^&]+)(?:&quot;|&#34;|&#x22;)\s*\)/gi, 'url(#$1)');
  const ids = [...svg.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  const names = new Map(ids.map(id => [id, `${prefix}-${id}`]));
  const resolve = id => {
    if (!names.has(id)) throw Error(`Dangling SVG reference: ${id}`);
    return names.get(id);
  };
  return svg.replace(/\bid="([^"]+)"/g, (_, id) => `id="${names.get(id)}"`)
    .replace(/url\(\s*['"]?#([^\s)'"<>]+)['"]?\s*\)/g, (_, id) => `url(#${resolve(id)})`)
    .replace(/((?:xlink:)?href)="#([^"]+)"/g, (_, attr, id) => `${attr}="#${resolve(id)}"`);
}
