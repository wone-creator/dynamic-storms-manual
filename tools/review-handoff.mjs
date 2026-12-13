import fs from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import { gzipSync } from 'node:zlib';
import { browserSession } from './browser-session.mjs';
import { serve } from './serve.mjs';
import { root } from './build.mjs';

const server=serve(0);
await new Promise(r=>server.on('listening',r));
const origin=`http://127.0.0.1:${server.address().port}/dynamic-storms-manual/`;
const output=path.join(root,'review/review-fixes');
await fs.mkdir(output,{recursive:true});
const browser=await browserSession();
const requested=[['2-2','mission-environment','front-anatomy'],['3-1','forecasting','figure-3-1'],['3-5','forecasting','figure-3-5'],['3-10','forecasting','figure-3-10'],['6-2','power-trading','figure-6-2']];
let weight;
try {
  for(const width of [1440,390]) {
    await browser.call('Emulation.setDeviceMetricsOverride',{width,height:1000,deviceScaleFactor:1,mobile:false});
    for(const [number,slug,id] of requested) {
      await browser.call('Page.navigate',{url:origin+'en/'+slug+'.html'});
      await browser.evaluate(`new Promise(resolve=>{
        const ready=()=>{document.querySelectorAll('img').forEach(i=>i.loading='eager');document.fonts.ready.then(()=>Promise.all([...document.images].map(i=>i.decode()))).then(resolve)};
        document.readyState==='complete'?ready():addEventListener('load',ready,{once:true});
      })`);
      const height=await browser.evaluate(`Math.ceil(document.getElementById(${JSON.stringify(id)}).getBoundingClientRect().height)+60`);
      await browser.call('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile:false});
      await browser.evaluate(`document.getElementById(${JSON.stringify(id)}).scrollIntoView({block:'start'});new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))`);
      const shot=await browser.call('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});
      await fs.writeFile(path.join(output,`${width}-figure-${number}.png`),Buffer.from(shot.data,'base64'));
      if(number==='6-2') {
        const paint=await browser.evaluate(`(()=>{const f=document.getElementById('figure-6-2');return [...f.querySelectorAll('rect[fill^="url("]')].map(e=>{const id=e.getAttribute('fill').match(/#([^)'"]+)/)[1];return {id,resolves:!!f.querySelector('[id="'+id+'"] path')}})})()`);
        assert.equal(paint.length,4);assert(paint.every(p=>p.resolves),'Damage bands and legend swatches must resolve to painted patterns');
      }
      if(!weight && slug==='forecasting') {
        const urls=await browser.evaluate(`[location.href,...performance.getEntriesByType('resource').map(r=>r.name)].filter(u=>new URL(u).origin===location.origin)`);
        const files=[];
        for(const url of new Set(urls)) {
          const response=await fetch(url);const bytes=(await response.arrayBuffer()).byteLength;
          files.push({file:new URL(url).pathname.replace('/dynamic-storms-manual/',''),bytes});
        }
        weight={description:'Uncompressed cold page with every image loaded, including CSS and fonts. No transfer compression or caching assumed.',bytes:files.reduce((sum,f)=>sum+f.bytes,0),files};
        weight.estimatedGzipTransferBytes=0;
        for(const file of files){const bytes=await fs.readFile(path.join(root,'dist',file.file));weight.estimatedGzipTransferBytes+=/\.(html|css)$/.test(file.file)?gzipSync(bytes).length:bytes.length;}
        weight.transferNote='Estimate with HTML/CSS gzip and existing WOFF2/WebP; hosting response not measured.';
      }
    }
  }
  await fs.writeFile(path.join(output,'page-weight.json'),JSON.stringify(weight,null,2));
  console.log(JSON.stringify({screenshots:10,forecastingBytes:weight.bytes,megabytes:weight.bytes/1e6,output},null,2));
} finally {await browser.close();await new Promise(r=>server.close(r));}
