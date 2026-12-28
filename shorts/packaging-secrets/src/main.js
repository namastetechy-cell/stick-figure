import {THREE,K,P,arc,rnd,thud,lerp,clamp,ease,redrawAll,mesh,M,std,stroke,ringPts,printPlane,font,panel,TH} from './lib.js';
import {pizzaBox,OPEN,pizza,can,tube,saddle,juice,bottle,bag,ribbon,disc,roundBox,sign,stage,flatSheet} from './props.js';
import {makeMan,setReal} from './man.js';
import {chips,soda,juiceS,capS,crisps,finale} from './scenes.js';
import gsap from 'gsap';
import f1 from '../node_modules/@fontsource/big-shoulders-stencil-display/files/big-shoulders-stencil-display-latin-900-normal.woff2';
import f2 from '../node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-700-normal.woff2';
export const DUR=179.2;const H=Math.PI/2;
const cv=document.getElementById('gl');
const R=new THREE.WebGLRenderer({canvas:cv,antialias:true,preserveDrawingBuffer:true});R.setPixelRatio(1);R.setSize(1920,1080,false);
R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const S=new THREE.Scene(),cam=new THREE.PerspectiveCamera(32,16/9,.1,80);
S.add(new THREE.HemisphereLight(0xfff6e6,0xb58a66,1.75));
const sun=new THREE.DirectionalLight(0xfff0d8,2.5);sun.position.set(-6,11,8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-8,near:1,far:32});sun.shadow.radius=5;sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;S.add(sun,sun.target);
const add=(p,...o)=>{p.add(...o);return o[0]};
const place=(o,x,y,z,s=1,ry=0)=>{o.position.set(x,y,z);o.scale.setScalar(s);o.rotation.set(0,ry,0);o.visible=s>.02};
const man=makeMan(),kid=makeMan();S.add(man,kid);
const tealStage=stage(0x17897f,'FOLD HERE   /   THIS WAY UP   /   PACKAGING SECRETS'),redStage=stage(0xc9402a,'SECRET 1 OF 6   /   PIZZA BOX   /   FOLD HERE');
const A=new THREE.Group(),B=new THREE.Group();S.add(A,B);A.add(tealStage);B.add(redStage);

// ---------- A: opening ----------
const box=new THREE.Group();A.add(box);const BS=2.7,bz=-1;
const wall=()=>panel(BS,BS);const red=new THREE.MeshBasicMaterial({color:0xd0452b});
const mkWall=(ry)=>{const q=new THREE.Group(),w=wall();w.rotation.x=H;w.rotation.y=0;w.position.set(0,BS/2,-BS/2);q.add(w);q.rotation.y=ry;const i=new THREE.Mesh(new THREE.PlaneGeometry(BS,BS),red);i.position.set(0,BS/2,-BS/2+.04);q.add(i);q.glow=i;return q};
const wb=mkWall(0),wr=mkWall(-H),wl=mkWall(H);const fl=add(box,panel(BS,BS));fl.position.y=.02;
const front=new THREE.Group();front.position.set(0,0,BS/2);const fw=panel(BS,BS);fw.rotation.x=-H;fw.position.y=BS/2;front.add(fw);box.add(front,wb,wr,wl);
const flaps=[0,1,2,3].map(i=>{const q=new THREE.Group();q.rotation.y=i*H;const h=new THREE.Group();h.position.set(0,BS,BS/2);const p=panel(BS-.05,BS/2-.02);p.rotation.x=Math.PI;p.position.set(0,0,-BS/4);h.add(p);q.add(h);box.add(q);return h});
const ghost=printPlane(1.36,1.3,64,64,(g,w,h)=>{g.fillStyle='rgba(255,235,200,.35)';g.fillRect(0,0,w,h)});ghost.position.set(0,1.42,TH/2+.006);front.add(ghost);
const one=printPlane(2.2,2.2,768,768,(g,w,h)=>{g.strokeStyle=g.fillStyle='#d8371f';g.lineWidth=26;g.beginPath();g.arc(w/2,h/2,w*.44,0,7);g.stroke();g.textAlign='center';g.textBaseline='middle';g.font=font(560);g.fillText('1',w/2,h*.54)});one.position.set(0,BS/2,TH/2+.01);front.add(one);
const items=[[pizzaBox(3),-4.35,.1,.52,.25],[tube(),-2.75,.7,.92,.2],[can(),-1.65,1.75,.8,-.2],[juice(),1.75,1.7,.85,-.25],[bottle(),2.95,.8,.95,0],[bag(),4.4,.1,1.05,-.25]];
items.forEach(i=>A.add(i[0]));const crisp=saddle();A.add(crisp);
const rings=[stroke(ringPts(.72,.6)),stroke(ringPts(.46,.42)),stroke(ringPts(.95,.7))];A.add(...rings);
const landT=[1.55,1.75,1.95,2.1,2.3,2.5],hopT=[9.2,8.95,8.7,8.45,8.2,7.95];

// ---------- B: pizza ----------
const pb=pizzaBox(3),pz=pizza();B.add(pb,pz);
const shapes=[stroke(Array.from({length:60},(_,i)=>[Math.cos(i/59*6.283)*1.62,0,Math.sin(i/59*6.283)*1.62]),.04),
 stroke([[-1.85,0,1.85],[1.85,0,1.85],[1.85,0,-1.85],[-1.85,0,-1.85],[-1.85,0,1.85]].flatMap((p,i,a)=>i<4?[0,.2,.4,.6,.8].map(k=>lerp(p,a[i+1],k)):[p]),.045)];B.add(...shapes);
