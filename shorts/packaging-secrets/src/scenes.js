import {THREE,K,P,arc,rnd,thud,lerp,clamp,ease,mesh,M,std,stroke,ringPts,printPlane,font,panel,TH} from './lib.js';
import {pizzaBox,can,tube,saddle,juice,bottle,bag,sign,stage} from './props.js';
import {text,arrow,chip,gasBall,crate,truck,cutCan,heroCap,potato,halfTube,crossBox,calendar,shelf,burst} from './props2.js';
const H=Math.PI/2,L0=[-.95,.1,.1],R0=[.95,.1,.1],G=()=>new THREE.Group();
const show=(o,k=1)=>{o.visible=k>.012;if(o.visible)o.scale.setScalar(k)};
const pop=(t,a,b=1e9)=>P(t,a,a+.28,'back')*(1-P(t,b,b+.18,'in'));
const C=(cam,t,p,l)=>{cam.position.set(...K(t,p));cam.lookAt(...K(t,l))};
const loc=(o,p)=>{const v=new THREE.Vector3(p[0]-o.x,p[1]-(o.y||0),p[2]-o.z).applyAxisAngle(new THREE.Vector3(0,1,0),-(o.yaw||0)).multiplyScalar(1/(o.s||1));return[v.x,v.y,v.z]};
const lineBox=(x0,y0,x1,y1,r=.035)=>{const c=[[x0,y0,0],[x1,y0,0],[x1,y1,0],[x0,y1,0],[x0,y0,0]];return stroke(c.flatMap((p,i)=>i<4?[0,.25,.5,.75].map(k=>lerp(p,c[i+1],k)):[p]),r)};
const drop=(t,a,h=8,d=.45)=>(1-P(t,a-d,a,'in'))*h;
const sq=(o,k,s=1)=>o.scale.set(s*(1+k*.45),s*(1-k),s*(1+k*.45));

