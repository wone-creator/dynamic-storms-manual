import MarkdownIt from 'markdown-it';

export const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

export function parseSource(source) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) throw Error('Chapter requires JSON front matter between --- lines');
  const meta = JSON.parse(match[1]);
  for (const key of ['id', 'slug', 'title', 'number', 'sourceVersion', 'revision']) if (!meta[key]) throw Error(`Missing chapter ${key}`);
  if (!/^[a-z0-9-]+$/.test(meta.id) || !/^[a-z0-9-]+$/.test(meta.slug)) throw Error('Invalid chapter ID or slug');
  return { meta, body: match[2] };
}

export function renderChapter(body, site, figures = {}) {
  const md = new MarkdownIt({ html: false, typographer: false, linkify: false });
  md.inline.ruler.before('emphasis', 'signal', (state, silent) => {
    const match = /^\{signal:(green|yellow|red|pink|blue|purple|dark)( flashing)?\}/.exec(state.src.slice(state.pos));
    if (!match) return false;
    if (!silent) { const token = state.push('signal', '', 0); token.content = match[1]; token.info = match[2] ? ' flashing' : ''; }
    state.pos += match[0].length; return true;
  });
  md.renderer.rules.signal = (tokens, i) => `<span class="status-dot ${tokens[i].content}${tokens[i].info}" aria-hidden="true"></span>`;
  md.block.ruler.before('fence', 'caption', (state, start, end, silent) => {
    const line = state.src.slice(state.bMarks[start] + state.tShift[start], state.eMarks[start]);
    const match = /^::: caption (.+) \{#([a-z0-9-]+)\}$/.exec(line);
    if (!match) return false;
    if (!silent) { const token = state.push('caption', '', 0); token.content = match[1]; token.info = match[2]; }
    state.line = start + 1; return true;
  });
  md.renderer.rules.caption = (tokens, i) => `<p class="caption" id="${escape(tokens[i].info)}">${md.renderInline(tokens[i].content)}</p>\n`;
  // Explicit protection for exact identifiers, units, key names and canonical item names.
  md.inline.ruler.before('emphasis', 'protected', (state, silent) => {
    if (!state.src.startsWith('[[=', state.pos)) return false;
    const end = state.src.indexOf(']]', state.pos + 3);
    if (end < 0) return false;
    if (!silent) { const token = state.push('protected', '', 0); token.content = state.src.slice(state.pos + 3, end); }
    state.pos = end + 2; return true;
  });
  md.renderer.rules.protected = (tokens, i) => `<span translate="no" class="notranslate term">${escape(tokens[i].content)}</span>`;
  md.renderer.rules.code_inline = (tokens, i) => `<code translate="no" class="notranslate">${escape(tokens[i].content)}</code>`;
  md.renderer.rules.fence = (tokens, i) => `<pre translate="no" class="notranslate"><code>${escape(tokens[i].content)}</code></pre>\n`;
  md.renderer.rules.code_block = md.renderer.rules.fence;
  md.block.ruler.before('fence', 'figure', (state, start, end, silent) => {
    const line = state.src.slice(state.bMarks[start] + state.tShift[start], state.eMarks[start]);
    const match = /^::: figure ([a-z0-9-]+)$/.exec(line);
    if (!match) return false;
    if (!figures[match[1]]) throw Error(`Unknown figure: ${match[1]}`);
    if (!silent) { const token = state.push('figure', '', 0); token.content = match[1]; }
    state.line = start + 1; return true;
  });
  md.renderer.rules.figure = (tokens, i) => {
    const first = !tokens.slice(0, i).some(token => token.type === 'figure');
    return (first ? `<p class="figure-hint">${escape(site.figureScrollHint)}</p>` : '') + figures[tokens[i].content];
  };
  md.block.ruler.before('fence', 'callout', (state, start, end, silent) => {
    const line = state.src.slice(state.bMarks[start] + state.tShift[start], state.eMarks[start]);
    const match = /^::: (warning|danger|notice)$/.exec(line);
    if (!match) return false;
    if (silent) return true;
    let close = start + 1;
    while (close < end && state.src.slice(state.bMarks[close] + state.tShift[close], state.eMarks[close]) !== ':::') close++;
    if (close === end) throw Error('Unclosed callout');
    const token = state.push('callout', 'aside', 0);
    token.info = match[1]; token.content = state.getLines(start + 1, close, 0, false);
    state.line = close + 1; return true;
  });
  md.renderer.rules.callout = (tokens, i) => `<aside class="callout ${tokens[i].info}" aria-label="${escape(site.callouts[tokens[i].info])}"><p class="callout-label">${escape(site.callouts[tokens[i].info])}</p>${md.render(tokens[i].content)}</aside>\n`;
  md.renderer.rules.table_open = () => `<p class="table-hint">${escape(site.tableScrollHint)}</p><div class="table-scroll" tabindex="0" role="region" aria-label="${escape(site.tableScrollLabel)}"><table>`;
  md.renderer.rules.table_close = () => '</table></div>\n';
  const tokens = md.parse(body, {}), headings = [], ids = new Set();
  for (let i = 0; i < tokens.length; i++) {
    if (tokens[i].type === 'heading_open') {
      const inline = tokens[i + 1], match = inline.content.match(/\s+\{#([a-z0-9-]+)\}$/);
      if (!match) throw Error(`Heading needs a stable ID: ${inline.content}`);
      if (ids.has(match[1])) throw Error(`Duplicate section ID ${match[1]}`);
      ids.add(match[1]); tokens[i].attrSet('id', match[1]);
      inline.content = inline.content.slice(0, match.index);
      inline.children = md.parseInline(inline.content, {})[0].children;
      headings.push({ id: match[1], title: inline.content.replace(/\[\[=([^\]]+)\]\]/g, '$1'), html: md.renderInline(inline.content), level: Number(tokens[i].tag.slice(1)) });
    }
  }
  return { html: md.renderer.render(tokens, md.options, {}), headings };
}

export function document({ site, chapter, chapters, rendered, assetPrefix = '../assets/', chapterPrefix = '' }) {
  const e = escape;
  const pdfUrl = site.pdfUrl.startsWith('../assets/') ? assetPrefix + site.pdfUrl.slice(10) : site.pdfUrl;
  const title = value => e(value).replace(/\bSECURE\b/g, '<span translate="no" class="notranslate">SECURE</span>');
  const kindLabel = c => c.kind === 'appendix' ? site.appendixLabel : site.chapterLabel;
  const bodyHtml = chapterPrefix ? rendered.html.replace(/(href|src)="([^"]+)"/g, (all, attr, url) => {
    if (/^(?:#|[a-z]+:)/i.test(url) || url.startsWith('//')) return all;
    const resolved = new URL(url, 'https://manual.invalid/en/');
    return attr + '="' + resolved.pathname.slice(1) + resolved.search + resolved.hash + '"';
  }) : rendered.html;
  const nav = chapters.map(c => `<a ${c.id === chapter.id ? 'aria-current="page"' : ''} href="${e(chapterPrefix + c.slug)}.html"><span class="nav-chapter">${e(kindLabel(c))} ${e(c.number)}</span>${title(c.title)}</a>`).join('');
  const toc = rendered.headings.filter(h => h.level === 2).map(h => `<a href="#${e(h.id)}">${h.html}</a>`).join('');
  const index = chapters.findIndex(c => c.id === chapter.id);
  return `<!doctype html>
<html lang="${e(site.language)}" dir="${e(site.direction)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${e(chapter.title)} | ${e(site.title)}</title><meta name="description" content="${e(site.subtitle)}"><link rel="stylesheet" href="${assetPrefix}manual.css"></head>
<body id="top"><a class="skip" href="#chapter">${e(site.skipLink)}</a>
<header class="masthead"><div class="agency"><span>${e(site.agency)}</span><span>${e(site.program)}</span></div><div class="edition"><span>${e(site.version)}</span><span>${e(site.edition)}</span></div>
<div class="identity">${e(site.title)}</div><p class="subtitle">${e(site.subtitle)}</p><a class="pdf-link" href="${e(pdfUrl)}">${e(site.pdfLabel)}<span aria-hidden="true"> ↗</span></a></header>
<div class="page-grid"><aside class="navigation"><details open><summary>${e(site.contentsLabel)}</summary><nav aria-label="${e(site.contentsLabel)}">${nav}</nav></details><div class="chapter-nav"><div class="nav-label">${e(site.onThisPage)}</div><nav aria-label="${e(site.onThisPage)}">${toc}</nav></div><p class="preview-note">${e(site.previewNotice)}</p></aside>
<main id="chapter"><div class="chapter-kicker">${e(kindLabel(chapter))} ${e(chapter.number)}</div><h1>${title(chapter.title)}</h1><article>${bodyHtml}</article>
<nav class="page-links" aria-label="${e(site.contentsLabel)}">${index > 0 ? `<a rel="prev" href="${e(chapterPrefix + chapters[index - 1].slug)}.html">${e(chapters[index - 1].kind === 'appendix' ? site.previousAppendixLabel : site.previousLabel)}</a>` : ''}<a href="#top">${e(site.backToTop)} ↑</a>${index < chapters.length - 1 ? `<a rel="next" href="${e(chapterPrefix + chapters[index + 1].slug)}.html">${e(chapters[index + 1].kind === 'appendix' ? site.nextAppendixLabel : site.nextLabel)}</a>` : ''}</nav></main></div>
<footer><p>${e(site.copyright)}</p><p>${e(site.fanNotice)}</p><details><summary>${e(site.preparedByLabel)}</summary><ul>${site.authors.map(a => `<li>${e(a)}</li>`).join('')}</ul><p>${e(site.fictionNotice)}</p></details><a href="${e(site.workshopUrl)}">${e(site.workshopLabel)}</a></footer></body></html>`;
}
