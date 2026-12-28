// node stills.mjs <outdir> t1,t2,...   quick look at exact moments, half size
import {createRequire} from 'module';import fs from 'fs';const {chromium}=createRequire('/opt/')('playwright');
const [o,ts]=process.argv.slice(2);fs.mkdirSync(o,{recursive:true});const T=ts.split(',').map(Number);const N=4;
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
await Promise.all(Array.from({length:N},async(_,w)=>{const p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()=='error'&&console.log(m.text()));
 await p.goto('file://'+process.cwd()+'/index.html');await p.waitForFunction('window.__ok',null,{timeout:60000});
 for(let i=w;i<T.length;i+=N){await p.evaluate(t=>window.__draw(t),T[i]);await p.screenshot({path:`${o}/${String(i).padStart(3,'0')}.jpg`,type:'jpeg',quality:85})}}));await b.close();