// ================= 2. CHIP BAG  39.25 - 68.5
export function chips(){const g=G();g.add(stage(0x2f55ad,'SECRET 2 OF 6   /   CHIP BAG   /   HANDLE WITH CARE'));
 const b=bag(),bg=G();bg.add(b);g.add(bg);const inside=Array.from({length:30},(_,i)=>{const m=chip(i+1,.24,.2);const row=Math.floor(i/6);m.position.set((i%6-2.5)*.17+(rnd(i)-.5)*.06,.3+row*.155+rnd(i+3)*.05,(rnd(i+7)-.5)*.16);m.rotation.set(rnd(i)*2.6,rnd(i+1)*6,rnd(i+2)*2.6);bg.add(m);return m});
 const half=lineBox(-.66,1.08,.66,1.98,.02);half.position.z=.5;bg.add(half);const hl=text('EMPTY?',1.05,.3);hl.position.set(0,1.52,.5);bg.add(hl);const n2t=text('NITROGEN',1.15,.26);n2t.position.set(0,1.08,.56);bg.add(n2t);
 const flyc=[0,1,2].map(i=>{const m=chip(40+i,.3);g.add(m);return m});
 const rip=sign('RIP-OFF?',3.1);g.add(rip);const xs=[stroke([[-1.5,.05,0],[0,.6,0],[1.5,1.15,0]],.06),stroke([[-1.5,1.15,0],[0,.6,0],[1.5,.05,0]],.06)];xs.forEach(x=>{x.position.z=.09;rip.add(x)});
 const n2=Array.from({length:11},(_,i)=>{const m=gasBall('N','#bfe9ff','#17448f',.17);bg.add(m);return m});
 const hero=chip(3,1.05,.16);g.add(hero);const o0=hero.geometry.attributes.position.array.slice();const cFresh=new THREE.Color(0xf2bd4a),cStale=new THREE.Color(0x8d8a5a);
 const o2=Array.from({length:9},()=>{const m=gasBall('O','#ff7a5c','#5a1206',.24);g.add(m);return m});const nn=Array.from({length:9},()=>{const m=gasBall('N','#bfe9ff','#17448f',.24);g.add(m);return m});
 const cal=calendar();g.add(cal);
 const tr=truck();g.add(tr);const bag3=bag();g.add(bag3);const cr=crate('HEAVY',1.35);g.add(cr);const dash=Array.from({length:9},()=>{const m=new THREE.Mesh(new THREE.BoxGeometry(1.1,.012,.12),new THREE.MeshBasicMaterial({color:0xffffff}));g.add(m);return m});const sh=shelf();g.add(sh);const mates=[-1.75,1.75].map(()=>{const q=bag();g.add(q);return q});
 const last=chip(9,.42);g.add(last);const crumbs=burst(22,new THREE.TetrahedronGeometry(.09),std({color:0xf2bd4a}),5);g.add(crumbs);
 return{g,draw(t,man,kid,cam){kid.visible=false;const all=[bg,...flyc,rip,hero,...o2,...nn,cal,tr,bag3,cr,...dash,sh,...mates,last,crumbs];all.forEach(o=>o.visible=false);
  if(t<53.05){ // the bag
   bg.visible=true;const S=1.55,z=thud(t,40.85,.16)+thud(t,42.95,.08);bg.position.set(.6,drop(t,40.85),0);sq(bg,z,S);bg.rotation.y=K(t,[[40.4,-1.2],[40.85,-.12],[53,-.05]]);
   const op=P(t,42.75,43.0,'back');b.puff(1+.25*z,op);const see=P(t,43.75,44.05);b.front.opacity=1-.9*see;b.front.depthWrite=see<.5;inside.forEach(m=>m.visible=t>43.75);
   half.reveal(P(t,44.0,44.5),P(t,51.4,51.7,'in'));show(hl,pop(t,44.3,51.3));show(n2t,pop(t,52.2));n2t.position.y=1.12;
   flyc.forEach((m,i)=>{const a=42.88+i*.06,d=t-a;m.visible=d>0&&d<1.3;m.position.set(.6+(i-1)*1.3*d,3.2+4.4*d-5.2*d*d,.4+.6*d);m.rotation.set(d*6,d*4,i)});
   n2.forEach((m,i)=>{const k=pop(t,51.55+i*.07);show(m,k);m.position.set(((i%4)-1.5)*.32+Math.sin(t*1.7+i*2)*.07,1.28+Math.floor(i/4)*.27+Math.sin(t*2.1+i)*.05,.18+.1*Math.sin(t*1.3+i))});if(t>49.3&&t<51.5)half.position.y=0;
   const rk=P(t,46.35,46.65,'back')*(1-P(t,48.95,49.2,'in'));rip.visible=t>46.3&&t<49.2;rip.position.set(-2.85,0,1.7);rip.rotation.set(-H*(1-rk),.25,0);xs.forEach((x,i)=>x.reveal(P(t,48.18+i*.2,48.42+i*.2)));
   const bx=t<46.0;man.pose({x:K(t,[[39.25,-2.5],[42.2,-2.5],[42.55,-1.15],[43.05,-1.15],[43.45,-2.6]]),z:.9,y:arc(t,40.85,41.2,.6)+arc(t,42.2,42.55,.9)+arc(t,43.05,43.45,.5)+K(t,[[42.4,0],[42.55,.9],[43.05,.9],[43.4,0]])+(t>46.3&&t<48.0?Math.abs(Math.sin(t*9))*.12:0),yaw:K(t,[[39.3,.35],[46.2,.4],[46.5,.15],[49.2,.15],[49.5,.4]]),sq:clamp(thud(t,41.2,.25)+thud(t,43.45,.2)),
    look:K(t,[[39.3,[0,0]],[40.1,[.4,1]],[40.85,[1,.2],'in'],[42.6,[1,.4]],[43.0,[.6,1]],[43.9,[1,.2]],[45.2,[.9,0]],[46.6,[0,0]],[48.3,[-.3,-.3]],[49.4,[1,.3]],[53,[1,.4]]]),brow:K(t,[[39.3,.5],[42.9,.2],[43.1,1],[44.4,1],[45.2,-.4],[46.4,-1],[48.0,-1],[48.4,.6],[53,1]]),
    hl:K(t,[[46.2,L0],[46.5,[-.95,1.5,.3],'back'],[48.0,[-.95,1.5,.3]],[48.4,[-1.1,1.0,.4],'back'],[49.2,L0]]),hr:t>42.5&&t<43.1?[1.0,1.35,-.2]:K(t,[[40,R0],[40.4,[1.3,1.2,.2],'back'],[41.3,R0],[42.2,R0],[42.5,[1,1.35,-.2]],[43.1,[1,1.35,-.2]],[43.5,[.9,1.4,.2]],[44.3,[1.3,1.0,.2]],[46.2,[1.3,1.0,.2]],[46.5,[.95,1.5,.3],'back'],[48.0,[.95,1.5,.3]],[48.4,[1.1,1.0,.4],'back'],[49.4,[1.3,1.0,.2]],[51.6,[1.3,1.35,.2],'back'],[53,[1.3,1.3,.2]]])},t);
   C(cam,t,[[39.25,[-.5,2.6,10.6]],[41.5,[-.5,2.5,9.6]],[43.5,[-.4,2.8,9.3]],[45,[-.2,2.7,8.2]],[46.4,[-.8,2.5,9.8]],[49.0,[-.8,2.5,9.6]],[51,[-.2,3.0,8.4]],[53.05,[-.1,3.0,7.9]]],[[39.25,[-.5,1.6,0]],[45,[-.1,1.75,0]],[46.4,[-.8,1.4,0]],[49,[-.8,1.4,0]],[51,[-.2,1.9,0]],[53.05,[-.1,1.95,0]]]);
  }else if(t<60.0){ // oxygen vs nitrogen on one chip
   hero.visible=true;const st=K(t,[[54.9,0],[56.9,1],[57.6,1],[58.2,0,'back']]);const ap=hero.geometry.attributes.position;for(let i=0;i<ap.count;i++){const x=o0[i*3],z_=o0[i*3+2];ap.setXYZ(i,x*(1-.1*st),o0[i*3+1]-st*(x*x*.62+z_*z_*.12)+.1*Math.max(0,st)*Math.sin(x*7),z_)}ap.needsUpdate=true;hero.geometry.computeVertexNormals();
   hero.material.color.copy(cFresh).lerp(cStale,clamp(st));hero.material.emissiveIntensity=.3*(1-clamp(st)*.8);const hy=2.0-.55*clamp(st)+Math.sin(t*2)*.05;hero.position.set(.7,hy,0);hero.rotation.set(.95-.25*st,Math.sin(t*.8)*.25,0);sq(hero,0,1.15);
   o2.forEach((m,i)=>{const a=53.9+i*.09,k=pop(t,a,57.65);show(m,k);const an=i*.7+t*1.1,r=lerp(2.3,1.55-.35*st,P(t,a,a+1.1));m.position.set(.7+Math.cos(an)*r,hy+Math.sin(an)*r*.8,.55+.4*Math.sin(an*2))});
   nn.forEach((m,i)=>{const a=57.75+i*.06;show(m,pop(t,a));const an=i*.698-t*.9;m.position.set(.7+Math.cos(an)*1.65,hy+Math.sin(an)*1.45,.4+.35*Math.sin(an*2))});
   const ck=P(t,58.8,59.05,'back');cal.visible=t>58.75;cal.position.set(3.7,0,.6);cal.rotation.set(-H*(1-ck),-.3,0);const ci=clamp(Math.floor((t-59.05)/.15),0,5);cal.p.forEach((p,i)=>p.visible=i==ci);
   man.pose({x:-2.5,z:.9,yaw:.35,look:[1,K(t,[[53,.5],[57,0],[58,.6]])],brow:K(t,[[53.1,0],[54.2,-1],[57.5,-.6],[57.9,1]]),y:arc(t,57.8,58.15,.4),hl:K(t,[[56.1,L0],[56.4,[-.5,1.0,.6]],[57.6,[-.5,1.0,.6]],[57.9,[-1.2,1.3,.2],'back'],[58.6,L0]]),hr:K(t,[[53.1,[1.3,1.0,.2]],[55,[1.3,1.0,.2]],[56.2,[.6,.95,.6]],[57.6,[.6,.95,.6]],[57.9,[1.3,1.3,.2],'back'],[60,[1.3,1.1,.2]]])},t);
   C(cam,t,[[53.05,[.3,2.6,9.2]],[57,[.4,2.4,8.4]],[58.6,[.4,2.5,9.2]],[60,[.8,2.5,9.6]]],[[53.05,[0,1.7,0]],[57,[.1,1.55,0]],[60,[.7,1.6,0]]]);
  }else if(t<65.0){ // airbag in the truck
   tr.visible=bag3.visible=true;const x=K(t,[[60,-10],[61.0,-.4,'out'],[63.0,.4],[64.9,.2]]),mv=1-P(t,63.0,63.6);const bump=(Math.abs(Math.sin(t*7.5))*.13+Math.abs(Math.sin(t*12.3))*.05)*mv;tr.position.set(x,0,0);tr.body.position.y=bump;tr.body.rotation.z=Math.sin(t*7.5)*.025*mv;tr.wheels.forEach(w=>w.rotation.z=-(t*9*mv+x*2));
   dash.forEach((m,i)=>{m.visible=true;const u=((i*2.6-(t<63.6?t:63.6)*6)%23.4+23.4)%23.4-11.7;m.position.set(u,.012,2.0)});
   const L=64.12;const hit=t<L?0:Math.exp(-(t-L)*4.5)*Math.cos((t-L)*13);const s=clamp(.10*Math.abs(Math.sin(t*7.5))*mv+hit*.55,-.2,.7);bag3.position.set(x-.75,.82+bump+Math.abs(Math.sin(t*7.5+.7))*.14*mv,0);bag3.rotation.set(-.12,0,0);bag3.scale.set(1.6*(1+s*.3),1.3*(1-s),1.9);bag3.puff(1.35+s);
   const top=.82+2.1*1.3;cr.visible=t>63.5;const fl=P(t,L-.42,L,'in');let cy=top+(1-fl)*6;let cx=x-.75,rz=0;if(t>L){const d=t-L;if(d<.2)cy=.82+2.1*1.3*(1-.55*Math.sin(d/.2*H));else{const e=d-.2;cy=2.2+7.5*e-11*e*e;cx=x-.75-6.5*e;rz=e*5}}cr.position.set(cx,Math.max(-2,cy),0);cr.rotation.z=rz;
   man.pose({x:x+2.3,z:0,y:2.42+bump+Math.abs(Math.sin(t*7.5+.4))*.2*mv,s:.85,yaw:-.15,look:K(t,[[61,[0,0]],[63.4,[-.6,.3]],[63.8,[-.8,1]],[64.1,[-1,-.2],'in'],[64.5,[-.8,1]]]),brow:K(t,[[61,1],[63.6,0],[63.9,1]]),hl:K(t,[[60,[-1.1,1.4,.2]],[63,[-1.1,1.4,.2]],[63.6,[-.5,1.0,.5]],[64.3,[-1.2,1.3,.2],'back']]),hr:[1.1,1.4+.2*Math.sin(t*9),.2]},t);
   C(cam,t,[[60,[0,2.9,13]],[61.4,[0,2.7,11.4]],[63,[0,2.8,11]],[64,[-.3,3.0,10.4]],[65,[-.3,3.0,10.2]]],[[60,[.2,1.9,0]],[63,[.1,1.9,0]],[65,[-.2,2.1,0]]]);
  }else{ // shelf + crunch
   sh.visible=true;sh.position.set(.7,0,-1.2);mates.forEach((m,i)=>{m.visible=true;m.position.set(.7+[-1.75,1.75][i],.56,-1.1);m.scale.set(1,1.25,1);m.rotation.y=.1*(i?-1:1)});bag3.visible=true;const k=P(t,65.1,65.55,'lin');const z=thud(t,65.55,.18);bag3.position.set(lerp(-6,.7,k),lerp(1,.56,k)+arc(t,65.1,65.55,2.6),lerp(1,-1.0,k));bag3.rotation.set(0,0,(1-k)*-4);bag3.scale.set(1.1*(1+z*.4),1.3*(1-z),1.1);bag3.puff(1.1+z);
   const o={x:-3.0,z:1.1,yaw:.4,s:1.05};const eat=t>67.55;last.visible=t>66.3&&t<67.95;const h=K(t,[[66.2,[1.0,.3,.3]],[66.6,[1.15,1.25,.5],'back'],[67.2,[1.15,1.25,.5]],[67.5,[.22,.92,.7]],[68.1,[.22,.92,.7]],[68.4,[1.2,1.3,.2],'back']]);
   const p=new THREE.Vector3(h[0],h[1]+.22,h[2]+.1).multiplyScalar(o.s).applyAxisAngle(new THREE.Vector3(0,1,0),o.yaw);last.position.set(o.x+p.x,p.y,o.z+p.z);last.rotation.set(1.2,t*.5,0);last.scale.setScalar(t<67.55?1.15:.7);crumbs.go(t,67.55,[-2.6,1.25,1.8],2.2,2.4,1.0);
   man.pose({...o,y:arc(t,65.55,65.85,.35),look:K(t,[[65,[1,.6]],[66.2,[1,0]],[66.7,[.8,.4]],[67.4,[.2,-.4]],[68,[0,0]]]),brow:K(t,[[65,.6],[67.4,0],[67.6,1]]),hr:t<66.2?K(t,[[65,R0],[65.6,[1.3,1.1,.2],'back'],[66.2,[1,.3,.3]]]):h},t);
   C(cam,t,[[65,[-.3,3.0,11.0]],[66,[-.6,2.6,9.8]],[67.3,[-1.4,2.2,7.4]],[68.5,[-1.5,2.2,7.2]]],[[65,[-.2,1.9,0]],[66,[-.6,1.6,0]],[67.3,[-1.9,1.4,.4]],[68.5,[-1.9,1.4,.4]]]);
  }}}}