const tris=pz.slices.map(s=>{const a=.4,r=1.5;const m=stroke([[0,0,0],[Math.cos(a)*r,0,Math.sin(a)*r],[Math.cos(a)*r,0,-Math.sin(a)*r],[0,0,0]].flatMap((p,i,A)=>i<3?[0,.25,.5,.75].map(k=>lerp(p,A[i+1],k)):[p]),.035);m.position.y=.25;s.add(m);return m});
const s1=sign('STORAGE',3.1),s2=sign('SPEED',3.1);B.add(s1,s2);
const pile=Array.from({length:14},()=>{const m=flatSheet(3);B.add(m);return m});
const roller=new THREE.Group();{const r=mesh(new THREE.CylinderGeometry(.34,.34,4,32),std({color:0xd8371f,roughness:.35}));r.rotation.x=H;r.position.y=.34;const e=mesh(new THREE.CylinderGeometry(.09,.09,4.5,12),M.black);e.rotation.x=H;e.position.y=.34;roller.add(r,e);roller.r=r;
 for(const z of [-2.15,2.15]){const h=mesh(new THREE.BoxGeometry(.09,1.2,.09),M.black,-.42,.8,z);h.rotation.z=.75;roller.add(h)}const b=mesh(new THREE.CylinderGeometry(.06,.06,4.4,10),M.black,-.83,1.23,0);b.rotation.x=H;roller.add(b)}B.add(roller);
const quick=[pizzaBox(3),pizzaBox(3),pizzaBox(3)];B.add(...quick);
// round box bits
const rb=[disc(1.5),ribbon(1.5,.46),disc(1.56),ribbon(1.56,.3)];B.add(...rb);const nums=['1','2','3','4'].map(n=>{const p=printPlane(.75,.75,256,256,(g,w,h)=>{g.fillStyle='#fff';g.beginPath();g.arc(w/2,h/2,w*.46,0,7);g.fill();g.fillStyle='#17130f';g.textAlign='center';g.textBaseline='middle';g.font=font(190);g.fillText(n,w/2,h*.54)});B.add(p);return p});
const rtow=Array.from({length:14},()=>{const m=roundBox();B.add(m);return m});
const tags=[['14 FLAT',3.0],['14 ROUND',3.0]].map(([x,w])=>{const s=sign(x,w);B.add(s);return s});
const corners=[0,1,2,3].map(i=>{const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(.72,0);sh.lineTo(0,.72);sh.closePath();const m=new THREE.Mesh(new THREE.ShapeGeometry(sh),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,side:2}));m.rotation.x=-H;const sx=i%2?1:-1,sz=i<2?1:-1;m.position.set(sx*1.45,.06,sz*1.45);m.scale.set(-sx,sz,1);B.add(m);return m});
const arrows=[0,1,2,3].map(i=>{const g=new THREE.Group();const a=mesh(new THREE.ConeGeometry(.2,.3,20),M.line,0,.16,0);a.rotation.x=Math.PI;const b=mesh(new THREE.CylinderGeometry(.065,.065,.34,12),M.line,0,.45,0);g.add(a,b);B.add(g);return g});
const steam=Array.from({length:7},(_,i)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.16,14,10),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,depthWrite:false}));B.add(m);return m});
const strings=Array.from({length:4},()=>{const m=mesh(new THREE.CylinderGeometry(.022,.022,1,6),std({color:0xffd96a}));B.add(m);return m});
const bag2=bag();B.add(bag2);
const link=(m,a,b)=>{const p=new THREE.Vector3(...a),q=new THREE.Vector3(...b),d=q.clone().sub(p),L=d.length();m.position.copy(p).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize());m.scale.set(1,L,1)};
const bpose=[-.95,.1,.1],bposeR=[.95,.1,.1];

