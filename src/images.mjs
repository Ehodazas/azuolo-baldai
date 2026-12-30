// Nuotraukų variantai: src/photos/*.jpg → img/<vardas>-<plotis>.avif ir vienas .webp atsarginis variantas.
// Jau paruošti failai praleidžiami. Naudojimas: node src/images.mjs
import sharp from 'sharp'; import { readdirSync, existsSync, mkdirSync, writeFileSync, statSync } from 'node:fs';
const IN='src/photos', OUT='img', W=[480,800,1200,1800]; mkdirSync(OUT,{recursive:true}); const man={};
// Šiltai apšviestos nuotraukos švelniai priartinamos prie bendro tono (tik interjerai, ne medienos pavyzdžiai)
const TONE={'dirbtuve-zymejimas':[1,.7],'meistras-dirbtuve':[1.28,.95],'meistras-kresle':[1.25,.95],'meistras-rankos':[1.12,.92],'meistras-oblius':[1.1,.95],'drabuzine-a1':[1.03,.68],'spinta-a1':[1.02,.7],'lentyna-a1':[1.02,.82],'dirbtuve-matavimas':[1,.72],'stalas-c1':[1.04,.86],'virtuve-c1':[1.02,.84]};
const src=(n,f)=>TONE[n]?sharp(`${IN}/${f}`).modulate({brightness:TONE[n][0],saturation:TONE[n][1]}):sharp(`${IN}/${f}`);
const job=async f=>{ const n=f.replace(/\.jpg$/,''); const m=await sharp(`${IN}/${f}`).metadata(); const ws=[...new Set(W.map(w=>Math.min(w,m.width)))]; const lq=await src(n,f).resize({width:16}).webp({quality:30}).toBuffer(); man[n]={w:m.width,h:m.height,ws,b:'data:image/webp;base64,'+lq.toString('base64')};
  for(const w of ws){ const o=`${OUT}/${n}-${w}.avif`; if(!existsSync(o)) await src(n,f).resize({width:w}).avif({quality:w>1000?46:50,effort:3}).toFile(o); }
  for (const [w,x] of (n.startsWith('mediena')?[[480,'-480'],[800,'-800']]:[[480,'-480']])) { const t=`${OUT}/${n}${x}.webp`; if(!existsSync(t)) await src(n,f).resize({width:w}).webp({quality:70}).toFile(t); }
  const b=`${OUT}/${n}.webp`; if(!existsSync(b)) await src(n,f).resize({width:Math.min(1000,m.width)}).webp({quality:72}).toFile(b); };
const q=readdirSync(IN).filter(f=>f.endsWith('.jpg')&&statSync(`${IN}/${f}`).size>10000); await Promise.all([0].map(async()=>{while(q.length)await job(q.shift())}));
writeFileSync('src/images.json',JSON.stringify(man,null,1)); console.log(Object.keys(man).length,'nuotraukos');