// ================= 3. SODA CAN  68.5 - 94.45
export function soda(){const g=G();g.add(stage(0xe9a51f,'SECRET 3 OF 6   /   SODA CAN   /   DO NOT SHAKE'));
 const c=can(),cg=G();cg.add(c);g.add(cg);const ring=stroke(ringPts(1.02,.98,.2),.05);g.add(ring);
 const cut=cutCan();g.add(cut);const bub=Array.from({length:26},()=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.05,10,8),new THREE.MeshBasicMaterial({color:0xffe2b8,transparent:true,opacity:.85}));g.add(m);return m});
 const ar=Array.from({length:9},()=>{const a=arrow(.55);g.add(a);return a});const domeA=Array.from({length:7},()=>{const a=arrow(.5);g.add(a);return a});
 const sun_=new THREE.Mesh(new THREE.SphereGeometry(.55,28,20),new THREE.MeshBasicMaterial({color:0xff5a2a}));g.add(sun_);const rays=Array.from({length:10},()=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.1,.34,.1),new THREE.MeshBasicMaterial({color:0xff5a2a}));g.add(m);return m});
 const splash=burst(70,new THREE.SphereGeometry(.13,10,8),std({color:0x8a3b12,roughness:.3}),2);const scraps=burst(12,new THREE.BoxGeometry(.4,.03,.3),std({color:0x2553c7,side:2,metalness:.3}),8);g.add(splash,scraps);
 const cr=crate('HEAVY',1.5);g.add(cr);const s1=sign('STRONG',2.2),s2=sign('LESS METAL',2.6);g.add(s1,s2);const tFlat=sign('FLAT',1.7),tDome=sign('DOME',1.7);g.add(tFlat,tDome);
 return{g,draw(t,man,kid,cam){kid.visible=false;[cg,ring,cut,...bub,...ar,...domeA,sun_,...rays,splash,scraps,cr,s1,s2,tFlat,tDome].forEach(o=>o.visible=false);
  if(t<79.0){
   cg.visible=true;const S=1.75,sk=K(t,[[69.6,0],[71.4,1,'in'],[72.0,1],[72.3,0]]);const up=P(t,72.75,73.55);// flip upside down
   cg.position.set(.9+Math.sin(t*61)*.07*sk,drop(t,68.9,6,.3)+arc(t,72.75,73.55,1.6)+up*1.6*S,0);cg.rotation.set(up*Math.PI,t<72.7?-.1:0,Math.sin(t*47)*.05*sk);const z=thud(t,68.95,.12)+thud(t,73.55,.12);cg.scale.set(S*(1+z*.4+sk*.06),S*(1-z),S*(1+z*.4+sk*.06));
   const top=1.6*S;const sit=P(t,75.9,76.45,'lin');
   ring.position.set(.9,top+.05,0);ring.rotation.x=-H;ring.scale.setScalar(.74);ring.reveal(P(t,75.3,75.8),P(t,78.5,78.8,'in'));
   const o=t<75.9?{x:-2.1,z:1.0,yaw:.4}:{x:lerp(-2.1,.9,sit),z:lerp(1.0,0,sit),yaw:lerp(.4,0,sit),y:lerp(0,top-.55,sit)+arc(t,75.9,76.45,1.7)};
   const hide=P(t,70.4,70.7)*(1-P(t,72.3,72.6));
   man.pose({s:.9,...o,sq:clamp(hide*.42+thud(t,76.45,.25)),roll:t>77.6&&t<78.6?Math.sin((t-77.6)*9)*.12:0,look:K(t,[[68.6,[0,0]],[69.4,[1,.3]],[70.5,[1,.2]],[72.4,[1,.3]],[73.2,[1,1]],[74.2,[1,.9]],[76.4,[0,-.6]],[77.4,[0,-.4]],[77.7,[0,0]]]),brow:K(t,[[68.6,0],[69.7,1],[72.4,1],[73,.4],[76.5,1],[77.6,0]]),
    hl:hide>.05?lerp(L0,[-.42,.95,.45],hide):K(t,[[76.3,L0],[76.6,[-1.2,.9,.2],'back']]),hr:hide>.05?lerp(R0,[.42,.95,.45],hide):K(t,[[72.6,R0],[73,[1.25,1.35,.2],'back'],[74.4,[1.25,1.35,.2]],[75.2,R0],[76.3,R0],[76.6,[1.2,.9,.2],'back'],[77.6,[1.2,.9,.2]],[77.8,[.95,1.6,.3],'back']])},t);
   C(cam,t,[[68.5,[-.2,2.3,9.6]],[71.6,[.1,2.3,7.8]],[72.4,[-.2,2.6,9.4]],[74.0,[-.2,4.4,9.0]],[75.2,[.3,7.6,6.0]],[77,[.4,7.3,6.2]],[79,[.4,6.4,7.0]]],[[68.5,[-.3,1.4,0]],[71.6,[.1,1.45,0]],[72.4,[-.3,1.5,0]],[74,[-.2,1.7,0]],[75.2,[.7,2.4,0]],[79,[.6,2.6,0]]]);
  }else if(t<88.6){ // cutaway: pressure, then a flat bottom fails
   const flat=P(t,84.15,84.6),bu=K(t,[[84.9,0],[86.0,1,'io'],[87.9,1.25]]);const boom=87.92;const lively=P(t,81.7,82.6);cut.visible=t<boom;cut.shape(lerp(.45,0,flat)-bu*.42,lively*.5+bu*.6);const sh=K(t,[[83.1,0],[83.3,1],[83.8,1],[84.0,0]]);const wob=P(t,86.3,86.6);cut.position.set(.6+Math.sin(t*55)*.1*sh+Math.sin(t*9)*.06*wob,.42*bu+Math.abs(Math.sin(t*55))*.05*sh+.02,0);cut.rotation.set(0,0,Math.sin(t*9)*.1*wob*(1+P(t,87,87.9)));cut.scale.setScalar(1.05+.1*P(t,87.4,87.9,'in'));
   bub.forEach((m,i)=>{if(t>boom)return;const sp=.35+.75*lively,u=((t*sp*(0.6+rnd(i)*.6)+rnd(i*3))%1);m.visible=true;m.position.set(cut.position.x+(rnd(i+5)-.5)*1.5+Math.sin(t*4+i)*.03,.75+cut.position.y+u*1.6,.05);m.scale.setScalar(.5+rnd(i+2)*1.1)});
   const pw=pop(t,80.3,84.0)*(.85+.18*Math.sin(t*(7+6*lively)))*(1+.45*lively);const A=[[1,1.0,-H],[1,1.6,-H],[1,2.2,-H],[-1,1.0,H],[-1,1.6,H],[-1,2.2,H]];A.forEach(([s,y,r],i)=>{const a=ar[i];show(a,pw);a.position.set(cut.position.x+s*1.1,y+.02,.1);a.rotation.set(0,0,r)});
   const dn=pop(t,85.0,87.7);[-.45,0,.45].forEach((x,i)=>{const a=ar[6+i];show(a,dn*(.9+.1*Math.sin(t*12)));a.position.set(cut.position.x+x,1.05+cut.position.y,.12);a.rotation.set(Math.PI,0,0)});
   const sn=pop(t,82.4,84.0);show(sun_,sn);sun_.position.set(3.7,3.6,-.6);rays.forEach((m,i)=>{show(m,sn);const a=i*.628+t*.8;m.position.set(3.7+Math.cos(a)*.86,3.6+Math.sin(a)*.86,-.6);m.rotation.z=a+H});
   const fk=P(t,84.35,84.6,'back');tFlat.visible=t>84.3&&t<boom;tFlat.position.set(2.9,0,.9);tFlat.rotation.set(-H*(1-fk),-.2,0);
   splash.go(t,boom,[.6,1.4,0],6.5,7,1.4);scraps.go(t,boom,[.6,1.6,0],7,7.5,1.4);
   const bl=P(t,boom,88.4,'out');man.pose({x:-2.5-bl*1.0,z:1.0,yaw:.4,s:.95,y:arc(t,boom,88.35,1.0),roll:arc(t,boom,88.4,.5),look:K(t,[[79,[1,.2]],[82.4,[1,.9]],[83.2,[1,.2]],[84.8,[1,-.6]],[87.5,[1,0]]]),brow:K(t,[[79,0],[80.5,.6],[83.2,1],[84.5,0],[85.6,1]]),sq:clamp(P(t,87.2,87.6)*(1-P(t,87.95,88.1))*.35),hl:K(t,[[79,L0],[86.6,L0],[87.2,[-.45,1,.45]],[87.9,[-.45,1,.45]],[88.05,[-1.2,1.5,0]]]),hr:K(t,[[79,R0],[79.6,[1.25,1.0,.2],'back'],[83.8,[1.25,1.0,.2]],[84.8,[1.2,.5,.3]],[86.6,[1.2,.5,.3]],[87.2,[.45,1,.45]],[87.9,[.45,1,.45]],[88.05,[1.2,1.5,0]]])},t);
   const q=t>boom?Math.exp(-(t-boom)*5)*.18*Math.sin(t*90):0;C(cam,t,[[79,[.1,2.3,9.0]],[81.5,[.3,2.2,8.4]],[84,[.4,2.2,8.6]],[85.4,[.3,1.7,8.6]],[87.3,[.2,1.7,8.4]],[88.0,[.1,2.2,9.4],'out'],[88.6,[.1,2.2,9.4]]],[[79,[-.2,1.55,0]],[84,[.3,1.6,0]],[85.4,[.2,1.15,0]],[87.3,[.1,1.25,0]],[88,[-.2,1.5,0]]]);cam.position.x+=q;cam.position.y+=q*.7;
  }else{ // the dome holds
   cut.visible=true;const z=thud(t,89.0,.1);const L=92.3;cut.shape(.55,0);cut.position.set(.6,drop(t,89.0,7,.4),0);const z2=thud(t,L,.05);cut.scale.set(1.05*(1+z*.4+z2),1.05*(1-z-z2),1.05);cut.rotation.set(0,0,0);
   bub.forEach((m,i)=>{const u=((t*.6*(0.6+rnd(i)*.6)+rnd(i*3))%1);m.visible=t>89;m.position.set(.6+(rnd(i+5)-.5)*1.5,.85+u*1.5,.05);m.scale.setScalar(.5+rnd(i+2)*1.1)});
   domeA.forEach((a,i)=>{const x=(i-3)*.21,q=Math.abs(x)/.86,y=.12+.58*(1-q*q);const nx=-(-2*.58*x/.74),ang=Math.atan2(-nx*.0-x*1.55,1);show(a,pop(t,89.75+Math.abs(i-3)*.1,93.9)*(.95+.08*Math.sin(t*6-Math.abs(i-3))));const dx=Math.sin(-ang)*.6,dy=Math.cos(ang)*.6;a.position.set(.6+x*1.05+dx*.98,y+dy*.98,.14);a.rotation.set(0,0,Math.PI+ang)});
   const dk=P(t,89.2,89.45,'back');tDome.visible=t<91.6&&t>89.15;tDome.position.set(2.9,0,.9);tDome.rotation.set(-H*(1-dk*(1-P(t,91.35,91.6,'in'))),-.2,0);
   cr.visible=t>91.8;cr.position.set(.6,3.08+drop(t,L,6,.42),0);const a1=P(t,92.35,92.6,'back'),a2=P(t,93.35,93.6,'back');s1.visible=t>92.3;s1.position.set(3.1,1.15*a2,1.0);s1.rotation.set(-H*(1-a1),-.2,0);s2.visible=t>93.3;s2.position.set(3.1,0,1.15);s2.rotation.set(-H*(1-a2),-.2,0);
   man.pose({x:-2.5,z:1.0,yaw:.4,s:.95,y:arc(t,89.0,89.3,.35)+arc(t,92.3,92.6,.4),look:K(t,[[88.7,[1,1]],[89,[1,-.3],'in'],[91.5,[1,-.3]],[91.9,[1,1]],[92.3,[1,.6],'in'],[93.4,[1,.2]],[94,[0,0]]]),brow:K(t,[[88.7,1],[90,.3],[92,1]]),hl:K(t,[[92.2,L0],[92.5,[-1.2,1.4,.2],'back']]),hr:K(t,[[89,R0],[89.8,[1.25,.7,.3],'back'],[91.5,[1.25,.7,.3]],[92.5,[1.2,1.4,.2],'back']])},t);
   C(cam,t,[[88.6,[.1,2.2,9.2]],[90,[.3,1.7,8.0]],[91.4,[.3,1.7,7.6]],[92.2,[.3,2.6,10.0]],[94.45,[.3,2.6,9.6]]],[[88.6,[-.1,1.5,0]],[90,[.3,1.05,0]],[91.4,[.3,1.05,0]],[92.2,[.2,1.95,0]],[94.45,[.2,1.95,0]]]);
  }}}}