function sceneA(t){
 // packages drop in, then hop into the box
 items.forEach(([o,x,z,s,ry],i)=>{const a=landT[i],h=hopT[i];const d=P(t,a-.45,a,'in');let y=(1-d)*9;const sq=thud(t,a);let sc=s,px=x,pz_=z,r=ry+(1-d)*2;
  if(t>h){const k=clamp((t-h)/.62);px=lerp(x,0,k);pz_=lerp(z,bz,k);y=lerp(0,.6,k)+4*3.1*k*(1-k)+(k>.5?(k-.5)*2.6*(1-k)*2:0);sc=s*(1-.62*k);r=ry+k*5}
  place(o,px,y,pz_,t<a-.45||t>h+.62?0:sc,r);o.scale.set(sc*(1+sq*.5),sc*(1-sq),sc*(1+sq*.5));
  if(i==3||i==4)o.rotation.z=.05*Math.sin(t*5+i)*thud(t,a,1)});
 items[5][0].puff(1+.25*thud(t,5.26,1)-.55*arc(t,5.0,5.5,1));
 // the crisp pops out of the tube
 const cu=P(t,3.75,4.05,'back')*(1-P(t,5.8,6.1,'in'));place(crisp,-2.75,1.5+cu*1.55,.7,cu>.01?1.25:0,t*1.6);crisp.rotation.x=.45;items[1][0].lid.position.y=2.2+cu*.0;items[1][0].lid.position.x=cu*.0;items[1][0].lid.rotation.z=-1.9*cu;items[1][0].lid.position.set(-.55*cu,2.2-.1*cu,0);
 [[4.0,-2.75,3.05,.9],[4.62,2.95,2.08,1.15],[5.2,4.4,1.75,.75]].forEach(([a,x,y,z],i)=>{const m=rings[i];m.position.set(x,y,z+(i==1?.3:.3));m.quaternion.copy(cam.quaternion);m.reveal(P(t,a,a+.3,'out'),P(t,[4.5,5.1,5.8][i],[4.65,5.25,6.0][i],'in'))});
 // box
 box.position.set(0,0,bz);box.rotation.y=K(t,[[10.0,0],[10.75,Math.PI*2,'io']]);const bs=thud(t,1.98,.03)+hopT.reduce((q,h)=>q+thud(t,h+.6,.05),0)+thud(t,9.95,.07);box.scale.set(1+bs*.6,1-bs,1+bs*.6);
 flaps.forEach((f,i)=>{const op=K(t,[[7.2,0],[7.55,1,'back'],[9.75+i*.05,1],[9.95+i*.05,0,'in']]);f.rotation.x=op*2.35-(i%2?.0:.012)});
 const gl=t>9;[wb,wr,wl].forEach(w=>w.glow.visible=gl);fl.visible=t<9.5;
 ghost.visible=t>1.42&&t<10.4;const st=P(t,10.95,11.08,'in');one.visible=t>10.95;one.scale.setScalar(2.2-1.2*st);one.position.z=TH/2+.01+(1-st)*2;
 front.rotation.x=K(t,[[11.35,0],[11.8,H,'bounce']]);
 // barcode man
 const off=P(t,1.42,1.95,'lin');const base={x:0,y:0,z:1.75,yaw:0};let o;
 if(t<1.42)o={x:0,y:.82,z:bz+BS/2+.05+.03,limb:0,eye:P(t,.45,.7,'back'),look:K(t,[[.7,[0,0]],[.95,[-1,.2]],[1.12,[1,.2],'out'],[1.35,[0,-.4]]]),talk:P(t,.5,.8),brow:P(t,.6,.8),pitch:.06*arc(t,1.15,1.42,1)};
 else{const land=1.95;o={...base,z:lerp(.43,1.75,off),y:.82*(1-off)+arc(t,1.42,land,1.0),limb:P(t,1.42,1.7,'back'),pitch:-.35*arc(t,1.42,land,1),sq:clamp(thud(t,land,.4)),
  look:K(t,[[1.9,[0,0]],[2.2,[-1,0]],[2.5,[1,0]],[3.0,[0,.1]],[3.9,[-1,.5]],[4.55,[-1,.5]],[4.7,[1,.3]],[5.2,[1,.2]],[6.1,[0,0]],[7.4,[.6,.6]],[8.2,[1,.5]],[9.2,[-1,.5]],[9.7,[0,.7]],[10.8,[0,.2]]]),
  hl:K(t,[[1.95,bpose],[2.6,[-1.35,1.0,.2],'back'],[3.7,[-1.35,1.0,.2]],[4.0,[-1.5,.9,.1],'back'],[4.55,[-1.5,.9,.1]],[4.75,bpose],[7.1,bpose],[7.4,[-.9,1.7,.2],'back'],[9.6,[-.9,1.6,.2]],[9.9,[-.3,.9,.5]],[10.7,[-.3,.9,.5]],[11.0,bpose]]),
  hr:K(t,[[1.95,bposeR],[2.6,[1.35,1.0,.2],'back'],[4.5,[1.35,1.0,.2]],[4.72,[1.5,.95,.1],'back'],[5.7,[1.5,.75,.1]],[6.1,bposeR],[7.1,bposeR],[7.4,[1.2,1.5,.2],'back'],[7.7,[1.3,.9,.3]],[8,[1.0,1.7,.2]],[8.3,[1.3,.9,.3]],[8.6,[1.0,1.7,.2]],[8.9,[1.3,.9,.3]],[9.2,[1.0,1.7,.2]],[9.6,[.9,1.6,.2]],[9.9,[.3,.9,.5]],[10.7,[.3,.9,.5]],[11.0,bposeR]]),
  brow:K(t,[[3.6,0],[3.9,1],[6,1],[6.4,0],[7.2,0],[7.5,1]]),x:K(t,[[9.85,0],[10.45,-2.45]]),z:K(t,[[1.42,.43],[1.95,1.75,'lin'],[9.85,1.75],[10.45,.5]]),run:t>9.85&&t<10.45?t*24:null,yaw:K(t,[[9.85,0],[9.95,-.8],[10.35,-.8],[10.5,.35]]),s:1};
  if(t>11.75){o.y=arc(t,11.75,12.1,.2)}}
 man.pose(o,t);
 cam.position.set(...K(t,[[0,[.25,1.5,3.5]],[1.35,[0,1.45,3.9]],[2.35,[0,2.2,10.6],'out'],[3.55,[0,2.1,10.0]],[3.95,[-2.4,2.7,6.6],'io'],[4.42,[-2.45,2.7,6.3]],[4.72,[2.9,2.4,5.6],'io'],[5.05,[2.95,2.4,5.5]],[5.35,[4.2,2.0,7.0],'io'],[5.9,[4.2,2.0,6.8]],[6.6,[0,2.5,10.4],'io'],[7.5,[0,2.8,10.6]],[9.8,[0,3.0,9.8]],[10.9,[-.5,1.9,7.4]],[11.4,[-.4,1.7,7.0]],[12.12,[0,1.35,.3],'in']]));
 cam.lookAt(...K(t,[[0,[0,1.42,.3]],[1.35,[0,1.4,.3]],[2.35,[0,1.2,0],'out'],[3.55,[0,1.2,0]],[3.95,[-2.7,2.5,.7]],[4.42,[-2.7,2.55,.7]],[4.72,[2.95,2.0,.8]],[5.05,[2.95,2.0,.8]],[5.35,[4.4,1.5,.1]],[5.9,[4.4,1.5,.1]],[6.6,[0,1.3,0]],[7.5,[0,1.75,0]],[9.8,[0,1.75,-.5]],[10.9,[-.5,1.35,-.5]],[11.4,[-.3,1.35,-.8]],[12.1,[0,1.35,-3]]]));
}

