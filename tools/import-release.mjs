// One-time import from the reviewed release's semantic proof. Never run on the
// published PDF or game files; source-root is read-only. English edits thereafter
// belong in manual/en. Artwork labels are split from geometry before export.
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';
import { browserSession } from './browser-session.mjs';
import { scopeSvg } from './figures.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.resolve(process.argv[2] || '');
if (!process.argv[2]) throw Error('Usage: node tools/import-release.mjs SOURCE_ROOT');
const proof = path.join(source, 'ManualAssets/Proofs/generated/manual-complete-trading-review1/weather-field-manual.html');
const bookPath = path.join(source, 'ManualAssets/BoundPrototype/book.json');
const hash = data => createHash('sha256').update(data).digest('hex');
const config = [
  ['3','forecasting','Forecasting, observation and tracking',23,46],
  ['4','outdoor-work','Outdoor work and travel',47,59],
  ['5','base-protection','Base protection, equipment and recovery',60,66],
  ['6','power-trading','Power and trading',67,73],
  ['A','device-reference','Device fields, states and units',74,78],
  ['B','equipment-vulnerability','Equipment vulnerability register',79,83],
  ['C','ic10-examples','IC10 procedures and examples',84,88],
  ['D','troubleshooting','Troubleshooting and field reference',89,92]
];
const browser = await browserSession();
try {
  await browser.call('Page.navigate',{url:pathToFileURL(proof).href});
  await new Promise(r=>setTimeout(r,1500));
  await browser.evaluate('document.fonts.ready.then(()=>true)');
  // Keep the release's semantic grouping, not the PDF's visual line breaks.
  const chapters = await browser.evaluate(String.raw`(() => {
    const inline = e => {
      if(e.nodeType===3)return e.textContent.replace(/\u00a0/g,' ');
      const children=[...e.childNodes].map(inline).join('');
      if(e.matches('code'))return '\x60'+children+'\x60';
      if(e.matches('strong,b'))return '**'+children+'**';
      if(e.matches('em,i'))return '*'+children+'*';
      if(e.matches('br'))return ' ';
      return children;
    };
    const convert = e => {
      if(e.nodeType!==1)return '';
      if(e.matches('figure'))return '\n\n::: figure figure-'+e.dataset.figure.replace('.','-')+'\n\n';
      if(e.matches('svg,img,.signal'))return '';
      if(e.matches('aside.safety,.safety-box')){
        const type=/danger/i.test(e.className)?'danger':'warning';
        return '\n\n::: '+type+'\n'+[...e.children].map(convert).join('')+'\n:::\n\n';
      }
      if(e.matches('pre'))return '\n\n\x60\x60\x60ic10\n'+e.textContent.trim()+'\n\x60\x60\x60\n\n';
      if(e.matches('table')){
        const rows=[...e.querySelectorAll('tr')].map(r=>[...r.children].map(c=>inline(c).replace(/\s+/g,' ').trim().replace(/\|/g,'\\|')));
        const caption=e.querySelector('caption')?.textContent.trim();
        return '\n\n'+(caption?'#### '+caption+'\n\n':'')+'| '+rows[0].join(' | ')+' |\n| '+rows[0].map(()=> '---').join(' | ')+' |\n'+rows.slice(1).map(r=>'| '+r.join(' | ')+' |').join('\n')+'\n\n';
      }
      if(e.matches('h1,h2,h3,h4'))return '\n\n'+'#'.repeat(Number(e.tagName[1]))+' '+inline(e).trim()+'\n\n';
      if(e.matches('.listing-caption'))return '\n\n#### '+inline(e).trim()+'\n\n';
      if(e.matches('ul,ol'))return '\n\n'+[...e.children].map((li,i)=>(e.matches('ol')?Number(e.getAttribute('start')||1)+i+'. ':'- ')+inline(li).trim()).join('\n')+'\n\n';
      if(e.matches('p'))return '\n\n'+inline(e).trim()+'\n\n';
      return [...e.children].map(convert).join('');
    };
    return ${JSON.stringify(config)}.map(c=>({number:c[0],body:[...document.querySelectorAll('.page')].filter(p=>+p.dataset.bookPage>=c[3]&&+p.dataset.bookPage<=c[4]).map(p=>convert(p.querySelector('main,.content'))).join('').replace(/\n{3,}/g,'\n\n')}));
  })()`);
  await fs.mkdir(path.join(root,'review'),{recursive:true});
  await fs.writeFile(path.join(root,'review/imported-chapters.json'),JSON.stringify(chapters,null,2));
  const figures = await browser.evaluate(String.raw`(() => {
    return [...document.querySelectorAll('figure')].filter(f=>Number(f.dataset.figure)>=3).map(f=>{
      const caption=f.querySelector('figcaption')?.textContent.trim()||'';
      const title=caption.match(/^Figure \d+\.\d+\. [^.]+\./)?.[0]||caption;
      const roots=[...f.querySelectorAll('svg')].filter(s=>!s.parentElement.closest('svg'));
      const extras=[...f.querySelectorAll('h4,p')].filter(e=>!e.closest('svg')).map(e=>e.textContent.trim());
      const panels=roots.map((s,i)=>{
        const box=s.viewBox.baseVal, sr=s.getBoundingClientRect(), labels=[];
        for(const t of s.querySelectorAll('text')){
          const r=t.getBoundingClientRect(),st=getComputedStyle(t);
          if(r.width===0||r.height===0||r.right<sr.left||r.left>sr.right||r.bottom<sr.top||r.top>sr.bottom)continue;
          const cx=(r.x+r.width/2-sr.x)/sr.width*100,cy=(r.y+r.height/2-sr.y)/sr.height*100;
          if(cx<0||cx>100||cy<0||cy>100)continue;
          const spans=[...t.querySelectorAll('tspan')];
          const text=spans.length?spans.map(e=>e.textContent.trim()).join('\n'):t.textContent.trim();
          const m=t.getScreenCTM(),rotation=Math.atan2(m.b,m.a)*180/Math.PI;
          labels.push({id:'label-'+labels.length,text,x:cx,y:cy,width:Math.min(100,Math.max(r.width/sr.width*115,10)),fontSize:parseFloat(st.fontSize)*Math.hypot(m.a,m.b)/sr.width*100,weight:400,rotation});
        }
        const clone=s.cloneNode(true);
        const liveNodes=[s,...s.querySelectorAll('*')],copyNodes=[clone,...clone.querySelectorAll('*')];
        for(let j=0;j<liveNodes.length;j++){
          const st=getComputedStyle(liveNodes[j]);
          for(const key of ['fill','stroke','stroke-width','stroke-linecap','stroke-linejoin','opacity'])copyNodes[j].setAttribute(key,st.getPropertyValue(key));
        }
        clone.querySelectorAll('text,title,desc,style,script,foreignObject').forEach(e=>e.remove());
        for(const e of [clone,...clone.querySelectorAll('*')]){
          e.removeAttribute('aria-labelledby');e.removeAttribute('role');
          e.removeAttribute('font-family');e.style.removeProperty('font-family');
          e.removeAttribute('class');
        }
        clone.setAttribute('width',box.width);clone.setAttribute('height',box.height);
        clone.style.cssText='';clone.setAttribute('aria-hidden','true');
        return {svg:clone.outerHTML,labels,width:box.width,height:box.height,bitmap:!!clone.querySelector('image'),heavy:clone.querySelectorAll('path').length>1000};
      });
      return {id:'figure-'+f.dataset.figure.replace('.','-'),number:f.dataset.figure,title:title.replace(/\.$/,''),caption:caption.slice(title.length).trim(),panels,extras,image:f.querySelector('img')?.src};
    });
  })()`);
  // Rasterize text-free photos and dense mesh line drawings; lightweight contour
  // maps/charts remain vectors. The rasterization dependency is used only here.
  const sharpModule=path.join(source,'.tools/vector-trace/node_modules/sharp');
  const sharp=createRequire(import.meta.url)(sharpModule);
  await fs.mkdir(path.join(root,'assets/figures'),{recursive:true});
  const catalog=JSON.parse(await fs.readFile(path.join(root,'manual/en/figures.json'),'utf8'));
  for(const f of figures){
    const entry={title:f.title,caption:f.caption,panels:[]};
    if(!f.panels.length){
      const file=fileURLToPath(f.image), art=f.id+'-0';
      await fs.copyFile(file,path.join(root,'assets/figures',art+'.png'));
      const m=await sharp(file).metadata();
      await fs.writeFile(path.join(root,'templates/figures',art+'.json'),JSON.stringify({width:m.width,height:m.height,minWidth:600,raster:art+'.png',labels:[]},null,2));
      entry.panels.push({art,labels:{}});
    }
    for(let i=0;i<f.panels.length;i++){
      const p=f.panels[i], art=f.id+'-'+i,labels={},layout={width:p.width,height:p.height,minWidth:640,labels:[]};
      if(f.number==='3.1')layout.minWidth=280;
      for(const {text,...label}of p.labels){labels[label.id]=text;layout.labels.push(label);}
      let svg=p.svg.replace(/file:[^'"\s<>]+/g,'').replace(/font-family\s*:\s*[^;"}]+;?/g,'');
      if(p.bitmap||p.heavy){
        layout.raster=art+'.png';
        await sharp(Buffer.from(svg)).resize({width:1600}).png().toFile(path.join(root,'assets/figures',layout.raster));
      }else{
        // Scope all SVG references to this panel, even when the source repeats a map.
        svg = scopeSvg(svg, art);
        await fs.writeFile(path.join(root,'templates/figures',art+'.svg'),svg);
      }
      await fs.writeFile(path.join(root,'templates/figures',art+'.json'),JSON.stringify(layout,null,2));
      const panel={art,labels};
      if(['3.1','3.5','3.10'].includes(f.number)){panel.title=f.extras[i*2];panel.description=f.extras[i*2+1];}
      entry.panels.push(panel);
    }
    if(f.number==='3.5')entry.note=f.extras.at(-1);
    catalog[f.id]=entry;
  }
  await fs.writeFile(path.join(root,'manual/en/figures.json'),JSON.stringify(catalog,null,2)+'\n');
  const audit={sourceVersion:'1.0.0',proof:'ManualAssets/Proofs/generated/manual-complete-trading-review1/weather-field-manual.html',proofSha256:hash(await fs.readFile(proof)),bookSha256:hash(await fs.readFile(bookPath)),chapters:config,figures:figures.map(f=>({id:f.id,panels:f.panels.length||1,labels:f.panels.reduce((n,p)=>n+p.labels.length,0)}))};
  await fs.writeFile(path.join(root,'docs/full-manual-import.json'),JSON.stringify(audit,null,2)+'\n');
  console.log('Imported semantic text and '+figures.length+' figures; review/imported-chapters.json awaits editorial conversion.');
}finally{await browser.close();}