// ================= 4. JUICE BOX  94.45 - 118.55
export function juiceS(){const g=G();g.add(stage(0x3f9a55,'SECRET 4 OF 6   /   JUICE BOX   /   SQUEEZE GENTLY'));
 const small=juice(),big=juice();g.add(small,big);const rg=[stroke(ringPts(.5,.6),.04),stroke(ringPts(.5,.6),.04)];g.add(...rg);
 const scr=Array.from({length:16},(_,i)=>{const m=mesh(new THREE.BoxGeometry(.3+rnd(i)*.4,.04,.2+rnd(i+3)*.35),[M.edge,M.edge,M.inn,M.out,M.edge,M.edge]);g.add(m);return m});
 const cur=[-1,1].map(s=>{const p=Array.from({length:12},(_,i)=>{const a=-1.25+i/11*1.35;return[s*Math.cos(a)*1.0,Math.sin(a)*1.0,0]});const m=stroke(p,.05);const h=new THREE.Mesh(new THREE.ConeGeometry(.15,.28,20),new THREE.MeshBasicMaterial({color:0xffffff}));g.add(m,h);m.h=h;return m});
 const jet=Array.from({length:46},()=>{const m=mesh(new THREE.SphereGeometry(.09,10,8),std({color:0xffa21e,roughness:.25,emissive:0x803c00,emissiveIntensity:.35}));g.add(m);return m});const sqA=[arrow(.55),arrow(.55)];g.add(...sqA);const tag=sign('HANDLES',2.5);g.add(tag);const hat=G();hat.add(mesh(new THREE.SphereGeometry(.42,28,14,0,6.29,0,H),M.red));const pr=mesh(new THREE.BoxGeometry(.8,.03,.12),std({color:0xffd23d}),0,.5,0);hat.add(mesh(new THREE.CylinderGeometry(.03,.03,.12),M.black,0,.45,0),pr);g.add(hat);hat.pr=pr;
 const spark=Array.from({length:6},()=>{const m=text('✦',.4,.4);g.add(m);return m});
 return{g,draw(t,man,kid,cam){kid.visible=true;[small,big,...rg,...scr,...cur,...cur.map(c=>c.h),...jet,...sqA,tag,...spark].forEach(o=>o.visible=false);
  let ko;const wear=()=>{hat.visible=kid.visible;hat.position.set(ko.x,man.top(ko)-.04*ko.s,ko.z-.02);hat.rotation.set(0,ko.yaw||0,0);hat.scale.setScalar(ko.s*1.05);hat.pr.rotation.y=t*14};
  if(t<99.55){ // hand a juice box to a kid
   small.visible=true;small.ear(0);small.pinch(0);ko={x:1.7,z:.6,yaw:-.55,s:.62,y:arc(t,96.0,96.25,.3)+arc(t,97.4,97.7,.35)};const mo={x:-1.6,z:.4,yaw:.55,s:1.05};
   const p=K(t,[[95.5,[-.5,.7,1.2]],[96.3,[-.35,1.05,1.25]],[96.9,[.35,.85,1.25]],[97.5,[1.22,.28,1.3]],[98.1,[1.22,.28,1.3]],[98.5,[-.9,.38,1.7]],[99.5,[-.9,.38,1.7]]]);const k=pop(t,95.35);small.visible=k>.01;small.position.set(...p);small.scale.setScalar(.62*k);small.rotation.set(0,t>98.3?.5:0,-.06+.1*Math.sin(t*2)*0);
   const hold=[p[0]-.3,p[1]+.45,p[2]+.05],hold2=[p[0]+.3,p[1]+.4,p[2]+.05];const mine=t<97.0||t>98.35;
   man.pose({...mo,hr:mine&&t>95.4?loc(mo,hold):K(t,[[97.0,[.9,.5,.4]],[97.4,R0]]),hl:t>98.45?loc(mo,[p[0]-.33,p[1]+.3,p[2]+.1]):L0,look:K(t,[[94.6,[0,.6]],[95.3,[.2,.8]],[95.8,[.9,-.3]],[98,[.8,-.4]],[98.5,[.2,-.6]]]),brow:K(t,[[94.6,.6],[98.4,.2],[98.8,1]]),lean:K(t,[[96,0],[96.5,.12],[97.3,0]])},t);
   kid.pose({...ko,talk:.0,hl:t>96.5&&t<98.3?loc(ko,hold2):K(t,[[95.8,L0],[96.3,[-1.1,1.1,.4],'back'],[96.5,[-1.1,1.0,.4]],[98.3,[-1,.6,.4]],[98.6,L0]]),hr:t>97&&t<98.3?loc(ko,[p[0]+.32,p[1]+.25,p[2]+.1]):K(t,[[95.8,R0],[96.3,[1.0,1.2,.4],'back'],[98.3,[.8,.6,.4]],[98.7,R0]]),look:K(t,[[94.6,[-.8,.6]],[97.5,[-.4,-.3]],[98.5,[-.9,.5]]]),brow:K(t,[[95,.5],[96,1],[98.3,1],[98.6,-1]]),smile:1},t);wear();
   C(cam,t,[[94.45,[0,2.0,9.0]],[96,[0,1.9,7.6]],[98.2,[0,1.8,7.4]],[99.55,[-.4,1.9,7.0]]],[[94.45,[0,1.15,0]],[98.2,[0,1.05,.3]],[99.55,[-.5,1.15,.3]]]);
  }else if(t<109.05){ // the flaps
   big.visible=true;big.pinch(0);const S=1.75;const z=thud(t,99.95,.12);big.position.set(.4,drop(t,99.95,7,.35),0);const ek=P(t,107.45,107.75,'back');big.ear(ek);sq(big,z+thud(t,107.6,.06),S);big.rotation.y=K(t,[[99.6,.5],[100.4,0]]);const ex=.475*S+.05,ey=1.43*S-.32;
   rg.forEach((m,i)=>{m.position.set(.4+(i?1:-1)*ex,ey,.62);m.reveal(P(t,101.1+i*.25,101.45+i*.25),P(t,102.5,102.7,'in'))});
   scr.forEach((m,i)=>{const a=104.75+i*.07,d=t-a;m.visible=d>0&&t<107.0;const L=.5;const y=d<L?6*(1-(d/L)**2):0;m.position.set(-2.4+(rnd(i*2)-.5)*2.6,.04+y+(i%3)*.05,1.0+(rnd(i+8)-.5)*1.6);m.rotation.set(d<L?d*8:0,rnd(i)*6,d<L?d*5:0);const o=P(t,106.7,107,'in');m.position.y-=o*.4});
   cur.forEach((m,i)=>{const s=i?1:-1;m.position.set(.4+s*ex*1.0,ey+.45,.3);m.scale.setScalar(.62);const k=P(t,107.1,107.55),o=P(t,108.4,108.7,'in');m.reveal(k,o);const a=-1.25+k*1.35;m.h.visible=m.visible&&k>.15;m.h.position.set(.4+s*(ex+Math.cos(a)*.62),ey+.45+Math.sin(a)*.62,.3);m.h.rotation.z=s>0?a:-a});
   ko={x:3.0,z:1.1,yaw:-.4,s:.62};const climb=P(t,107.7,108.1,'lin');
   const mo={x:-2.5,z:1.0,yaw:.4,s:1.0};man.pose({...mo,y:arc(t,99.95,100.25,.3)+arc(t,107.6,107.95,.5),look:K(t,[[99.6,[1,1]],[100,[1,.2],'in'],[101.4,[1,.7]],[102.6,[1,.5]],[102.9,[-1,.3]],[104.2,[-1,.4]],[104.6,[0,1]],[105.4,[0,-.6]],[106.8,[1,.6]]]),brow:K(t,[[99.6,.4],[101.2,1],[102.7,0],[103,-.6],[104.4,.6],[105.5,-.8],[106.9,1]]),roll:t>102.9&&t<104?.05:0,
    sq:clamp(thud(t,105.3,.12)+thud(t,105.7,.1)),hl:K(t,[[102.6,L0],[102.95,[-1.2,.95,.4],'back'],[104.1,[-1.2,.95,.4]],[104.5,L0],[107.4,L0],[107.7,[-1.25,1.2,.2],'back']]),hr:K(t,[[100.4,R0],[100.9,[1.3,1.3,.2],'back'],[102.5,[1.3,1.3,.2]],[102.95,[1.2,.95,.4]],[104.1,[1.2,.95,.4]],[104.5,R0],[107.0,R0],[107.4,[1.3,1.3,.2],'back']])},t);
   kid.pose({...ko,talk:0,y:arc(t,107.6,107.9,.4),look:[-1,.7],brow:K(t,[[99.6,.5],[107.4,.5],[107.6,1.2]]),hl:K(t,[[107.4,L0],[107.7,[-1,1.5,.2],'back']]),hr:K(t,[[107.4,R0],[107.7,[1,1.5,.2],'back']])},t);wear();
   const tk=P(t,107.95,108.2,'back');tag.visible=t>107.9;tag.scale.setScalar(.8);tag.position.set(.4,0,1.3);tag.rotation.set(-H*(1-tk),0,0);
   C(cam,t,[[99.55,[.1,2.5,9.2]],[100.6,[.3,2.7,7.8]],[101.6,[.4,3.0,6.4]],[102.6,[.3,2.9,6.8]],[103.4,[0,2.4,9.2]],[106.6,[0,2.4,9.0]],[107.4,[.3,2.8,7.6]],[109.05,[.3,2.6,8.2]]],[[99.55,[0,1.5,0]],[101.6,[.4,2.0,0]],[102.6,[.3,1.9,0]],[103.4,[-.1,1.45,0]],[106.6,[-.1,1.45,0]],[107.4,[.3,1.8,0]],[109.05,[.3,1.6,0]]]);
  }else{
   big.visible=true;const before=t<113.3;const S=.82;const sp=K(t,[[109.4,0],[109.75,.55],[110.9,.6],[111.2,1],[112.9,1],[113.2,0]]);big.pinch(sp);big.ear(K(t,[[113.75,0],[114.3,1,'back']]));big.rotation.set(0,0,0);sq(big,-sp*.06,S);
   const bx=.75;ko={x:bx,z:-.62,yaw:0,s:.98,y:.0};const lift=K(t,[[114.9,0],[115.4,.24,'back'],[118.5,.24]]);big.position.set(bx,.1+lift,.42);const by=.1+lift;
   const hy=by+.72*S;const hx=lerp(.5,.33,sp);let hL=[bx-hx,hy,.62],hR=[bx+hx,hy,.62];const g1=P(t,113.5,113.95);const eL=[bx-.58,by+1.42*S,.5],eR=[bx+.58,by+1.42*S,.5];hL=lerp(hL,eL,g1);hR=lerp(hR,eR,g1);
   kid.pose({...ko,talk:0,hl:loc(ko,hL),hr:loc(ko,hR),look:K(t,[[109.2,[0,-.6]],[111,[0,-.6]],[111.4,[.4,1],'out'],[112.4,[-1,.3]],[113.4,[0,-.7]],[115.6,[0,-.3]]]),brow:K(t,[[109.2,0],[111.2,1.2],[113,.6],[115.4,1]])},t);wear();
   const st=[bx+.33*S+.14,by+2.14*S,.35];// stream from the straw lands on Barcode Man
   const mx=-2.45,hit=[mx+.35,1.45,1.35];jet.forEach((m,i)=>{const ph=i/46,cyc=.62;const u=((t-111.25)/cyc+ph)%1;const born=t-u*cyc;m.visible=t>111.25&&born>111.25&&born<112.85;m.position.set(lerp(st[0],hit[0],u),lerp(st[1],hit[1],u)+4*1.25*u*(1-u),lerp(st[2],hit[2],u));m.scale.setScalar(.8+rnd(i)*.8)});
   sqA.forEach((a,i)=>{const s=i?1:-1;show(a,pop(t,109.5,111.1)*(.9+.12*Math.sin(t*14)));a.position.set(bx+s*1.75,hy,.75);a.rotation.set(0,0,s*H)});
   const stn=P(t,111.85,112.6)*(1-P(t,114.4,115.2));man.pose({x:mx,z:1.0,yaw:.45,s:1,stain:stn,sq:clamp(P(t,111.8,112)*.12*(1-P(t,112.8,113))),look:K(t,[[109.2,[1,.1]],[111.3,[1,.7]],[111.8,[.4,.6]],[113.2,[1,0]],[114.4,[0,-.6]],[115.4,[1,.2]]]),eye:t>111.85&&t<112.95?.35:1,brow:K(t,[[109.2,0],[111.3,1],[112,-1],[114.3,-1],[115.4,.8]]),
    hl:K(t,[[111.6,L0],[111.9,[-.9,1.4,.4]],[112.9,[-.9,1.4,.4]],[113.3,L0]]),hr:t>114.3&&t<115.3?[.3+.35*Math.sin(t*16),.7,.45]:K(t,[[111.6,R0],[111.9,[.5,1.2,.7]],[112.9,[.5,1.2,.7]],[113.3,R0],[114.2,[.4,.7,.5]],[115.3,[.4,.7,.5]],[116.6,R0],[117.1,[1.2,1.4,.2],'back']])},t);
   spark.forEach((m,i)=>{show(m,pop(t,117.1+i*.08,118.2)*(.8+.3*Math.sin(t*8+i)));const a=i*1.047+.3;m.position.set(bx+Math.cos(a)*1.75,1.7+Math.sin(a)*1.25,.9)});
   C(cam,t,[[109.05,[-.4,2.0,8.4]],[111,[-.2,2.1,7.6]],[111.7,[-.6,2.4,9.0]],[113.2,[-.6,2.3,8.8]],[114.6,[-.4,2.2,8.0]],[118.55,[-.4,2.2,7.8]]],[[109.05,[-.5,1.3,0]],[111,[-.2,1.3,0]],[111.7,[-.6,1.6,0]],[113.2,[-.6,1.5,0]],[114.6,[-.5,1.3,0]],[118.55,[-.5,1.3,0]]]);
  }hat.visible=kid.visible}}}

