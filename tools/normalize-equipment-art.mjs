// Re-export equipment geometry from the release proof; never modify the proof.
// Labels and reviewed web layouts stay in their existing files.
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';
import { browserSession } from './browser-session.mjs';
import { scopeSvg } from './figures.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
if (!process.argv[2]) throw Error('Usage: node tools/normalize-equipment-art.mjs MOD_SOURCE_ROOT');
const source = path.resolve(process.argv[2]);
const proof = path.join(source, 'ManualAssets/Proofs/generated/manual-complete-trading-review1/weather-field-manual.html');
const numbers = ['3.2', '3.4', '3.8', '4.2', '4.3', '4.4', '5.2', '6.1', '6.3'];
const browser = await browserSession();
try {
  await browser.call('Page.navigate', { url: pathToFileURL(proof).href });
  await browser.evaluate(`new Promise(resolve => document.readyState === 'complete' ? resolve() : addEventListener('load', resolve, {once:true}))`);
  const figures = await browser.evaluate(`(() => {
    const tier = { '0.4':0.75, '0.45':0.8, '0.5':0.85, '0.65':1.1, '0.75':1.25, '0.9':1.4, '1.15':1.7 };
    return ${JSON.stringify(numbers)}.map(number => {
      const figure = document.querySelector('figure[data-figure="'+number+'"]');
      const s = [...figure.querySelectorAll('svg')].find(e => !e.parentElement.closest('svg'));
      const clone = s.cloneNode(true), live = [s,...s.querySelectorAll('*')], copies = [clone,...clone.querySelectorAll('*')];
      const changes = [];
      live.forEach((e,i) => {
        const st = getComputedStyle(e), c = copies[i];
        for (const key of ['fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','opacity']) c.setAttribute(key,st.getPropertyValue(key));
        // Ignore the paper-colored triangle seams used to hide mesh interiors,
        // and the fine glazing patterns. Only visible equipment ink is restyled.
        if (!e.matches('path,line,polyline,polygon,rect,circle,ellipse') || e.closest('defs')) return;
        const color = st.stroke.match(/\\d+/g)?.map(Number);
        if (!color || color.slice(0,3).some(v => v > 80)) return;
        const original = parseFloat(st.strokeWidth);
        const m = e.getScreenCTM(), outer = s.getScreenCTM();
        const scale = Math.hypot(m.a,m.b) / Math.hypot(outer.a,outer.b) * 1000 / s.viewBox.baseVal.width;
        let target;
        if (['3.2','3.8'].includes(number) && e.ownerSVGElement !== s) {
          target = original >= 0.8 ? 1.7 : 1.1;
        } else target = tier[String(original)];
        if (target === undefined) return;
        const width = Math.round(target / scale * 100000) / 100000;
        c.style.removeProperty('stroke-width');
        c.setAttribute('stroke-width',String(width));
        changes.push({from:+(original*scale).toFixed(3),to:target});
      });
      clone.querySelectorAll('text,title,desc,style,script,foreignObject').forEach(e => e.remove());
      for (const e of [clone,...clone.querySelectorAll('*')]) {
        for (const attr of ['class','aria-labelledby','role','font-family']) e.removeAttribute(attr);
        e.style.removeProperty('font-family');
        if (!e.getAttribute('style')) e.removeAttribute('style');
      }
      clone.setAttribute('width',s.viewBox.baseVal.width); clone.setAttribute('height',s.viewBox.baseVal.height);
      clone.removeAttribute('style'); clone.setAttribute('aria-hidden','true');
      // Drop repeated presentation attributes without changing inheritance.
      const inherited = ['fill','stroke','stroke-width','stroke-linecap','stroke-linejoin'];
      const compact = (e,parent={}) => {
        const next={...parent};
        for (const key of inherited) if(e.hasAttribute(key)) {
          const value=e.getAttribute(key); next[key]=value;
          if(value===parent[key]) e.removeAttribute(key);
        }
        if(e.getAttribute('opacity')==='1') e.removeAttribute('opacity');
        for(const child of e.children)compact(child,next);
      };
      compact(clone);
      return {number,svg:clone.outerHTML,changes};
    });
  })()`);
  const sharp = createRequire(import.meta.url)(path.join(source,'.tools/vector-trace/node_modules/sharp'));
  for (const figure of figures) {
    const art = 'figure-'+figure.number.replace('.','-')+'-0';
    const layout = JSON.parse(await fs.readFile(path.join(root,'templates/figures',art+'.json'),'utf8'));
    const svg = scopeSvg(figure.svg,art);
    if (layout.raster) {
      await sharp(Buffer.from(svg)).resize({width:1600}).png().toFile(path.join(root,'assets/figures',layout.raster));
    } else await fs.writeFile(path.join(root,'templates/figures',art+'.svg'),svg);
    const directory = path.join(root,'review/line-weight');
    await fs.mkdir(directory,{recursive:true});
    await fs.writeFile(path.join(directory,'after-'+figure.number+'.svg'),svg);
    await sharp(Buffer.from(svg)).resize({width:1000}).png().toFile(path.join(directory,'after-'+figure.number+'.png'));
  }
  await fs.writeFile(path.join(root,'docs/equipment-line-weights.json'),JSON.stringify({
    referenceWidth:1000,outline:1.7,structural:1.4,partEdges:1.25,featuresAndLeaders:1.1,fineDetails:[0.75,0.8,0.85],
    source:'ManualAssets/Proofs/generated/manual-complete-trading-review1/weather-field-manual.html',
    sourceSha256:createHash('sha256').update(await fs.readFile(proof)).digest('hex'),
    figures:figures.map(({number,changes})=>({number,changedPaths:changes.length,weights:[...new Set(changes.map(c=>c.from+' -> '+c.to))]}))
  },null,2)+'\n');
  console.log('Normalized '+figures.length+' equipment figures; labels, layouts, charts, and source proof unchanged.');
} finally { await browser.close(); }