const vis=(o,b)=>{o.visible=b};
function sceneB(t){
 [pb,pz,s1,s2,roller,bag2,...shapes,...tris,...pile,...quick,...rb,...nums,...rtow,...tags,...corners,...arrows,...steam,...strings].forEach(o=>vis(o,false));
 pz.spread(0);pz.slices.forEach(s=>{s.position.y=0;s.rotation.set(0,s.userData.a,0)});pz.scale.setScalar(1);pz.rotation.set(0,0,0);pb.scale.setScalar(1);pb.rotation.set(0,0,0);pb.print(1);
 if(t<21.05){ // round, square, triangle
  vis(pb,t>11.9);const L=12.45,d=P(t,12.0,L,'in');pb.position.set(0,(1-d)*8,0);const q=thud(t,L,.12)+thud(t,17.0,.08);pb.scale.set(1+q*.4,1-q,1+q*.4);
  const o=K(t,[[13.85,1],[14.2,OPEN,'back'],[16.75,OPEN],[17.0,1,'in'],[17.35,1],[17.65,OPEN,'back']]);pb.fold(1,o,1);
  vis(pz,t>14.4);const y=K(t,[[14.45,9],[14.8,2.0,'out'],[15.9,2.0],[16.25,.07,'in'],[17.7,.07],[18.1,1.0,'out'],[19.2,1.0]])+(t>14.8&&t<15.9?Math.sin((t-14.8)*4)*.05:0);pz.position.set(0,y,0);pz.rotation.y=K(t,[[14.4,-9],[15.9,0,'out']]);pz.rotation.x=K(t,[[14.45,.5],[14.8,.35],[15.9,.35],[16.2,0]]);
  pz.spread(K(t,[[17.8,0],[18.35,.62,'back']]));
  shapes[0].position.set(0,y,0);shapes[0].rotation.x=pz.rotation.x;shapes[0].reveal(P(t,14.85,15.25,'io'),P(t,15.7,15.95,'in'));
  shapes[1].position.y=.56;shapes[1].reveal(P(t,16.55,16.95,'io'),P(t,17.35,17.6,'in'));
  tris.forEach((m,i)=>m.reveal(P(t,18.15+i*.03,18.5+i*.03,'io'),P(t,19.25,19.5,'in')));
  man.pose({x:-3.0,z:.9,yaw:.35,y:arc(t,12.45,12.8,.5)+arc(t,18.3,18.6,.25),sq:clamp(thud(t,12.8,.25)),
   look:K(t,[[12.1,[.5,1]],[12.5,[1,-.2]],[13.8,[1,-.2]],[14.5,[.8,1]],[15.9,[.9,.8]],[16.3,[1,-.4]],[18,[1,.1]],[19.4,[1,.1]],[19.6,[0,1]],[20.9,[0,.9]]]),
   brow:K(t,[[12.2,1],[13,0],[14.4,0],[14.8,1],[17,0],[18.2,1],[19.4,1],[19.7,-1]]),q:K(t,[[19.45,0],[19.95,1,'lin'],[20.85,1],[21.05,.6,'lin']]),
   hl:K(t,[[13,bpose],[19.4,bpose],[19.7,[-1.25,.85,.4],'back']]),hr:K(t,[[12.5,bposeR],[13.6,bposeR],[13.9,[1.3,1.1,.3],'back'],[14.3,bposeR],[14.6,[1.3,1.4,.2],'back'],[16.0,[1.3,1.4,.2]],[16.2,[1.2,.5,.3]],[17.3,[1.2,.5,.3]],[17.6,[1.35,1.1,.2],'back'],[19.4,[1.3,.9,.2]],[19.7,[1.25,.85,.4],'back']])},t);
  cam.position.set(...K(t,[[12.05,[-.6,3.6,8.2]],[13.8,[-.6,3.6,8.3]],[14.5,[-.3,6.3,9.4]],[17.4,[-.3,7.4,8.6]],[19.1,[-.3,8.1,8.2]],[19.65,[-2.0,3.0,8.4],'io'],[21,[-2.1,3.0,8.0]]]));
  cam.lookAt(...K(t,[[12.05,[-.8,1.0,0]],[13.8,[-.8,1.0,0]],[14.5,[-.6,1.05,0]],[17.4,[-.5,.7,0]],[19.1,[-.5,.6,0]],[19.65,[-2.1,1.95,.6]],[21,[-2.2,1.95,.6]]]));
 }else if(t<32.7){
  // STORAGE / SPEED signs
  const e=1-P(t,23.65,23.9,'in');vis(s1,t<23.95);vis(s2,t<23.95);
  s1.scale.setScalar(1.15);s2.scale.setScalar(1.15);s1.position.set(-3.0,0,0);s1.rotation.set(-H*(1-P(t,22.02,22.3,'back')*e),.18,0);s2.position.set(3.0,0,0);s2.rotation.set(-H*(1-P(t,22.72,23.0,'back')*e),-.18,0);s1.visible&&=t>22;s2.visible&&=t>22.7;
  // hero sheet
  const f=P(t,24.75,25.3,'lin'),L=25.3;vis(pb,t>24.7&&t<29.02);if(pb.visible){pb.fold(0,0,0,1);pb.rotation.set(Math.PI,0,0);const y=(1-ease.in(f))*7+.04;pb.position.set(0,y,-.2);pb.rotation.z=(1-f)*.5;pb.print(P(t,27.55,28.5,'lin'))}
  const rx=K(t,[[27.25,-6.5],[27.55,-1.5,'lin'],[28.5,1.6,'lin'],[29.0,8,'in']]);vis(roller,t>27.2&&t<29);roller.position.set(rx,.06,-1.0);roller.r.rotation.y=-rx/.34;
  // stack
  pile.forEach((m,i)=>{const a=28.98+i*.055,k=P(t,a-.2,a,'in');vis(m,t>a-.2&&t<30.75);m.position.set((rnd(i)-.5)*.16+(1-k)*(i%2?-9:9),.04+i*.075,-1.2+(rnd(i+9)-.5)*.14);m.rotation.y=(rnd(i+4)-.5)*.06;const out=P(t,30.4,30.7,'in');m.position.y-=out*1.6});
  const top=29<t&&t<30.45?.08*clamp((t-28.98)/.055,0,14):.0;
  // speed folding
  quick.forEach((q,i)=>{const a=30.42+i*.36,k=a+.02;vis(q,t>a-.12);q.print(1);q.position.set([-3.6,3.6,0][i],arc(t,a-.1,a+.42,.9),[-1.0,-1.0,.0][i]-0);
    const fl_=P(t,a-.1,a+.12,'io');q.rotation.set(Math.PI*(1-fl_),0,0);const w=P(t,a+.05,a+.2,'out');q.fold(w,P(t,a+.18,a+.36,'in'),w,1-w);const z=thud(t,a+.42,.14);q.scale.set(.92*(1+z*.4),.92*(1-z),.92*(1+z*.4))});
  const hop=29.0;let o;
  if(t<23.9)o={x:0,z:.9,q:1-P(t,21.05,21.35,'lin'),look:K(t,[[21.5,[0,0]],[21.9,[0,0]],[22.1,[-1,0],'out'],[22.6,[-1,0]],[22.8,[1,0],'out'],[23.5,[0,0]]]),hl:K(t,[[21.4,[-1.2,.85,.4]],[21.8,bpose],[22.0,bpose],[22.2,[-1.3,1.1,.2],'back']]),hr:K(t,[[21.4,[1.2,.85,.4]],[21.8,bposeR],[22.7,bposeR],[22.9,[1.3,1.1,.2],'back']]),brow:P(t,21.9,22.1)};
  else if(t<27.1)o={x:K(t,[[23.9,0],[24.65,-4.1],[26.4,-4.1],[27.1,-6.6,'in']]),z:.6,run:(t<24.65||t>26.45)?t*25:null,yaw:K(t,[[23.9,-.9],[24.6,-.9],[24.8,.5],[26.4,.5],[26.5,-1]]),look:K(t,[[24.6,[.6,1]],[25.3,[.9,-.5],'in']]),y:arc(t,25.3,25.7,.45),brow:K(t,[[24.7,1],[26,0]]),hr:K(t,[[25.5,bposeR],[25.8,[1.35,.7,.3],'back'],[26.3,[1.35,.7,.3]],[26.4,bposeR]])};
  else if(t<28.55)o={x:rx-1.4,y:.05,z:-.4,yaw:.95,run:t*26,lean:.2,hr:[.75,1.2,.35],hl:[-.35,1.2,.95],look:[.7,0],brow:-.4};
  else{const k=P(t,28.6,28.98,'lin'),ts=30.38;o={x:lerp(.3,0,k),z:lerp(-.4,-1.0,k),y:(t<ts?Math.max(top,0):0)+arc(t,28.6,29.0,1.5),yaw:lerp(1,0,k),sq:clamp(.05*Math.sin(t*70)*(t>29&&t<29.8?1:0)+thud(t,29.02,.3)),hl:K(t,[[29,[-1.2,1.3,.2]],[30.1,[-1.25,.9,.2]]]),hr:K(t,[[29,[1.2,1.3,.2]],[30.1,[1.25,.9,.2]]]),look:K(t,[[29,[0,-1]],[29.8,[0,0]],[30.5,[-1,0],'out'],[30.8,[1,0],'out'],[31.3,[0,-.6]]]),brow:1};
   if(t>ts){const j=P(t,30.38,30.72,'lin');o.y=1.1*(1-j)+arc(t,30.38,30.72,.6);o.z=-1.0;if(t>31.05){const u=P(t,31.05,31.45,'lin');o.y=u*.47+arc(t,31.05,31.45,1.4);o.z=lerp(-1.0,.0,u)}o.sq=clamp(thud(t,30.72,.25)+thud(t,31.45,.3)+thud(t,31.98,.18));o.hat=P(t,31.6,31.98,'in');o.look=t>31.5?[0,1-P(t,31.95,32.1)]:o.look;o.hl=K(t,[[31.4,[-1.25,.9,.2]],[32,[-.95,.5,.3]]]);o.hr=K(t,[[31.4,[1.25,.9,.2]],[32,[-0.0+.95,.5,.3]],[32.3,[1.0,1.5,.2],'back']])}}
  man.pose(o,t);
  cam.position.set(...K(t,[[21.05,[0,2.6,10.6]],[23.7,[0,2.6,10.4]],[24.6,[-.8,6.6,10.0]],[26.8,[-.6,7.3,10.2]],[28.6,[.3,7.2,10.0]],[29.2,[0,4.4,11.0]],[30.3,[0,4.0,10.6]],[30.8,[0,5.0,12.4]],[32.7,[0,4.6,11.2]]]));
  cam.lookAt(...K(t,[[21.05,[0,1.35,0]],[23.7,[0,1.25,0]],[24.6,[-.8,.6,0]],[28.6,[0,.4,-.2]],[29.2,[0,1.3,-.8]],[30.3,[0,1.4,-.8]],[30.8,[0,1.1,-.4]],[32.7,[0,1.3,0]]]));
 }else if(t<37.35){
  // round box: four pieces, wobbles, collapses
  const tw=t>35.45;
  if(!tw){const c=P(t,33.95,34.2,'back');const col=P(t,34.85,35.2,'in');const wob=Math.sin(t*26)*.05*P(t,34.5,34.85);
   const inA=[32.75,32.85,32.95,33.05].map(a=>P(t,a,a+.35,'back'));
   const pos=[[-3.0,.03,.2],[-.9,.0,-.5],[3.0,.03,.2],[1.0,.0,1.6]];
   // starts assembled, explodes into its 4 parts on "multiple pieces"
   const y0=[.03,.05,.52,.24];
   rb.forEach((m,i)=>{vis(m,true);const a=[0,y0[i],0],b=[[-3.7,1.6,-.2],[0,2.75,-1],[3.7,1.6,-.2],[0,1.75,-1]][i];const dr=(1-P(t,32.72,33.1+i*.03,'in'))*7;const p=lerp(a,b,c);p[1]+=dr;p[0]+=wob*i;const fall=ease.bounce(P(t,34.9+i*.05,35.35,'lin'));p[1]=lerp(p[1],i%2?.02:.04,t>34.9?fall:0);m.position.set(...p);
    if(i==0)m.rotation.set(c*1.15*(1-fall),0,0);if(i==2)m.rotation.set(c*1.15*(1-fall),0,0);if(i%2){m.curl(1-c*.5);m.rotation.set(i==1?-c*.1:0,0,wob+(t>34.9?fall*.12:0))}
    const n=nums[i];const a0=34.05+i*.12;const k=P(t,a0,a0+.2,'back')*(1-P(t,34.85,34.95));vis(n,k>.01);n.scale.setScalar(Math.max(.01,k));n.position.set(b[0],b[1]+(i==1?.23:i==3?.15:.1),b[2]+(i%2?1.0:.75));n.quaternion.copy(cam.quaternion)});
  }else{pile.forEach((m,i)=>{const a=35.55+i*.03,k=P(t,a,a+.2,'in');vis(m,t>a);m.position.set(-3.3+(rnd(i)-.5)*.1,.04+i*.055+(1-k)*4,-1.2);m.scale.set(.75,.9,.6);m.rotation.y=0});
   rtow.forEach((m,i)=>{const a=35.75+i*.075,k=P(t,a,a+.2,'in');vis(m,t>a);const sw=Math.sin(t*3)*.0016*i*i;m.position.set(2.9+(rnd(i+2)-.5)*.14+sw,i*.49+(1-k)*4,-1.2)});
   tags[0].visible=tags[1].visible=t>36.1;tags[0].position.set(-3.3,0,1.3);tags[1].position.set(2.9,0,1.3);tags.forEach((s,i)=>{s.scale.setScalar(.8);s.rotation.x=-H*(1-P(t,36.1+i*.12,36.35+i*.12,'back'))})}
  if(t<37.35)pile.forEach(m=>{if(!tw)m.scale.set(1,1,1)});
  man.pose({x:tw?0:K(t,[[33.7,-2.9],[34.0,0]]),z:tw?.2:K(t,[[33.7,.9],[34,2.0]]),y:arc(t,35.0,35.35,.5),s:tw?1:.8,look:tw?K(t,[[35.6,[-1,-.2]],[35.95,[-1,-.2]],[36.1,[1,0],'out'],[36.8,[1,1]],[37.3,[1,1]]]):K(t,[[33.3,[0,-.5]],[33.95,[0,.2]],[34.1,[-1,.3],'out'],[34.5,[1,.3]],[34.8,[0,1]]]),brow:K(t,[[33.9,0],[34.1,1],[35.2,1],[35.5,-1],[36.1,1]]),
   hl:tw?K(t,[[35.5,bpose],[35.8,[-1.3,.8,.2],'back'],[36.2,bpose],[36.8,[-.75,.9,.5]]]):K(t,[[33.9,bpose],[34.1,[-1.2,1.3,.2],'back'],[34.9,[-1.2,1.3,.2]],[35.1,[-.5,1.3,.3]]]),
   hr:tw?K(t,[[36,bposeR],[36.3,[1.3,1.2,.2],'back']]):K(t,[[33.9,bposeR],[34.1,[1.2,1.3,.2],'back'],[34.9,[1.2,1.3,.2]],[35.1,[.5,1.3,.3]]]),sq:clamp(thud(t,35.35,.2))},t);
  if(!tw){cam.position.set(...K(t,[[32.7,[0,4.4,9.6]],[33.8,[0,4.0,9.2]],[34.3,[0,3.6,11.2]],[35.45,[0,3.4,11]]]));cam.lookAt(...K(t,[[32.7,[0,.8,.6]],[33.8,[0,.8,.6]],[34.3,[0,1.35,0]]]))}
  else{cam.position.set(...K(t,[[35.45,[0,2.4,11.5]],[36.0,[0,2.6,12]],[37.0,[0,3.9,17.2]]]));cam.lookAt(...K(t,[[35.45,[0,1.3,0]],[36.0,[0,1.5,0]],[37.0,[0,3.2,0]]]))}
 }else{
  // the corners
  vis(pb,true);vis(pz,true);pb.position.set(0,0,0);const cl=P(t,44.9,45.2,'in');pb.fold(1,lerp(OPEN,1,cl),1);pz.position.set(0,.07,0);const zz=thud(t,45.2,.1)+thud(t,37.55,.06);pb.scale.set(1+zz*.4,1-zz,1+zz*.4);
  arrows.forEach((m,i)=>{const a=38.35+i*.1,k=P(t,a,a+.25,'back')*(1-P(t,41,41.3));vis(m,k>.01);m.scale.setScalar(Math.max(k,.01));m.position.set((i%2?1:-1)*1.27,.5+Math.abs(Math.sin((t-a)*5))*.22,(i<2?1:-1)*1.27)});
  corners.forEach((m,i)=>{const a=38.3+i*.1;const k=P(t,a,a+.25,'back')*(1-P(t,41.2,41.6));vis(m,k>.01);m.material.opacity=.95*clamp(k)*(.72+.28*Math.sin((t-a)*9));const s=clamp(k,.01,1.2);m.scale.set((i%2?-1:1)*s,(i<2?1:-1)*s,1)});
  // slice toward front-left corner: angle 225deg => dir(-,+z)
  const s=pz.slices.find(q=>Math.abs((q.userData.a%(4*H))-5*H/2)<.01);const g=P(t,41.95,42.9,'io'),eat=P(t,43.75,44.2,'io');
  const d=[-.707,0,.707];const up=lerp(0,1.55,g);const out=lerp(0,.95,g);const sc_=t<44.25?1:t<44.45?.76:t<44.65?.52:.3;const sa=s.userData.a+eat*H*1.5,tl_=.22*g*(1-eat);
  const h0=[d[0]*(out+1.36),.07+up+.32*g,d[2]*(out+1.36)],h1=[-2.6+1.36*sc_,1.33,1.98];const tip=lerp(h0,h1,eat);tip[1]+=arc(t,43.75,44.2,.25);
  s.rotation.set(0,sa,0);s.rotateZ(tl_);s.scale.setScalar(sc_);const rr_=1.36*sc_*Math.cos(tl_);s.position.set(tip[0]-Math.cos(sa)*rr_,tip[1]-.07-1.36*sc_*Math.sin(tl_),tip[2]+Math.sin(sa)*rr_);vis(s,t<44.85);
  strings.forEach((m,i)=>{const on=t>42.05&&t<43.15+i*.12;vis(m,on);if(on){const e=(i-1.5)*.17;const side=[.707*e,0,.707*e];const r=.55+.2*(i%2);const sag=1-P(t,42.8,43.1+i*.12,'in');link(m,[d[0]*r+side[0],.19,d[2]*r+side[2]],[d[0]*(out+r)+side[0]*.8,.15+up*lerp(.6,1,sag)+.05,d[2]*(out+r)+side[2]*.8]);m.scale.x=m.scale.z=1.2-.8*g}});
  steam.forEach((m,i)=>{const p=((t*.42+i/7)%1);vis(m,t<44.9);m.position.set((rnd(i)-.5)*1.9+Math.sin(t*2+i*2)*.12,.3+p*2.3,(rnd(i+5)-.5)*1.5-.2);m.scale.set(.6+p*1.3,.9+p*2.2,.6+p);m.material.opacity=.17*Math.sin(p*Math.PI)});
  // teaser: chip bag lands
  const bt=45.75;const bk=P(t,45.3,bt,'in');vis(bag2,false);bag2.position.set(3.1,(1-bk)*7+arc(t,bt,bt+.35,.45),.6);bag2.rotation.set(0,-.3,0);const bz_=thud(t,bt,.25)+thud(t,bt+.35,.12);bag2.scale.set(1.25*(1+bz_*.4),1.25*(1-bz_),1.25);bag2.puff(1+.5*bz_);
  const mx=-3.05,mz=1.75,my=0,sc=1.05,yaw=.45;// hand follows the crust
  const loc=p=>{const v=new THREE.Vector3(p[0]-mx,p[1]-my,p[2]-mz).applyAxisAngle(new THREE.Vector3(0,1,0),-yaw).multiplyScalar(1/sc);return[v.x,v.y+.0,v.z+.08]};
  const hand=t<41.3?K(t,[[37.6,bposeR],[38.2,bposeR],[38.5,[1.35,.95,.25],'back'],[40.8,[1.3,.8,.25]],[41.3,[1.1,1.0,.4]]]):t<41.95?lerp([1.1,1.0,.4],loc([-1.25,.5,1.25]),P(t,41.3,41.85)):t<44.75?loc(tip):K(t,[[44.75,loc(tip)],[45.0,[.9,1.45,.4],'back'],[45.7,[.9,1.45,.4]],[45.95,bposeR]]);
  man.pose({x:mx,y:my+arc(t,44.8,45.15,.35),z:mz,s:sc,yaw,hr:hand,hl:K(t,[[43.2,bpose],[45.8,bpose],[46,[-1.2,1.1,.2],'back']]),look:K(t,[[37.6,[1,-.3]],[41,[1,-.4]],[42.9,[1,.4]],[43.4,[1,.3]],[44.7,[.6,0]],[45,[0,0]],[45.35,[.9,1]],[45.75,[1,0],'in']]),brow:K(t,[[38.2,0],[38.5,1],[41,0],[42.4,1],[44.3,1],[44.9,.3],[45.5,1]]),lean:.0,smile:t>44.8?1:0,sq:clamp(thud(t,45.15,.2))},t);
  if(t<37.65)0;
  cam.position.set(...K(t,[[37.35,[-.5,5.8,8.2]],[38.4,[-.5,6.9,6.4]],[40.6,[-.4,7.0,6.0]],[41.6,[-1.0,4.6,7.6]],[44.6,[-1.2,3.7,7.8]],[45.5,[-.05,3.0,10.9]],[47,[-.05,2.9,10.4]]]));
  cam.lookAt(...K(t,[[37.35,[-.7,.3,.2]],[38.4,[-.6,.2,.1]],[40.6,[-.5,.2,.1]],[41.6,[-1.0,.8,.4]],[44.6,[-1.1,1.1,.4]],[45.5,[-.05,1.15,.2]]]));
 }}