// ================= 5. BOTTLE CAP  118.55 - 142.65
export function capS(){const g=G();g.add(stage(0x74409b,'SECRET 5 OF 6   /   BOTTLE CAP   /   TWIST TO OPEN'));
 const bt=bottle();g.add(bt);const hc=heroCap(),hg=G();hg.add(hc);g.add(hg);const bow=G();for(const s of [-1,1]){const c=mesh(new THREE.ConeGeometry(.42,.8,24),std({color:0xffd23d}));c.rotation.z=s*H;c.position.x=s*.42;bow.add(c)}bow.add(mesh(new THREE.SphereGeometry(.2,20,14),std({color:0xf0b400})));g.add(bow);
 const drops=Array.from({length:18},()=>{const m=mesh(new THREE.SphereGeometry(.09,12,8),std({color:0x8fdcff,roughness:.1,emissive:0x2a7fb0,emissiveIntensity:.4}));m.scale.y=1.4;g.add(m);return m});
 const rot=Array.from({length:14},(_,i)=>0);const twist=(()=>{const p=Array.from({length:24},(_,i)=>{const a=-.2+i/23*2.2;return[Math.sin(a)*1.75,0,Math.cos(a)*1.75]});const m=stroke(p,.06);const h=new THREE.Mesh(new THREE.ConeGeometry(.17,.34,20),new THREE.MeshBasicMaterial({color:0xffffff}));g.add(m,h);m.h=h;return m})();
 const seal=sign('TAMPER SEAL',2.9);g.add(seal);const snap=Array.from({length:14},()=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.08,.55,.08),new THREE.MeshBasicMaterial({color:0xffffff}));g.add(m);return m});const snT=text('SNAP!',2.2,.8,'#fff');g.add(snT);
 return{g,draw(t,man,kid,cam){kid.visible=false;[bt,hg,bow,...drops,twist,twist.h,seal,...snap,snT].forEach(o=>o.visible=false);
  if(t<122.3){
   bt.visible=true;const z=thud(t,120.45,.12);bt.position.set(.7,drop(t,120.45,8,.45),0);sq(bt,z,1.55);
   man.pose({x:-2.0,z:.9,yaw:.35,y:arc(t,120.45,120.8,.45),look:K(t,[[118.6,[0,0]],[119.9,[.5,1]],[120.45,[1,.1],'in'],[121.4,[1,1]]]),brow:K(t,[[118.6,.5],[120.3,1],[121,.2]]),hl:L0,hr:K(t,[[119,R0],[119.3,[.75,1.35,.4],'back'],[119.9,[.75,1.35,.4]],[120.4,R0],[121.0,R0],[121.4,[1.3,1.4,.2],'back']])},t);
   C(cam,t,[[118.55,[-.6,2.3,9.4]],[120.8,[-.5,2.4,8.8]],[122.3,[.4,3.8,3.8],'in']],[[118.55,[-.6,1.5,0]],[120.8,[-.5,1.6,0]],[122.3,[.7,3.45,0]]]);
  }else{
   hg.visible=true;hg.position.set(.9,0,0);const S=1.25;hg.scale.setScalar(S);
   const orb=K(t,[[131.7,0],[133.6,1]]),orbA=orb*H*1.7;const tw=orbA+K(t,[[137.2,0],[138.25,.35,'in'],[138.4,1.0,'out']]);const SN=138.32;const up=K(t,[[138.32,0],[138.6,.16,'out'],[139.9,.16],[140.5,2.5,'io']]);const capOn=P(t,140.6,141.15,'lin');
   hc.cap.rotation.set(0,tw+P(t,139.9,140.6)*8,0);hc.br.visible=t<SN;hc.br.rotation.y=0;hc.ring.rotation.y=0;const rgl=pop(t,125.7,127.6)+pop(t,134.3,137.0);hc.ring.material.emissive.setHex(0xffffff);hc.ring.material.emissiveIntensity=clamp(rgl)*(.55+.25*Math.sin(t*9));hc.ring.scale.setScalar(1+.05*clamp(rgl)*Math.sin(t*9));hc.ring.position.y=.62-(t>SN?.05:0);
   hc.ridges.forEach(m=>{const a=((m.userData.a+Math.PI)%(2*Math.PI))-Math.PI;const sw=K(t,[[122.9,-2.2],[125.0,2.2,'lin']]);const w=Math.exp(-Math.pow((a-sw)*2.4,2))*(t>122.8&&t<125.2?1:0)+(t>130&&t<133.6?.35*Math.abs(Math.sin(t*4)):0);m.material.emissive.setHex(0xffffff);m.material.emissiveIntensity=w;const s=1+w*.9;m.scale.set(s,1,s)});
   const man0={x:-2.0,z:1.35,yaw:.45,s:1};let o={...man0};
   const cp=[.9,(.84+up)*S,0];let hcx=cp;if(t>140.6){const headY=man.top({s:1})-.06;hcx=[lerp(.9,man0.x,capOn),lerp((.84+2.5)*S,headY,capOn)+arc(t,140.6,141.15,.7)+arc(t,141.4,141.7,.25)+0,lerp(0,man0.z,capOn)]}
   hc.cap.position.set((hcx[0]-.9)/S,hcx[1]/S,hcx[2]/S);hc.cap.scale.setScalar(lerp(1,.62,capOn));if(t>140.6)hc.cap.rotation.y=tw+8+capOn*3;
   bow.visible=t>127.75&&t<130.2;{const f=t-129.15,k=pop(t,127.8);bow.position.set(.9+(f>0?f*6:0),2.62+drop(t,128.05,4,.3)+(f>0?6*f-9*f*f:0),0);bow.rotation.z=f>0?-f*7:0;bow.scale.setScalar(Math.max(.01,k))}
   drops.forEach((m,i)=>{const a=130.45+i*.05,d=t-a;const x=man0.x+(rnd(i)-.5)*2.4;m.visible=d>0&&d<.55;m.position.set(x,5-16*d*d,man0.z+.3+(rnd(i+2)-.5))});
   const push=t>131.4&&t<133.9;if(push){const a=-1.05+orbA*.62;const r=2.25;o={x:.9+Math.sin(a)*r,z:Math.cos(a)*r,yaw:Math.PI*0+a+H*.55,s:1,run:orb>0&&orb<1?t*20:null};const k=P(t,131.4,131.75);if(t<131.8)o={...o,x:lerp(man0.x,o.x,k),z:lerp(man0.z,o.z,k),yaw:lerp(man0.yaw,o.yaw,k)};if(t>133.6){const q=P(t,133.6,133.9);o={...o,x:lerp(o.x,man0.x,q),z:lerp(o.z,man0.z,q),yaw:lerp(o.yaw,man0.yaw,q),run:t*20}}}
   const pull=P(t,137.2,137.6)*(1-P(t,138.32,138.5));if(pull>0)o.x+=pull*.35;
   const grab=[lerp(o.x,.9,.62),1.72,lerp(o.z,0,.45)+.25];
   man.pose({...o,y:arc(t,SN,138.75,.6)+arc(t,141.15,141.45,.15),sq:clamp(thud(t,141.15,.2)),look:K(t,[[122.4,[1,.4]],[125.4,[1,.3]],[126.2,[1,-.2]],[127.8,[1,.8]],[129.3,[1,.9]],[130.5,[0,.9]],[131.2,[0,-.4]],[131.8,[.9,.2]],[134.2,[1,-.2]],[137,[1,.2]],[139.6,[1,.4]],[140.4,[1,1]],[141.1,[0,1]],[141.7,[0,0]]]),brow:K(t,[[122.4,.4],[128,-.6],[129.2,.4],[130.6,1],[131.7,-.7],[133.6,-.5],[134.2,.6],[137.4,-.8],[138.3,-.8],[138.45,1.1,'out'],[142.6,.8]]),
    hr:push||pull>.2?loc(o,grab):K(t,[[122.4,R0],[122.9,[1.3,1.2,.2],'back'],[125,[1.3,1.2,.2]],[126,[1.3,.55,.3]],[127.6,[1.3,.55,.3]],[128.1,R0],[128.9,[.8,1.5,.3]],[129.15,[1.35,1.2,.2],'out'],[130.4,R0],[130.9,[.7,.8,.6]],[133.9,R0],[134.4,[1.3,.55,.3],'back'],[136.6,[1.3,.55,.3]],[138.4,[1.1,1.5,.2],'back'],[139.6,R0],[141.4,R0],[141.8,[1.2,1.35,.2],'back']]),
    hl:push||pull>.2?loc(o,[grab[0]-.2,grab[1]-.35,grab[2]+.15]):K(t,[[130.4,L0],[130.9,[-.7,.8,.6]],[131.3,[-.7,.8,.6]],[133.9,L0],[138.35,L0],[138.55,[-1.1,1.5,.2],'back'],[139.6,L0]])},t);
   const tk=P(t,132.75,133.4),to=P(t,133.6,133.8,'in');twist.position.set(.9,2.65,0);twist.reveal(tk,to);const ta=-.2+tk*2.2;twist.h.visible=twist.visible;twist.h.position.set(.9+Math.sin(ta)*1.75,2.65,Math.cos(ta)*1.75);twist.h.rotation.set(0,ta,0);twist.h.rotateZ(-H);
   const sk=P(t,135.45,135.75,'back')*(1-P(t,137.0,137.2,'in'));seal.visible=t>135.4&&t<137.2;seal.position.set(1.0,0,2.45);seal.rotation.set(-H*(1-sk),0,0);seal.scale.setScalar(.72);
   const d=t-SN;snap.forEach((m,i)=>{m.visible=d>0&&d<.4;const a=i/14*Math.PI*2,r=1.9+d*3.2;m.position.set(.9+Math.cos(a)*r*1.05,1.75+Math.sin(a)*r*.75,.9);m.rotation.z=a+H;m.scale.set(1,clamp(1-d/.4,.01),1)});show(snT,pop(t,SN,139.5));snT.position.set(.9,2.95,1.4);snT.rotation.z=.08;
   C(cam,t,[[122.3,[.7,2.9,5.2]],[125,[.6,2.5,5.6]],[126,[.7,1.7,5.4]],[127.4,[.7,1.7,5.6]],[128.2,[-.3,2.9,8.8]],[131,[-.4,2.8,8.6]],[133.4,[-.1,3.3,8.4]],[134.6,[.4,1.9,7.0]],[136.8,[.3,2.0,7.6]],[137.8,[0,2.4,8.0]],[140,[0,2.4,8.6]],[142.65,[-.4,2.5,9.0]]],[[122.3,[.9,1.75,0]],[125,[.8,1.55,0]],[126,[.9,1.05,0]],[127.4,[.8,1.1,0]],[128.2,[-.3,1.7,0]],[133.4,[-.1,1.55,0]],[134.6,[.5,1.1,0]],[136.8,[.4,1.05,0]],[137.8,[0,1.65,0]],[142.65,[-.4,1.75,0]]]);
   if(d>0){const q=Math.exp(-d*9)*.09*Math.sin(t*95);cam.position.x+=q;cam.position.y+=q}
  }}}}

