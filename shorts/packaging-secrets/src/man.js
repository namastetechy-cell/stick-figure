// Barcode Man: a peeled-off barcode sticker. The two long guard bars are his legs, his bars bounce with the voice.
import {THREE,M,mesh,std,canvasTex,font,clamp,rnd,lerp} from './lib.js';
import amp from '../voice/amp.json';
const V=THREE.Vector3;const WID=[.05,.03,.09,.03,.06,.03,.12,.04,.03,.08,.03,.06,.1,.03,.05];
let real=0;export const setReal=t=>{real=t};
export const voice=()=>{const x=real*30,i=Math.floor(x),f=x-i;return (amp[i]||0)*(1-f)+(amp[i+1]||0)*f};
function rr(w,h,r,d){const s=new THREE.Shape(),x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return new THREE.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:8})}
// question mark layout for the 15 bars: [x,y,angle,len]
const Q=(()=>{const o=[];for(let i=0;i<10;i++){const a=2.75-i/9*4.1;o.push([Math.cos(a)*.42,.95+Math.sin(a)*.42,a+Math.PI/2,.27])}
 o.push([.1,.44,-.75+Math.PI/2+1.0,.24],[0,.3,Math.PI/2,.24],[0,.18,Math.PI/2,.22],[-.03,-.12,Math.PI/2,.12],[.03,-.12,Math.PI/2,.12]);return o})();