const wash=document.getElementById('wash');
// opening + pizza were animated to the first narration; this maps the final voiceover onto that clock
const WARP=[[0,0],[.25,.47],[3.68,4.08],[4.44,4.7],[4.96,5.26],[6.42,6.78],[6.98,7.18],[10.4,10.75],[11.0,12.1],[11.3,12.45],[12.48,13.76],[13.08,14.26],[13.66,14.76],[14.56,16.08],[15.22,16.56],[16.0,17.26],[16.78,18.3],[17.3,19.2],[17.8,19.6],[18.4,21.05],[18.54,21.19],[19.68,22.14],[20.4,22.8],[21.52,23.83],[22.84,25.3],[24.0,26.9],[25.0,28.0],[25.62,28.9],[26.26,29.62],[27.06,30.44],[28.28,31.76],[29.0,32.7],[29.62,33.16],[30.26,34.0],[31.12,35.3],[32.08,36.2],[32.72,36.9],[33.2,37.35],[34.32,38.4],[36.98,41.82],[37.34,42.22],[38.48,43.9],[39.25,44.95]];
const old=t=>K(t,WARP.map(([a,b])=>[a,b,'lin']));window.__warp=WARP;
// cardboard flaps that slam shut over the lens between secrets
S.add(cam);const FL=new THREE.Group();cam.add(FL);FL.position.z=-3;const flap=s=>{const q=new THREE.Group();q.position.x=s*1.62;const m=panel(1.63,2.1);m.rotation.x=H;m.position.x=-s*.815;m.castShadow=m.receiveShadow=false;q.add(m);const sh=new THREE.Mesh(new THREE.PlaneGeometry(.05,2.1),new THREE.MeshBasicMaterial({color:0x3a200c,transparent:true,opacity:.55}));sh.position.set(-s*1.625,0,.03);q.add(sh);FL.add(q);return q};const fL=flap(-1),fR=flap(1);
const stamps=['2','3','4','5','6','?'].map(n=>{const p=printPlane(.95,.95,768,768,(g,w,h)=>{g.strokeStyle=g.fillStyle='#d8371f';g.lineWidth=30;g.beginPath();g.arc(w/2,h/2,w*.44,0,7);g.stroke();g.textAlign='center';g.textBaseline='middle';g.font=font(560);g.fillText(n,w/2,h*.54)});p.position.z=.05;p.renderOrder=5;FL.add(p);return p});
const CUT=[39.25,68.5,94.45,118.55,142.65,169.55];
const SC=[chips(),soda(),juiceS(),capS(),crisps(),finale(DUR)];SC.forEach(x=>S.add(x.g));
// subscribe button: small, lower middle, three times
const SUB=[48.9,102.55,173.0];const sb=document.getElementById('sub'),bt=document.getElementById('btn'),lb=document.getElementById('lbl'),cu=document.getElementById('cur'),bell=document.getElementById('bell');
function subscribe(t){const a=SUB.find(a=>t>=a&&t<a+2.8);if(a===undefined){sb.style.opacity=0;return}const d=t-a,k=P(d,0,.32,'back'),o=P(d,2.45,2.75,'in');const clicked=d>1.15;sb.style.opacity=1;sb.style.transform=`translate(-50%,${(1-k)*170+o*170}px)`;
 const pr=arc(d,1.05,1.3,.1);bt.style.transform=`scale(${1-pr})`;bt.style.background=clicked?'#3a3a3a':'#ff0033';lb.textContent=clicked?'SUBSCRIBED':'SUBSCRIBE';bell.style.opacity=clicked?1:0;bell.style.width=clicked?'30px':'0px';bell.style.transform=`rotate(${clicked?Math.sin((d-1.2)*26)*24*Math.exp(-(d-1.2)*2.6):0}deg)`;
 const c=P(d,.45,1.0,'io');cu.style.opacity=d>.4&&d<1.7?1:0;cu.style.transform=`translate(${(1-c)*130+P(d,1.35,1.7)*60}px,${(1-c)*70+P(d,1.35,1.7)*60}px) scale(${1-pr*1.5})`}