// ================= 6. STACKED CHIPS  142.65 - 169.55
export function crisps(){const g=G();g.add(stage(0xd4567c,'SECRET 6 OF 6   /   THE TUBE   /   STACK NEATLY'));
 const tb=tube(),bg=bag();g.add(tb,bg);const po=potato();g.add(po);const row=Array.from({length:6},(_,i)=>{const m=chip([3,8,14,21,29,34][i],.52,[.3,.42,.34,.46,.3,.4][i]);g.add(m);return m});const rr=row.map(()=>{const m=stroke(ringPts(.72,.68),.03);g.add(m);return m});
 const knife=mesh(new THREE.BoxGeometry(.05,1.7,.9),std({color:0xdfe5ea,metalness:.4,roughness:.3}));g.add(knife);
 const dough=mesh(new THREE.SphereGeometry(.62,36,24),std({color:0xf3dba6}));g.add(dough);const press=G();press.add(mesh(new THREE.BoxGeometry(2.1,.7,1.5),M.black,0,.35,0),mesh(new THREE.CylinderGeometry(.16,.16,6,16),std({color:0xc9ced2,metalness:.4,roughness:.4}),0,3.6,0));const pt=text('PRESS',1.5,.45);pt.position.set(0,.35,.76);press.add(pt);g.add(press);const base=mesh(new THREE.BoxGeometry(2.3,.22,1.7),M.black,0,.11,0);g.add(base);
 const sds=Array.from({length:7},()=>{const m=saddle();g.add(m);return m});
 const hero=saddle(),hg=G();hg.add(hero);g.add(hg);const f=(x,z)=>(x*x-z*z*1.7)*.75;for(let k=-3;k<=3;k++){const a=[],b=[];for(let i=0;i<=24;i++){const u=i/24*2-1;const zc=k*.11,xw=.6*Math.sqrt(1-(zc/.44)**2);a.push([u*xw,f(u*xw,zc)+.006,zc]);const xc=k*.16,zw=.42*Math.sqrt(1-(xc/.62)**2);b.push([xc,f(xc,u*zw)+.006,u*zw])}const A=stroke(a,.0055),B=stroke(b,.0055);A.reveal(1);B.reveal(1);hg.add(A,B);(hg.l=hg.l||[]).push(A,B)}
 const hp=sign('HYPERBOLIC PARABOLOID',5.2);g.add(hp);const cr=crate('HEAVY',1.35);g.add(cr);
 const ht=halfTube();g.add(ht);const N=24;const st=Array.from({length:N},()=>{const m=saddle();g.add(m);return m});const zero=text('ZERO GAPS',1.5,.4,'#fff','#17130f');g.add(zero);const br=lineBox(-.86,0,.86,3.42,.035);g.add(br);const no=sign('NO CRUMBS',2.3);g.add(no);
 return{g,draw(t,man,kid,cam){kid.visible=false;[tb,bg,po,...row,...rr,knife,dough,press,base,...sds,hg,hp,cr,ht,...st,zero,br,no].forEach(o=>o.visible=false);
  if(t<147.35){
   tb.visible=true;const z=thud(t,144.6,.14);tb.position.set(1.1,drop(t,144.6,8,.45),0);sq(tb,z,1.35);tb.lid.rotation.z=0;tb.lid.position.set(0,2.2,0);bg.visible=t>145.8;const z2=thud(t,146.4,.18);bg.position.set(3.0,drop(t,146.4,8,.4),-.1);bg.scale.set(1.3*(1+z2*.4),1.3*(1-z2),1.3);bg.puff(1+.3*z2);bg.rotation.y=-.2;
   man.pose({x:-1.7,z:.9,yaw:.35,s:1.05,y:arc(t,144.6,144.9,.4),look:K(t,[[142.7,[0,0]],[144.1,[.6,1]],[144.6,[1,.2],'in'],[145.4,[1,1]],[146.1,[1,.8]],[146.5,[1,0]]]),brow:K(t,[[142.7,.6],[144.5,1],[145.5,0],[146.5,-.6]]),hl:K(t,[[142.8,L0],[143.1,[-1.1,1.2,.3],'back'],[143.6,L0],[146.4,L0],[146.8,[-.3,.75,.6]]]),hr:K(t,[[144.6,R0],[145.0,[1.25,1.4,.2],'back'],[146.2,[1.25,1.4,.2]],[146.6,[1.3,.8,.3]]])},t);
   C(cam,t,[[142.65,[-.2,2.4,9.6]],[145.2,[0,2.5,8.8]],[146.2,[.7,2.4,9.4]],[147.35,[.7,2.4,9.0]]],[[142.65,[-.2,1.5,0]],[145.2,[0,1.6,0]],[146.2,[.7,1.5,0]]]);
  }else if(t<152.8){
   const sp=K(t,[[148.65,0],[149.9,1]]);po.visible=t<150.75;po.spread(sp);po.position.set(0,1.55+drop(t,147.75,6,.3)-P(t,150.4,150.7,'in')*6,0);const S=1.35;po.scale.setScalar(S*(1-P(t,150.4,150.75)*.5));po.rotation.z=.05*Math.sin(t*2);
   knife.visible=t>148.4&&t<149.95;knife.position.set(-1.75+P(t,148.65,149.8,'lin')*3.6,2.3+Math.abs(Math.cos((t-148.65)*13))*1.1,.1);
   row.forEach((m,i)=>{const a=150.5+i*.09,k=pop(t,a);show(m,k*1.15);m.position.set((i%3-1)*2.0,2.85-Math.floor(i/3)*1.65+Math.sin(t*2+i)*.05,0);m.rotation.set(1.25,Math.sin(t+i)*.25,0);const r=rr[i];r.position.copy(m.position);r.position.z+=.5;r.quaternion.copy(cam.quaternion);r.reveal(P(t,151.45+i*.08,151.75+i*.08))});
   man.pose({x:-3.75,z:1.0,yaw:.5,s:.95,look:K(t,[[147.4,[1,.6]],[150.4,[1,.4]],[151,[1,.9]]]),brow:K(t,[[147.4,0],[150.6,1]]),hr:K(t,[[148.3,R0],[148.6,[1.25,1.2,.3],'back'],[150.4,[1.25,1.2,.3]]]),hl:K(t,[[150.4,L0],[151.2,[-1.2,1,.3],'back']])},t);
   C(cam,t,[[147.35,[-.5,2.3,9.4]],[152.8,[-.5,2.3,9.0]]],[[147.35,[-.5,1.75,0]],[152.8,[-.5,1.8,0]]]);
  }else if(t<157.15){
   base.visible=press.visible=true;const sl=155.05;const hits=[155.05,155.75,156.35];let py=3.6;for(const h of hits)py=Math.min(py,K(t,[[h-.22,3.6],[h,.36,'in'],[h+.1,.36],[h+.38,3.6]]));press.position.set(.6,py,0);base.position.x=.6;
   dough.visible=t>153.6&&t<sl;dough.position.set(.6,.82+drop(t,154.15,5,.4),0);const z=thud(t,154.15,.25);dough.scale.set(1+z*.5,(1-z)*Math.min(1,Math.max(.1,(py-.2)/1.25)),1+z*.5);
   sds.forEach((m,i)=>{const n=[0,1,1,1,2,2,2][i],h=hits[n];if(i>4&&0)return;const a=h+.12+(i%3)*.05,k=P(t,a,a+.5,'lin');m.visible=t>h+.05;const tx=[2.6,3.3,2.5,3.4,2.9,3.9,2.0][i],ty=[.85,1.4,1.95,2.5,3.0,1.95,2.75][i];m.position.set(lerp(.6,tx,ease.out(k)),lerp(.5,ty,ease.out(k))+arc(t,a,a+.5,.6)+Math.sin(t*2+i)*.04,.4);m.rotation.set(.5,t*.9+i*.0,0);m.scale.setScalar(1.15)});
   man.pose({x:-2.3,z:.9,yaw:.45,s:1,y:hits.reduce((q,h)=>q+arc(t,h,h+.25,.25),0),look:K(t,[[152.8,[1,.6]],[154.2,[1,-.2]],[154.8,[1,.8]],[155.05,[1,0],'in'],[156,[1,.6]]]),brow:K(t,[[152.8,.3],[155,.3],[155.1,1]]),hr:K(t,[[154.4,R0],[154.7,[1.2,1.6,.2],'back'],[155.05,[1.2,.5,.3],'in'],[155.5,[1.2,1.6,.2]],[155.75,[1.2,.5,.3],'in'],[156.1,[1.2,1.6,.2]],[156.35,[1.2,.5,.3],'in'],[156.9,R0]])},t);
   const q=hits.reduce((q,h)=>q+(t>h?Math.exp(-(t-h)*14)*.05:0),0)*Math.sin(t*95);C(cam,t,[[152.8,[.3,2.5,9.2]],[157.15,[.4,2.5,8.8]]],[[152.8,[.3,1.55,0]],[157.15,[.5,1.65,0]]]);cam.position.y+=q;
  }else if(t<162.85){
   hg.visible=true;const S=3.0;const dn=P(t,159.0,159.5);hg.scale.setScalar(S);hg.position.set(.7,lerp(2.2+Math.sin(t*1.6)*.06,.76,dn),0);hg.rotation.set(lerp(.42,0,dn),lerp((t-157.15)*1.5,2.9+.24,dn),0);hg.l.forEach((m,i)=>m.reveal(P(t,157.25+i*.05,157.8+i*.05)));
   const hk=P(t,157.75,158.05,'back')*(1-P(t,159.0,159.25,'in'));hp.visible=t>157.7&&t<159.25;hp.position.set(.7,0,1.9);hp.rotation.set(-H*(1-hk),0,0);hp.scale.setScalar(.8);
   const j=P(t,159.7,160.2,'lin'),L=161.7;cr.visible=t>161.2;cr.position.set(.7,.76+drop(t,L,6,.42),0);const fl=t>L?thud(t,L,.05):0;hg.scale.set(S,S*(1-fl),S);
   const h2=P(t,161.0,161.35,'lin');const on={x:lerp(-2.4,.7,j),y:lerp(0,.76,j)+arc(t,159.7,160.2,1.6),z:lerp(1.0,0,j)};const off={x:lerp(on.x,-2.5,h2),y:lerp(on.y,0,h2)+arc(t,161.0,161.35,1.2),z:lerp(on.z,1.0,h2)};const bnc=t>160.2&&t<161?Math.abs(Math.sin((t-160.2)*7.8))*.3:0;
   man.pose({...(t<161?on:off),yaw:t<161?lerp(.45,0,j):.4*h2,y:(t<161?on.y:off.y)+bnc,s:.95,look:K(t,[[157.2,[1,.5]],[159.4,[1,-.2]],[160.2,[0,-.8]],[161,[0,0]],[161.4,[1,1]],[161.7,[1,.2],'in']]),brow:K(t,[[157.2,.4],[158,1],[159.5,0],[160.3,1]]),hl:K(t,[[159.7,L0],[160.2,[-1.2,1.0,.2],'back'],[161,[-1.2,1,.2]],[161.8,L0],[162.1,[-1.1,1.45,.2],'back']]),hr:K(t,[[157.2,[1.25,1.2,.2]],[159.4,R0],[160.2,[1.2,1.0,.2],'back'],[161.6,R0],[162.1,[1.1,1.45,.2],'back']])},t);
   C(cam,t,[[157.15,[.3,2.8,8.8]],[159,[.3,2.8,8.4]],[160,[.2,2.4,8.6]],[162.85,[.1,2.3,8.6]]],[[157.15,[.3,1.8,0]],[159,[.3,1.45,0]],[160,[.1,1.45,0]],[162.85,[0,1.4,0]]]);
  }else{
   ht.visible=true;ht.position.set(.8,0,0);const lk=P(t,168.35,168.8,'in');ht.lid.position.set(0,3.42+(1-lk)*(t>168.2?3:0)+0,0);ht.lid.visible=t>168.3;const S=1.08;
   st.forEach((m,i)=>{const a=163.75+i*.085,k=P(t,a-.3,a,'in');m.visible=t>a-.3;m.scale.setScalar(S);m.position.set(.8,.42+i*.122+(1-k)*5,0);m.rotation.set(0,H*.0+.0,(1-k)*.4)});
   br.position.set(.8,.06,.75);br.reveal(P(t,166.1,166.8),P(t,167.7,168,'in'));show(zero,pop(t,166.3,167.7));zero.position.set(.8,1.85,.95);
   const nk=P(t,167.75,168.0,'back');no.visible=t>167.7;no.position.set(3.1,0,.8);no.rotation.set(-H*(1-nk),-.25,0);
   man.pose({x:-1.5,z:.9,yaw:.4,s:1.05,y:arc(t,168.8,169.1,.35),lean:K(t,[[167.3,0],[167.7,.3],[168.2,.3],[168.5,0]]),look:K(t,[[162.9,[1,.9]],[164,[1,-.3]],[165.8,[1,.8]],[167.2,[1,.4]],[167.7,[1,-1]],[168.3,[1,.9]],[168.9,[.6,.4]]]),brow:K(t,[[162.9,.6],[166,1],[167.6,-.3],[168.4,1]]),hr:K(t,[[163,[1.2,1.4,.2]],[165.8,[1.2,1.4,.2]],[166.2,[1.3,1.0,.2]],[167.4,[1.3,1.0,.2]],[167.8,[.9,.35,.6]],[168.8,[1.15,1.4,.2],'back']]),hl:K(t,[[168.6,L0],[168.9,[-1.1,1.4,.2],'back']])},t);
   C(cam,t,[[162.85,[.4,2.6,9.0]],[165.8,[.5,2.6,8.4]],[167.2,[.6,2.5,8.2]],[167.9,[.5,1.8,7.4]],[168.6,[.5,2.4,8.8]],[169.55,[.5,2.4,8.8]]],[[162.85,[.3,1.8,0]],[167.2,[.5,1.75,0]],[167.9,[.5,1.1,0]],[168.6,[.5,1.7,0]]]);
  }}}}

