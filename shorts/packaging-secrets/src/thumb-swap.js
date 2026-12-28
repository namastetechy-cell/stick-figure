import {THREE,redrawAll,mesh,std,M} from './lib.js';import {pizzaBox,pizza} from './props.js';
import f1 from '../node_modules/@fontsource/big-shoulders-stencil-display/files/big-shoulders-stencil-display-latin-900-normal.woff2';
import f3 from '../node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2';
const R=new THREE.WebGLRenderer({canvas:document.getElementById('gl'),antialias:true,preserveDrawingBuffer:true,alpha:true});R.setSize(1920,1080,false);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(24,16/9,2,50);cam.position.set(0,10.4,11.2);cam.lookAt(0,0,-1.02);
S.add(new THREE.HemisphereLight(0xffffff,0xd0b090,2.2));const sun=new THREE.DirectionalLight(0xfff0d8,2.9);sun.position.set(-5,9,5);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);sun.shadow.normalBias=.03;Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8});S.add(sun);
const fl=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.ShadowMaterial({opacity:.42}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;S.add(fl);
const b=pizzaBox(3.3,.5);b.fold(1,1,1);b.position.set(-2.5,.03,.5);b.rotation.y=.3;S.add(b);
const p=pizza(1.95);p.position.set(2.5,.02,.45);p.rotation.y=.12;S.add(p);
const s=p.slices[6];s.position.set(Math.cos(s.userData.a)*.42,.28,-Math.sin(s.userData.a)*.42); // one slice lifting out
// cut-out cardboard arrow hopping from square to round
const sh=new THREE.Shape(),pt=(a,r)=>[Math.cos(a)*r,Math.sin(a)*r];const A0=2.55,A1=.95;
for(let i=0;i<=24;i++){const a=A0+(A1-A0)*i/24;sh[i?'lineTo':'moveTo'](...pt(a,1.7+.0*i))}
sh.lineTo(...pt(A1,2.02));sh.lineTo(...pt(.45,1.42));sh.lineTo(...pt(A1,.86));
for(let i=24;i>=0;i--){const a=A0+(A1-A0)*i/24;sh.lineTo(...pt(a,1.18))}sh.closePath();
const ar=mesh(new THREE.ExtrudeGeometry(sh,{depth:.16,bevelEnabled:false}),[new THREE.MeshBasicMaterial({color:0xffe21a}),std({color:0xb56a1c})]);
ar.scale.setScalar(.92);ar.position.set(-.12,.75,.62);ar.rotation.x=-.75;S.add(ar);
Promise.all([new FontFace('BSS',`url(${f1})`,{weight:'900'}).load(),new FontFace('Anton',`url(${f3})`).load()]).then(fs=>{fs.forEach(f=>document.fonts.add(f));redrawAll();R.render(S,cam);window.__ok=1});