function draw(t){t=clamp(t,0,DUR-.001);setReal(t);const n=CUT.filter(c=>t>=c).length;const a=n==0&&t<11.0;A.visible=a;B.visible=n==0&&!a;kid.visible=false;
 SC.forEach((x,i)=>x.g.visible=n==i+1);if(n==0){const o=old(t);if(a)sceneA(o);else sceneB(o)}else SC[n-1].draw(t,man,kid,cam);
 cam.position.x+=Math.sin(t*.9)*.03;cam.position.y+=Math.sin(t*1.3+1)*.02;cam.updateMatrixWorld();
 if(a)rings.forEach(m=>m.quaternion.copy(cam.quaternion));
 FL.visible=false;CUT.forEach((c,i)=>{if(t>c-.36&&t<c+.46){FL.visible=true;const k=t<c?P(t,c-.36,c-.08,'in'):1-P(t,c+.1,c+.46,'io');fL.rotation.y=(1-k)*-1.75;fR.rotation.y=(1-k)*1.75;stamps.forEach((p,j)=>{p.visible=j==i&&t>c-.08&&t<c+.12;p.scale.setScalar(1+.5*(1-P(t,c-.08,c-.01,'out')))})}});
 wash.style.opacity=t<11?P(t,10.9,11.0,'lin'):1-P(t,11.0,11.18,'lin');subscribe(t);
 R.render(S,cam)}
let last=0;const tl=gsap.timeline({paused:true});const st={t:0};
tl.to(st,{t:DUR,duration:DUR,ease:'none',onUpdate:()=>draw(last=st.t)},0);
window.__timelines=window.__timelines||{};window.__timelines.main=tl;window.__draw=draw;draw(0);
Promise.all([new FontFace('BSS',`url(${f1})`,{weight:'900'}).load(),new FontFace('JBM',`url(${f2})`,{weight:'700'}).load()]).then(fs=>{fs.forEach(f=>document.fonts.add(f));redrawAll();draw(last);window.__ok=1});
