import {THREE,canvasTex,font,rnd,redrawAll,stroke,ringPts} from './lib.js';
import {bag} from './props.js';import {chip} from './props2.js';import {makeMan,setReal} from './man.js';
import f1 from '../node_modules/@fontsource/big-shoulders-stencil-display/files/big-shoulders-stencil-display-latin-900-normal.woff2';
import f2 from '../node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff2';
import f3 from '../node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2';
const R=new THREE.WebGLRenderer({canvas:document.getElementById('gl'),antialias:true,preserveDrawingBuffer:true,alpha:true});R.setSize(1920,1080,false);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(28,16/9,2,40);cam.position.set(0,2,11);cam.lookAt(0,2,0);
S.add(new THREE.HemisphereLight(0xffffff,0xb5a08a,2.1));const sun=new THREE.DirectionalLight(0xfff0d8,2.7);sun.position.set(-5,9,9);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);sun.shadow.normalBias=.03;S.add(sun);
// bag with a clear window: empty top, chips below, printed yellow foil around it
const g=new THREE.Group(),b=bag();g.add(b);S.add(g);b.puff(1.05);b.children[0].castShadow=false;b.children[1].material.color.set(0xf4f8fb);b.children[1].material.metalness=0;b.children[1].material.emissive.set(0x5a6670);
b.front.map=canvasTex(1024,1400,(c,w,h)=>{c.fillStyle='#ffc21a';c.fillRect(0,0,w,h);c.fillStyle='rgba(0,0,0,.2)';for(let x=0;x<w;x+=24){c.fillRect(x,0,10,64);c.fillRect(x,h-64,10,64)}
 c.save();c.globalCompositeOperation='destination-out';c.fillStyle='#000';c.beginPath();c.roundRect(82,112,w-164,h*.655,70);c.fill();c.restore();
 c.fillStyle='#e2281c';c.beginPath();c.ellipse(w/2,h*.845,w*.4,h*.092,-.05,0,7);c.fill();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font=font(215);c.fillText('CHIPS',w/2,h*.852)});b.front.needsUpdate=true;
for(let i=0;i<64;i++){const m=chip(i+1,.25,.18,0xffc545);const r=Math.floor(i/8);m.position.set((i%8-3.5)*.108+(rnd(i)-.5)*.05,.5+r*.085+rnd(i+3)*.05,-.02+(rnd(i+7)-.5)*.2+r*.008);m.rotation.set(.7+rnd(i)*1.5,rnd(i+1)*6,(rnd(i+2)-.5)*1.4);g.add(m)}
g.scale.setScalar(2.28);g.position.set(2.5,-.42,0);g.rotation.set(0,-.1,-.05);
const ring=stroke(ringPts(1.36,.98,.22),.075,0xff1f1f);ring.reveal(1);ring.position.set(2.3,3.0,1.35);S.add(ring);
const man=makeMan();S.add(man);setReal(0);
man.pose({x:-2.5,y:-2.0,z:1.6,s:1.72,yaw:.22,roll:.05,talk:0,look:[1,.55],brow:1.35,hl:[-.62,.98,.5],hr:[1.62,1.5,.3]},0);
Promise.all([new FontFace('BSS',`url(${f1})`,{weight:'900'}).load(),new FontFace('JBM',`url(${f2})`,{weight:'700'}).load(),new FontFace('Anton',`url(${f3})`).load()]).then(fs=>{fs.forEach(f=>document.fonts.add(f));redrawAll();
 // wide-open mouth
 man.traverse(m=>{if(m.isMesh&&m.material.isMeshBasicMaterial&&Math.abs(m.position.z-.012)<1e-6)m.position.z=.02;if(m.isMesh&&m.material.color.getHex()===0x17130f&&m.scale.y>.5)m.receiveShadow=false;if(m.isMesh&&Math.abs(m.position.y-.41)<.001)m.scale.z=m.position.z>.05?1.0:m.position.z>.04?1.05:1.12});R.render(S,cam);window.__ok=1});
