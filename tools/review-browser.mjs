import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import { serve } from './serve.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'review');
await fs.mkdir(output, { recursive: true });
const profile = await fs.mkdtemp(path.join(os.tmpdir(), 'ds-manual-browser-'));
const chrome = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const child = spawn(chrome, ['--headless=new', '--no-first-run', '--no-default-browser-check', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { windowsHide: true, stdio: 'ignore' });
child.on('error', error => console.error(error.message));
const server = serve(0);
await once(server, 'listening');
let socket;
try {
  let port;
  for (let i = 0; i < 100; i++) {
    try { port = (await fs.readFile(path.join(profile, 'DevToolsActivePort'), 'utf8')).split('\n')[0]; break; } catch { await new Promise(r => setTimeout(r, 100)); }
  }
  assert(port, 'Chrome did not start; set CHROME_PATH to your Chrome executable');
  const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  socket = new WebSocket(targets.find(t => t.type === 'page').webSocketDebuggerUrl);
  await new Promise(resolve => socket.addEventListener('open', resolve, { once: true }));
  let nextId = 0;
  const pending = new Map();
  const errors = [];
  socket.addEventListener('message', event => {
    const message = JSON.parse(event.data);
    if (message.id) {
      const job = pending.get(message.id);
      if (job) { pending.delete(message.id); clearTimeout(job.timer); message.error ? job.reject(Error(JSON.stringify(message.error))) : job.resolve(message.result); }
    }
    if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails.text);
    if (message.method === 'Network.responseReceived' && message.params.response.status >= 400 && !message.params.response.url.endsWith('favicon.ico')) errors.push(`${message.params.response.status}: ${message.params.response.url}`);
  });
  function call(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = ++nextId;
      const timer = setTimeout(() => { pending.delete(id); reject(Error(`Timed out: ${method}`)); }, 15000);
      pending.set(id, { resolve, reject, timer }); socket.send(JSON.stringify({ id, method, params }));
    });
  }
  async function evaluate(expression) {
    const result = await call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails) throw Error(result.exceptionDetails.text);
    return result.result.value;
  }
  await call('Page.enable'); await call('Runtime.enable'); await call('Network.enable');
  const checks = [];
  for (const [name, width, height] of [['desktop', 1440, 1000], ['mobile', 390, 844]]) {
    await call('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
    await call('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/dynamic-storms-manual/` });
    for (let i = 0; i < 50; i++) {
      if (await evaluate('document.readyState === "complete" && !!document.querySelector("article")')) break;
      await new Promise(r => setTimeout(r, 100));
    }
    await evaluate('document.fonts.ready.then(() => true)');
    const result = await evaluate(`(() => {
      const table = document.querySelector('.table-scroll');
      return { width: innerWidth, scrollWidth: document.documentElement.scrollWidth,
        headingFont: getComputedStyle(document.querySelector('h1')).fontFamily,
        headingWeight: getComputedStyle(document.querySelector('h1')).fontWeight,
        fonts: [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family),
        tableContained: table.getBoundingClientRect().right <= innerWidth,
        tableScrolls: table.scrollWidth > table.clientWidth,
        missingAnchors: [...document.querySelectorAll('a[href*="#"]')].filter(a => a.origin === location.origin && a.pathname === location.pathname && a.hash && !document.getElementById(decodeURIComponent(a.hash.slice(1)))).map(a => a.href) };
    })()`);
    assert(result.scrollWidth <= width, `${name}: page overflows horizontally`);
    assert(result.headingFont.includes('Orbitron'));
    assert.equal(result.headingWeight, '600');
    assert(result.fonts.includes('Orbitron') && result.fonts.includes('Inter'));
    assert(result.tableContained);
    if (name === 'mobile') assert(result.tableScrolls, 'Mobile table should scroll within its region');
    assert.deepEqual(result.missingAnchors, []);
    const anchorTarget = await evaluate('new URL(document.querySelector(".chapter-nav a").href).pathname');
    assert.equal(anchorTarget, '/dynamic-storms-manual/', 'Section links must stay on the current document');
    await evaluate('document.querySelector(".chapter-nav a").click()');
    assert.equal(await evaluate('location.hash'), '#weather-hazards');
    await evaluate('document.querySelector(".page-links a").click()');
    for (const [suffix, full] of [['top', false], ['full', true]]) {
      const metrics = await call('Page.getLayoutMetrics');
      const params = { format: 'png', captureBeyondViewport: full };
      if (full) params.clip = { x: 0, y: 0, width, height: metrics.cssContentSize.height, scale: 1 };
      const shot = await call('Page.captureScreenshot', params);
      await fs.writeFile(path.join(output, `${name}-${suffix}.png`), Buffer.from(shot.data, 'base64'));
    }
    await evaluate('document.querySelector(".table-scroll").scrollIntoView({block:"center"})');
    const shot = await call('Page.captureScreenshot', { format: 'png' });
    await fs.writeFile(path.join(output, `${name}-table.png`), Buffer.from(shot.data, 'base64'));
    checks.push({ name, ...result });
  }
  for (const [name, width, height] of [['desktop', 1440, 1000], ['mobile', 390, 844]]) {
    await call('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
    await call('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/dynamic-storms-manual/en/mission-environment.html` });
    for (let i = 0; i < 50; i++) {
      if (await evaluate('document.readyState === "complete" && !!document.querySelector("#temperature-venus")')) break;
      await new Promise(r => setTimeout(r, 100));
    }
    await evaluate('document.fonts.ready.then(() => true)');
    const result = await evaluate(`(() => {
      const diagrams = [...document.querySelectorAll('.diagram-canvas')];
      const ids = [...document.querySelectorAll('[id]')].map(el => el.id);
      return {width:innerWidth,scrollWidth:document.documentElement.scrollWidth,
        figures:document.querySelectorAll('.manual-figure').length,diagrams:diagrams.length,
        figureHints:document.querySelectorAll('.figure-hint').length,
        hintVisible:getComputedStyle(document.querySelector('.figure-hint')).display !== 'none',
        articleWidth:document.querySelector('article').getBoundingClientRect().width,
        h4Fonts:[...document.querySelectorAll('h4')].map(el=>getComputedStyle(el).fontFamily),
        labels:document.querySelectorAll('.diagram-label').length,
        duplicateIds:ids.filter((id,i) => ids.indexOf(id)!==i),
        unprotectedReadings:[...document.querySelectorAll('.diagram-label')].filter(el=>/^[−\\d:.,\\s]+$/.test(el.textContent) && !el.querySelector('[translate="no"]')).map(el=>el.textContent),
        missingAnchors:[...document.querySelectorAll('a[href^="#"]')].filter(a=>!document.getElementById(a.hash.slice(1))).map(a=>a.hash),
        diagramOverflow:diagrams.flatMap(canvas=>[...canvas.querySelectorAll('.diagram-label')].filter(el=>{const r=el.getBoundingClientRect(),b=canvas.getBoundingClientRect();return r.left<b.left-2||r.right>b.right+2||r.top<b.top-2||r.bottom>b.bottom+2;}).map(el=>({figure:canvas.closest('figure').id,label:el.textContent}))),
        overlappingLabels:diagrams.flatMap(canvas=>{const labels=[...canvas.querySelectorAll('.diagram-label')];return labels.flatMap((a,i)=>labels.slice(i+1).filter(b=>{const ar=a.getBoundingClientRect(),br=b.getBoundingClientRect();return Math.min(ar.right,br.right)-Math.max(ar.left,br.left)>2 && Math.min(ar.bottom,br.bottom)-Math.max(ar.top,br.top)>2;}).map(b=>({figure:canvas.closest('figure').id,a:a.textContent,b:b.textContent})));})};
    })()`);
    checks.push({ name: `${name}-chapter2`, ...result });
    await fs.writeFile(path.join(output, `${name}-chapter2-validation.json`), JSON.stringify(result,null,2));
    assert.equal(result.figures, 6); assert.equal(result.diagrams, 9);
    assert.equal(result.figureHints, 1);
    assert.equal(result.hintVisible, result.articleWidth < 720);
    assert(result.h4Fonts.every(font=>font.includes('Orbitron')));
    assert(result.scrollWidth <= width, 'Chapter 2 must not overflow the page');
    assert.deepEqual(result.duplicateIds, []); assert.deepEqual(result.unprotectedReadings, []);
    assert.deepEqual(result.missingAnchors, []);
    for (const [id, selector] of [['survey', '#survey-coordinates'], ['front', '#front-anatomy .figure-panel'], ['temperature', '#temperature-mars']]) {
      await evaluate(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'center'})`);
      const shot = await call('Page.captureScreenshot', {format:'png'});
      await fs.writeFile(path.join(output, `${name}-chapter2-${id}.png`), Buffer.from(shot.data,'base64'));
    }
    // A layout stress test, not a shipped French edition or an automated translation service.
    const french = JSON.parse(await fs.readFile(path.join(root, 'tests/fixtures/french-diagram-labels.json'), 'utf8'));
    const translated = await evaluate(`(() => {
      const words=${JSON.stringify(french)};let count=0;
      for(const el of document.querySelectorAll('.diagram-label,.chart-legend li')) {
        const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
        for(const node of nodes)if(!node.parentElement.closest('[translate="no"]') && words[node.textContent.trim()]){node.textContent=node.textContent.replace(node.textContent.trim(),words[node.textContent.trim()]);count++;}
      }
      return count;
    })()`);
    assert(translated > 40);
    const layout = await evaluate(`(() => {
      const rect=el=>{const range=document.createRange();range.selectNodeContents(el);return range.getBoundingClientRect();};
      return [...document.querySelectorAll('.diagram-canvas')].flatMap(canvas=>{
        const labels=[...canvas.querySelectorAll('.diagram-label')],c=canvas.getBoundingClientRect();
        return labels.flatMap((a,i)=>{const ar=rect(a);const problems=[];
          if(ar.left<c.left-2||ar.right>c.right+2||ar.top<c.top-2||ar.bottom>c.bottom+2)problems.push({figure:canvas.closest('figure').id,outside:a.textContent});
          for(const b of labels.slice(i+1)){const br=rect(b);if(Math.min(ar.right,br.right)-Math.max(ar.left,br.left)>2&&Math.min(ar.bottom,br.bottom)-Math.max(ar.top,br.top)>2)problems.push({figure:canvas.closest('figure').id,a:a.textContent,b:b.textContent});}
          return problems;
        });
      });
    })()`);
    await fs.writeFile(path.join(output, `${name}-french-label-check.json`),JSON.stringify(layout,null,2));
    for(const [id,selector] of [['survey','#survey-coordinates'],['front','#front-anatomy .figure-panel'],['temperature','#temperature-mars']]) {
      await evaluate(`document.querySelector(${JSON.stringify(selector)}).scrollIntoView({block:'center'})`);
      const shot=await call('Page.captureScreenshot',{format:'png'});
      await fs.writeFile(path.join(output,`${name}-french-${id}.png`),Buffer.from(shot.data,'base64'));
    }
    assert.deepEqual(layout, [], `${name}: French diagram labels must not collide or clip`);
    checks.push({name:`${name}-french-labels`,translated,layout});
  }
  assert.deepEqual(errors, []);
  await fs.writeFile(path.join(output, 'validation.json'), JSON.stringify({ checks, errors }, null, 2) + '\n');
  console.log('PASS both chapters at desktop and 390px: fonts, anchors, overflow, scrolling, figure labels, French label layout, resource loading. Screenshots in review/.');
  await call('Browser.close');
} finally {
  socket?.close(); server.close(); child.kill();
  // This is the unique temporary profile created above, never a user's Chrome profile.
  if (path.dirname(profile) === os.tmpdir() && path.basename(profile).startsWith('ds-manual-browser-')) {
    await fs.rm(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 }).catch(() => {});
  }
}
