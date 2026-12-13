import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { browserSession } from './browser-session.mjs';
import { serve } from './serve.mjs';
import { root } from './build.mjs';

const server = serve(0);
await new Promise(r => server.on('listening', r));
const origin = `http://127.0.0.1:${server.address().port}/dynamic-storms-manual/`;
const manifest = JSON.parse(await fs.readFile(path.join(root, 'dist/manifest.json'), 'utf8'));
const output = path.join(root, 'review/full-manual');
await fs.mkdir(output, { recursive: true });
const browser = await browserSession(), results = [], problems = [];
try {
  for (const width of [1440, 390]) {
    await browser.call('Emulation.setDeviceMetricsOverride', {width, height:1000, deviceScaleFactor:1, mobile:false});
    for (const chapter of manifest.languages.en) {
      await browser.call('Page.navigate', {url:origin + 'en/' + chapter.slug + '.html'});
      await browser.evaluate(`new Promise(resolve => {
        const ready = () => { document.querySelectorAll('img').forEach(i=>i.loading='eager'); document.fonts.ready.then(() => Promise.all([...document.images].map(i => i.decode().catch(() => {})))).then(resolve); };
        if(document.readyState==='complete') ready(); else addEventListener('load',ready,{once:true});
      })`);
      const result = await browser.evaluate(`(async () => {
        const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);
        const links=[...new Set([...document.querySelectorAll('a[href],img[src],link[href]')].map(e=>e.href||e.src))];
        const badLinks=[];
        for(const link of links){const url=new URL(link);if(url.origin!==location.origin)continue;
          const response=await fetch(url);if(!response.ok){badLinks.push(link);continue;}
          if(url.hash && response.headers.get('content-type').includes('text/html')) {
            const doc=new DOMParser().parseFromString(await response.text(),'text/html');
            if(!doc.getElementById(decodeURIComponent(url.hash.slice(1))))badLinks.push(link);
          }
        }
        const diagrams=[...document.querySelectorAll('.diagram-canvas')];
        const outside=[],overlaps=[];
        for(const canvas of diagrams){const bounds=canvas.getBoundingClientRect(), labels=[...canvas.querySelectorAll('.diagram-label')];
          for(const [i,a] of labels.entries()){const r=a.getBoundingClientRect();
            if(r.left<bounds.left-2||r.right>bounds.right+2||r.top<bounds.top-2||r.bottom>bounds.bottom+2)outside.push({figure:canvas.closest('figure').id,label:a.textContent});
            for(const b of labels.slice(i+1)){const s=b.getBoundingClientRect();if(Math.min(r.right,s.right)-Math.max(r.left,s.left)>2 && Math.min(r.bottom,s.bottom)-Math.max(r.top,s.top)>2)overlaps.push({figure:canvas.closest('figure').id,a:a.textContent,b:b.textContent});}
          }
        }
        return {overflow:document.documentElement.scrollWidth>innerWidth,badLinks,duplicateIds:ids.filter((id,i)=>ids.indexOf(id)!==i),
          brokenImages:[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src),outside,overlaps,
          fonts:document.fonts.check('600 20px Orbitron')&&document.fonts.check('400 17px Inter'),
          figures:document.querySelectorAll('figure').length,tables:document.querySelectorAll('table').length};
      })()`);
      results.push({chapter:chapter.slug,width,...result});
      if(result.overflow||result.badLinks.length||result.duplicateIds.length||result.brokenImages.length||!result.fonts)problems.push({chapter:chapter.slug,width,...result});
      // Capture every new figure at desktop and each chapter's first table on mobile.
      const selectors = await browser.evaluate(width===1440 ? `[...document.querySelectorAll('figure')].map(e=>'#'+e.id)` : `[document.querySelector('.table-scroll')?'.table-scroll':'h1']`);
      for(const [i,selector] of selectors.entries()) {
        await browser.evaluate(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'center'})`);
        const shot=await browser.call('Page.captureScreenshot',{format:'png'});
        await fs.writeFile(path.join(output,`${width}-${chapter.slug}-${i}.png`),Buffer.from(shot.data,'base64'));
      }
    }
  }
  await fs.writeFile(path.join(output,'validation.json'),JSON.stringify({results,problems},null,2));
  console.log(JSON.stringify({pages:results.length,problems,labelIssues:results.filter(r=>r.outside.length||r.overlaps.length).map(r=>({chapter:r.chapter,width:r.width,outside:r.outside,overlaps:r.overlaps}))},null,2));
  assert.deepEqual(problems,[], 'Full manual page checks failed');
  assert.deepEqual(results.filter(r=>r.outside.length||r.overlaps.length),[], 'Figure labels clip or overlap');
} finally { await browser.close(); await new Promise(r=>server.close(r)); }
