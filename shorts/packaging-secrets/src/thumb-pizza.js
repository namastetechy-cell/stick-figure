import {THREE,redrawAll,mesh,M,P} from './lib.js';import {pizzaBox,pizza} from './props.js';
import f1 from '../node_modules/@fontsource/big-shoulders-stencil-display/files/big-shoulders-stencil-display-latin-900-normal.woff2';
import f3 from '../node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2';
const R=new THREE.WebGLRenderer({canvas:document.getElementById('gl'),antialias:true,preserveDrawingBuffer:true,alpha:true});R.setSize(1920,1080,false);R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(26,16/9,2,40);cam.position.set(0,8.6,6.7);cam.lookAt(0,.8,-.42);
S.add(new THREE.HemisphereLight(0xffffff,0xc9a07a,2.2));const sun=new THREE.DirectionalLight(0xfff0d8,2.8);sun.position.set(-4,9,7);sun.castShadow=true;sun.shadow.mapSize.set(4096,4096);sun.shadow.normalBias=.03;S.add(sun);
const fl=new THREE.Mesh(new THREE.PlaneGeometry(60,60),new THREE.ShadowMaterial({opacity:.38}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;S.add(fl);
const b=pizzaBox(3.3,.5);b.fold(1,-.02,1);S.add(b);const p=pizza(1.42);p.position.set(0,.08,-.1);p.rotation.y=.2;S.add(p);
// bright empty corners with chunky arrows: the "reason" to be curious about
for(const [x,z] of [[-1,1],[1,1]]){const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(1,0);sh.lineTo(0,1);const m=new THREE.Mesh(new THREE.ShapeGeometry(sh),new THREE.MeshBasicMaterial({color:0xffe600,side:2}));m.rotation.x=-Math.PI/2;m.scale.set(-x*1.0,z*1.0,1);m.position.set(x*1.62,.06,z*1.62);S.add(m)}
Promise.all([new FontFace('BSS',`url(${f1})`,{weight:'900'}).load(),new FontFace('Anton',`url(${f3})`).load()]).then(fs=>{fs.forEach(f=>document.fonts.add(f));redrawAll();R.render(S,cam);window.__ok=1});