export function makeMan(){const g=new THREE.Group(),body=new THREE.Group(),b=new THREE.Group();g.add(body);body.add(b);
 b.add(mesh(rr(1.36,1.3,.08,.04),M.white,0,.6,-.04));
 const dt=canvasTex(512,96,(c,w,h)=>{c.fillStyle='#17130f';c.font=font(84,'JBM');c.textAlign='center';c.textBaseline='middle';c.fillText('6 012345 6',w/2,h/2+4)});
 const dg=new THREE.Mesh(new THREE.PlaneGeometry(1.0,.18),new THREE.MeshBasicMaterial({map:dt,transparent:true}));dg.position.set(0,.09,.006);b.add(dg);
 let x=-.58;const gap=(1.16-WID.reduce((a,c)=>a+c,0))/(WID.length-1);
 const bars=WID.map((w,i)=>{const m=mesh(new THREE.BoxGeometry(1,1,.035),M.black);m.userData={x:x+w/2,w,i};x+=w+gap;b.add(m);return m});
 const face=new THREE.Group();b.add(face);
 const flat=(r,mat,sx=1)=>{const m=mesh(new THREE.CylinderGeometry(r,r,.03,36),mat);m.rotation.x=Math.PI/2;m.scale.x=sx;m.castShadow=false;return m};
 const eyes=[-1,1].map(s=>{const e=new THREE.Group();e.position.set(.24*s,.84,.05);e.add(flat(.235,M.black),(()=>{const m=flat(.2,M.line);m.position.z=.012;return m})());
  const p=new THREE.Group();const pu=flat(.095,M.black);pu.position.z=.024;const hi=flat(.03,M.line);hi.position.set(.03,.035,.034);p.add(pu,hi);e.add(p);e.p=p;
  const br=mesh(new THREE.BoxGeometry(.32,.07,.05),M.black,0,.3,.03);e.add(br);e.br=br;face.add(e);return e});
 const lip=flat(.17,M.line);lip.position.set(0,.41,.045);const lo=flat(.195,M.black);lo.position.set(0,.41,.036);
 const mo=flat(.13,M.black);mo.position.set(0,.41,.056);const tg=flat(.07,M.red);face.add(lo,lip,mo);
 const cap=new THREE.CapsuleGeometry(.05,1,4,10);const limbs=[0,1,2,3].map(()=>{const a=mesh(cap,M.black),c=mesh(cap,M.black),j=mesh(new THREE.SphereGeometry(.052,10,8),M.black);g.add(a,c,j);return{a,c,j}});
 const hands=[0,1].map(()=>{const h=mesh(new THREE.SphereGeometry(.105,16,12),M.white);const r=mesh(new THREE.SphereGeometry(.12,16,12),M.black);r.scale.z=.6;g.add(h);return h});
 const feet=[0,1].map(()=>{const f=mesh(new THREE.SphereGeometry(.13,16,10),M.black);f.scale.set(1,.6,1.5);g.add(f);return f});
 const spl=new THREE.Group();[[-.3,.75,.3],[.1,.95,.2],[.35,.6,.26],[-.05,.5,.2],[-.45,.4,.13],[.5,1.0,.12]].forEach(([x,y,r])=>{const m=flat(r,std({color:0xff9d1e,roughness:.3}));m.position.set(x,y,.075);spl.add(m)});b.add(spl);g.top=o=>((o.y||0)+(.74+1.2)*(o.s||1));
 const hat=new THREE.Group();hat.add(mesh(new THREE.CylinderGeometry(.42,.38,.3,28),M.white,0,.15,0),...[[-.25,.42,0],[.25,.42,0],[0,.5,.1],[0,.45,-.18]].map(p=>mesh(new THREE.SphereGeometry(.28,18,14),M.white,...p)));b.add(hat);
 const seg=(m,p,q)=>{const d=new V().subVectors(q,p),L=d.length();m.position.copy(p).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new V(0,1,0),d.normalize());m.scale.set(1,L/1.1,1)};
 const limb=(L,p,q,len,bend)=>{const d=new V().subVectors(q,p);let D=d.length();if(D>len*.995){d.multiplyScalar(len*.995/D);q=p.clone().add(d);D=len*.995}
  const h=Math.sqrt(Math.max(0,len*len/4-D*D/4)),n=d.clone().normalize();const bv=bend.clone().addScaledVector(n,-bend.dot(n)).normalize();const k=p.clone().addScaledVector(d,.5).addScaledVector(bv,h);seg(L.a,p,k);seg(L.c,k,q);L.j.position.copy(k);return q};
 g.pose=(o,t)=>{const s={x:0,y:0,z:0,yaw:0,roll:0,pitch:0,sq:0,s:1,hl:[-.95,.1,.1],hr:[.95,.1,.1],fl:null,fr:null,look:[0,0],brow:0,eye:1,limb:1,q:0,hat:0,talk:1,run:null,smile:0,lean:0,...o};
  t=real;const v=voice()*s.talk,hip=.74*s.limb;g.position.set(s.x,s.y,s.z);g.rotation.set(s.pitch,s.yaw,s.roll);g.scale.setScalar(s.s);
  const bob=v*.03+Math.sin(t*2.4)*.012*s.limb;let runy=0;
  let fl=s.fl||[-.4,0,0],fr=s.fr||[.4,0,0];
  if(s.run!==null){const a=s.run;fl=[-.3,Math.max(0,Math.sin(a))*.32,Math.cos(a)*.42];fr=[.3,Math.max(0,-Math.sin(a))*.32,-Math.cos(a)*.42];runy=Math.abs(Math.sin(a))*.08}
  body.position.set(0,hip*(1-s.sq*.9)+bob+runy,0);body.rotation.set(s.lean,0,Math.sin(t*1.7)*.015*s.limb);
  b.scale.set(1+s.sq*.45,1-s.sq*.6,1);
  bars.forEach((m,i)=>{const u=m.userData,edge=i==0||i==14,eq=v*(.05+.16*rnd(i*3.3+Math.floor(t*14)))*(edge?.3:1);const top=1.19+eq,bot=edge?-.02:.2;let px=u.x,py=(top+bot)/2,an=0,w=u.w,h=top-bot,z=.02;
   if(s.q>0){const k=clamp(s.q*1.5-i/14*.5);const e=k*k*(3-2*k),q=Q[i];const Qs=1.0;px=lerp(px,q[0]*Qs,e);py=lerp(py,1.62+q[1]*Qs,e)+Math.sin(e*Math.PI)*.2;an=(q[2]-Math.PI/2)*e+Math.sin(e*Math.PI)*2*(i%2?1:-1);w=lerp(w,.15,e);h=lerp(h,q[3]*Qs+.02,e);z=.02+Math.sin(e*Math.PI)*.4}
   m.position.set(px,py,z);m.rotation.z=an;m.scale.set(w,h,1)});
  const bl=(()=>{const c=(t*.31+.13)%1;return c>.965?Math.abs((c-.9825)/.0175):1})();
  eyes.forEach((e,i)=>{e.scale.set(Math.max(.001,s.eye),Math.max(.001,s.eye*(.08+.92*bl)),1);e.p.position.set(s.look[0]*.09,s.look[1]*.09,0);e.br.position.y=.29+s.brow*.06;e.br.rotation.z=(i?1:-1)*(-.12+s.brow*.25)*-1});
  const mv=clamp(v*1.1);mo.scale.set(1-.25*mv+s.smile*.1,1,.16+.75*mv);lip.scale.set(1.05,1,.55+.45*mv);lo.scale.copy(lip.scale);lo.scale.z+=.05;[mo,lip,lo].forEach(m=>m.visible=s.eye>.3);
  spl.visible=s.stain>0;spl.scale.set(1,1,1);spl.children.forEach((m,i)=>{const k=clamp((s.stain||0)*1.5-i*.08,.01,1);m.scale.set(k,1,k*(1+.25*(1-k)))});hat.visible=s.hat>0;hat.position.set(0,1.2+(1-s.hat)*3,0);hat.rotation.z=(1-s.hat)*1.5-.08;
  const vis=s.limb>.05;limbs.forEach(L=>L.a.visible=L.c.visible=L.j.visible=vis);[...hands,...feet].forEach(m=>m.visible=vis);
  if(vis){const B=y=>body.position.y+y*(1-s.sq*.6);const sh=[-.66*(1+s.sq*.45),.66*(1+s.sq*.45)];
   [s.hl,s.hr].forEach((h,i)=>{const p=new V(sh[i],B(.55),0);const q=limb(limbs[i],p,new V(...h).lerp(p,1-s.limb),1.25,new V(i?.6:-.6,-.7,-.3));hands[i].position.copy(q)});
   [fl,fr].forEach((f,i)=>{const p=new V(i?.5:-.5,B(0),0);const q=limb(limbs[2+i],p,new V(f[0],f[1]+.1,f[2]).lerp(p,1-s.limb),.86,new V(i?.35:-.35,0,1));feet[i].position.set(q.x,q.y-.03,q.z+.06)})}
 };return g}