// ================= 7. THE BOX UNFOLDS  169.55 - 179
export function finale(END){const g=G();g.add(stage(0x17897f,'WHY MINUTES DAILY   /   SIX SECRETS   /   FOLD HERE'));
 const cb=crossBox(1.9);g.add(cb);const it=[[pizzaBox(3),.44],[bag(),.6],[can(),.72],[juice(),.68],[bottle(),.58],[tube(),.6]];it.forEach(i=>g.add(i[0]));const sg=sign('COMMENT!',2.3);g.add(sg);const tail=text('▼',.5,.4,'#c8935a');g.add(tail);
 const Z=.6;return{g,draw(t,man,kid,cam){kid.visible=false;const open=P(t,169.95,170.55,'bounce'),cl=P(t,176.85,177.45,'io');const k=1-open*(1-cl);cb.fold(k);cb.position.set(0,.03+thud(t,169.7,0),Z);
  it.forEach(([o,s],i)=>{const a=170.75+i*.13;const kk=pop(t,a,176.45+i*.04);show(o,kk*s);const c=cb.centers[i];const hop=Math.max(0,Math.sin((t-172.6)*4.2-i*.9))*.22*(t>172.6&&t<176.3?1:0);o.position.set(c[0],.06+hop+arc(t,a,a+.3,.5),c[1]+Z);o.rotation.y=(i==0?0:-.15)+(t>172?Math.sin(t*2+i)*.15:0)});
  // Barcode Man in front, then back to being a barcode on the box
  const S=1.9;const j=P(t,177.45,178.05,'lin');const o={x:-3.4,z:1.9,yaw:.35,s:1.05};let mo;const face=S/2+Z+TH/2+.05;const s2=1.05;
  const q=K(t,[[174.75,0],[175.25,1,'lin'],[176.1,1],[176.6,0,'lin']]);const sk=P(t,172.55,172.85,'back')*(1-P(t,174.5,174.75,'in'));
  if(t<177.45)mo={...o,y:arc(t,170.55,170.9,.5),q,look:K(t,[[169.6,[1,0]],[170.6,[1,.1]],[171.6,[1,.4]],[172.3,[0,0]],[174.6,[0,0]],[175,[0,1]],[176.4,[0,.2]],[176.9,[1,0]]]),brow:K(t,[[169.6,.3],[170.1,1],[172,.4],[174.8,1]]),hl:K(t,[[172.4,L0],[172.75,[-1.0,1.75,.25],'back'],[174.5,[-1.0,1.75,.25]],[174.9,[-1.2,.9,.3]],[176.6,L0]]),hr:K(t,[[170.6,R0],[171,[1.3,1.0,.3],'back'],[172.2,[1.3,1,.3]],[172.75,[1.0,1.75,.25],'back'],[174.5,[1,1.75,.25]],[174.9,[1.2,.9,.3]],[176.6,R0]])};
  else mo={x:lerp(o.x,0,j),z:lerp(o.z,face,j),y:lerp(0,.36,j)+arc(t,177.45,178.05,.75),yaw:lerp(.35,0,j),s:lerp(1.05,s2,j),limb:1-P(t,177.8,178.05),eye:1-P(t,178.35,178.5),talk:0,look:[0,0],brow:.4,sq:0};
  man.pose(mo,t);sg.visible=t>172.5&&t<174.75;sg.position.set(-3.4,man.top(o)+.35+Math.sin(t*3)*.03,2.0);sg.scale.set(Math.max(.01,sk),Math.max(.01,sk),1);sg.rotation.y=.12;tail.visible=false;
  C(cam,t,[[169.55,[0,2.6,9.6]],[170.1,[0,3.4,10.2]],[171,[-.8,8.6,9.8]],[172.4,[-.9,8.2,9.6]],[176.4,[-.9,8.0,9.4]],[177.6,[-.6,2.6,9.6]],[178.1,[0,1.4,5.2]],[END,[0,1.2,4.6]]],[[169.55,[0,1.1,.4]],[171,[-.75,.35,.15]],[176.4,[-.75,.35,.2]],[177.6,[-.5,1.5,.6]],[178.1,[0,1.0,1]]]);
 }}}
