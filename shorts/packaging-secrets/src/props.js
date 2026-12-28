import {THREE,TH,M,panel,mesh,std,canvasTex,printPlane,font,rnd,stroke,clamp,kraftT} from './lib.js';
const G=()=>new THREE.Group();const H=Math.PI/2;
const pizzaPrint=(g,w,h)=>{g.fillStyle='#d8371f';g.strokeStyle='#d8371f';g.textAlign='center';g.textBaseline='alphabetic';
 g.font=font(330);g.fillText('PIZZA',w/2,h*.62);g.lineWidth=16;g.strokeRect(30,30,w-60,h-60);
 g.font=font(74);g.fillText('ROUND FOOD · SQUARE BOX',w/2,h*.79);
 for(let k=-2;k<=2;k++){g.beginPath();const x=w/2+k*120,y=h*.14;g.moveTo(x-34,y);g.lineTo(x+34,y);g.lineTo(x,y+78);g.closePath();g.fill()}};
export function pizzaBox(S=3,h=.46){const flip=G(),g=G();flip.add(g);const W=S+TH*2.4,hl=h*.92;
 const base=panel(S,S);g.add(base);
 const hinge=(par,x,z)=>{const q=G();q.position.set(x,0,z);par.add(q);return q};
 const add=(q,m,x,z)=>{m.position.set(x,0,z);q.add(m);return m};
 const r=hinge(g,S/2,0);add(r,panel(h,S-.06),h/2,0);const l=hinge(g,-S/2,0);add(l,panel(h,S-.06),-h/2,0);
 const f=hinge(g,0,S/2);add(f,panel(S-.06,h),0,h/2);const b=hinge(g,0,-S/2);add(b,panel(W,h),0,-h/2);
 const lid=hinge(b,0,-h);const LP=add(lid,panel(W,S+TH),0,-(S+TH)/2);
 const lf=hinge(lid,0,-(S+TH));add(lf,panel(W-.08,hl),0,-hl/2);
 const lr=hinge(lid,W/2,-(S+TH)/2);add(lr,panel(hl,S-.08),hl/2,0);const ll=hinge(lid,-W/2,-(S+TH)/2);add(ll,panel(hl,S-.08),-hl/2,0);
 const pw=S*.86;const pr=printPlane(pw,pw,1024,1024,pizzaPrint);pr.rotation.x=H;pr.position.set(0,-TH/2-.004,-(S+TH)/2);lid.add(pr);
 // crease lines, visible on the flat sheet (outside)
 const cr=G();g.add(cr);const cm=std({color:0x7a4c22});const dash=(x,z,len,ax)=>{for(let i=0;i<len/.2;i++){const o=-len/2+.1+i*.2;const m=mesh(new THREE.BoxGeometry(ax?.11:.025,TH+.012,ax?.025:.11),cm,x+(ax?o:0),0,z+(ax?0:o));m.castShadow=false;cr.add(m)}};
 dash(S/2,0,S);dash(-S/2,0,S);dash(0,S/2,S,1);dash(0,-S/2,S,1);dash(0,-S/2-h,S,1);dash(0,-S/2-h-S,S,1);dash(W/2,-S/2-h-S/2,S);dash(-W/2,-S/2-h-S/2,S);
 const cz=-(S+hl)/2;
 // w: walls 0..1, o: lid 0 flat .. 1 closed, fl: lid flaps, c: 1 = pivot at sheet centre, 0 = pivot at base
 flip.fold=(w,o,fl=w,c=0)=>{r.rotation.z=w*H;l.rotation.z=-w*H;f.rotation.x=-w*H;b.rotation.x=w*H;lid.rotation.x=o*H;lf.rotation.x=fl*H;lr.rotation.z=fl*H;ll.rotation.z=-fl*H;g.position.z=-cz*c;cr.visible=w<.02};
 flip.print=k=>{pr.visible=k>.002;pr.scale.x=Math.max(k,.001);pr.position.x=-pw/2*(1-k);pr.userData.tx.repeat.x=k};
 flip.fold(1,1);flip.print(1);flip.cz=cz;return flip}
export const OPEN=-.12;

export function flatSheet(S=3){const m=mesh(new THREE.BoxGeometry(S+.9,TH,S*2+.9),[M.edge,M.edge,M.out,M.inn,M.edge,M.edge]);return m}

export function pizza(R=1.36){const g=G();g.slices=[];const crust=std({color:0xd98f3e}),cheese=std({color:0xffcf4f,roughness:.55}),sauce=std({color:0xc93a1c}),pep=std({color:0xb3261a,roughness:.55}),pepr=std({color:0x8c1b12}),leaf=std({color:0x3f8f3a});
 for(let i=0;i<8;i++){const s=G(),a=H/4*1; // half-angle 22.5deg
  const wedge=(r,h,mat,y)=>{const sh=new THREE.Shape();sh.moveTo(0,0);for(let k=0;k<=10;k++){const q=-a+.012+k/10*(2*a-.024);sh.lineTo(Math.cos(q)*r,Math.sin(q)*r)}sh.closePath();
   const m=mesh(new THREE.ExtrudeGeometry(sh,{depth:h,bevelEnabled:false}),mat);m.rotation.x=-H;m.position.y=y;return m};
  s.add(wedge(R*.97,.07,crust,0),wedge(R*.9,.03,sauce,.07),wedge(R*.85,.035,cheese,.09));
  const c=[];for(let k=0;k<=8;k++){const q=-a+k/8*2*a;c.push(new THREE.Vector3(Math.cos(q)*R*.93,.1,-Math.sin(q)*R*.93))}
  const cm=mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(c),12,.095,8),crust);s.add(cm);
  [[.62,.13],[.6,-.17],[.33,0]].forEach(([r,q],k)=>{if((i+k)%4==3)return;const p=mesh(new THREE.CylinderGeometry(.125,.125,.03,20),pep,Math.cos(q*1.4)*r*R,.135,-Math.sin(q*1.4)*r*R);s.add(p);
   const e=mesh(new THREE.TorusGeometry(.12,.015,6,20),pepr,p.position.x,.15,p.position.z);e.rotation.x=H;s.add(e)});
  const lf=mesh(new THREE.SphereGeometry(.06,8,6),leaf,R*.47,.14,(rnd(i+3)-.5)*.35);lf.scale.set(1.4,.25,.7);lf.rotation.y=rnd(i)*6;s.add(lf);
  s.userData.a=i*H/2+H/2;s.rotation.y=s.userData.a;g.add(s);g.slices.push(s)}
 g.spread=d=>g.slices.forEach(s=>s.position.set(Math.cos(s.userData.a)*d,0,-Math.sin(s.userData.a)*d));return g}

const label=(txt,bg,fg,sub,fs=165)=>{const T=canvasTex(1024,512,(g,w,h)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';g.font=font(fs);
 for(const x of [w*.25,w*.75]){g.fillText(txt,x,h*.47);g.font=font(48);g.fillText(sub,x,h*.72);g.font=font(fs)}g.fillRect(0,20,w,14);g.fillRect(0,h-34,w,14)});T.wrapS=1000;T.offset.x=.25;return T};
const lathe=(pts,mat)=>mesh(new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(...p)),48),mat);
export function can(){const g=G();const al=std({color:0xd5d9dc,metalness:.55,roughness:.35});
 g.add(lathe([[0,.14],[.2,.1],[.34,0],[.4,.02],[.5,.14]],al),mesh(new THREE.CylinderGeometry(.5,.5,1.3,48,1,true),std({map:label('SODA','#2553c7','#fff','FIZZY'),roughness:.4}),0,.79,0),lathe([[.5,1.44],[.41,1.56],[.41,1.6],[.38,1.6],[.36,1.54],[0,1.54]],al));
 const tab=mesh(new THREE.TorusGeometry(.09,.025,6,16),al,0,1.57,.08);tab.rotation.x=H;g.add(tab);return g}
export function tube(){const g=G();g.add(mesh(new THREE.CylinderGeometry(.43,.43,2.1,48),std({map:label('CRISPS','#1d8a57','#ffe9a8','STACKED IN A TUBE',128),roughness:.55}),0,1.1,0),mesh(new THREE.CylinderGeometry(.46,.46,.14,48),std({color:0xfff3d6,roughness:.5}),0,2.2,0),mesh(new THREE.CylinderGeometry(.45,.45,.07,48),M.black,0,.035,0));g.lid=g.children[1];return g}
export function saddle(){const n=26,geo=new THREE.PlaneGeometry(1,1,n,n),p=geo.attributes.position;for(let i=0;i<p.count;i++){let u=p.getX(i)*2,v=p.getY(i)*2;const x=u*Math.sqrt(1-v*v/2)*.62,z=v*Math.sqrt(1-u*u/2)*.44;p.setXYZ(i,x,(x*x-z*z*1.7)*.75,z)}geo.computeVertexNormals();
 return mesh(geo,std({color:0xf4c04e,side:2,roughness:.7,emissive:0x9a6a18,emissiveIntensity:.95}))}
export function juice(){const g=G();const t=canvasTex(512,768,(c,w,h)=>{c.fillStyle='#ff9d1e';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font=font(190);c.textAlign='center';c.fillText('JUICE',w/2,250);c.beginPath();c.arc(w/2,500,130,0,7);c.fillStyle='#ffd23d';c.fill();c.strokeStyle='#fff';c.lineWidth=10;for(let i=0;i<8;i++){c.beginPath();c.moveTo(w/2,500);c.lineTo(w/2+Math.cos(i*.785)*118,500+Math.sin(i*.785)*118);c.stroke()}});
 const m=std({map:t,roughness:.5});const bx=mesh(new THREE.BoxGeometry(.95,1.45,.6,1,16,1),m,0,.725,0);g.add(bx);const o0=bx.geometry.attributes.position.array.slice();g.ears=[];
 g.pinch=k=>{const p=bx.geometry.attributes.position;for(let i=0;i<p.count;i++)p.setX(i,o0[i*3]*(1-.42*k*Math.exp(-Math.pow(o0[i*3+1]*2.6,2))));p.needsUpdate=true;bx.geometry.computeVertexNormals()};
 const sh=new THREE.Shape();sh.moveTo(0,.3);sh.lineTo(.36,0);sh.lineTo(0,-.3);
 for(const s of [-1,1]){const e=mesh(new THREE.ExtrudeGeometry(sh,{depth:.03,bevelEnabled:false}),std({color:0xffe0ad}));const q=G();q.position.set(.475*s,1.43,0);e.rotation.set(-H,0,s>0?0:Math.PI);q.add(e);q.rotation.z=-.25*s;q.userData.s=s;g.ears.push(q);g.add(q)}
 g.ear=k=>g.ears.forEach(q=>q.rotation.z=-q.userData.s*(1.2-1.2*k));
 const st=mesh(new THREE.CylinderGeometry(.045,.045,.6,12),M.white,.22,1.7,0);g.add(st);const st2=mesh(new THREE.CylinderGeometry(.045,.045,.32,12),M.white,.33,2.06,0);st2.rotation.z=-.9;g.add(st2);return g}
export function bottle(){const g=G();const b=std({color:0x8fd6ea,roughness:.15,transparent:true,opacity:.82});
 g.add(lathe([[0,.06],[.34,0],[.44,.1],[.44,.55],[.38,.7],[.44,.85],[.44,1.35],[.3,1.75],[.17,1.95],[.17,2.05]],b),mesh(new THREE.CylinderGeometry(.452,.452,.42,40,1,true),std({map:label('WATER','#fff','#e2472f','STILL')}),0,1.1,0));
 const sh=new THREE.Shape();for(let i=0;i<=120;i++){const a=i/120*Math.PI*2,r=.225+(i%5<2?.022:0);sh[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}
 const cap=mesh(new THREE.ExtrudeGeometry(sh,{depth:.24,bevelEnabled:false}),std({color:0xe2472f,roughness:.45}),0,2.08,0);cap.rotation.x=-H;g.add(cap,mesh(new THREE.CylinderGeometry(.235,.235,.05,40),std({color:0xe2472f,roughness:.45}),0,2.02,0));return g}
export function bag(){const g=G();const n=28,W=1.55,Hh=2.1;const tx=canvasTex(768,1024,(c,w,h)=>{c.fillStyle='#f2b81f';c.fillRect(0,0,w,h);c.fillStyle='#e2472f';c.beginPath();c.ellipse(w/2,h*.4,w*.4,h*.17,-.12,0,7);c.fill();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font=font(230);c.fillText('CHIPS',w/2,h*.41);c.fillStyle='#17130f';c.font=font(66);c.fillText('50% CRUNCH · 50% ?',w/2,h*.68);
  c.fillStyle='rgba(0,0,0,.18)';for(let x=0;x<w;x+=18){c.fillRect(x,0,7,46);c.fillRect(x,h-46,7,46)}});
 const mat=std({map:tx,roughness:.35,metalness:.1,side:2});const fm=mat.clone();fm.transparent=true;g.front=fm;const ms=[1,-1].map(s=>{const m=mesh(new THREE.PlaneGeometry(W,Hh,n,n),s>0?fm:std({color:0xc9d2d8,metalness:.25,roughness:.4,side:2}));m.userData.s=s;g.add(m);return m});
 g.puff=(k,op=0)=>{for(const m of ms){const p=m.geometry.attributes.position;for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const u=i/n*2-1,v=1-j/n*2,e=clamp((1-Math.abs(v)-.06)/.94);const d=Math.pow(1-Math.pow(Math.abs(u),2.4),.6)*Math.pow(Math.sin(e*H),.7)||0;
   const wr=.025*Math.sin(u*17+v*3)*(1-e)*Math.min(1,e*8);p.setXYZ(j*(n+1)+i,u*W/2*(1-.1*k*Math.sin(e*H)),v*Hh/2+Hh/2,m.userData.s*(Math.max(d*.42*k,op*.34*(1-u*u)*clamp((v-.1)/.8))+wr))}p.needsUpdate=true;m.geometry.computeVertexNormals()}};
 g.puff(1);return g}
export function ribbon(R=1.5,h=.46){const n=64,geo=new THREE.PlaneGeometry(1,1,n,1),m=mesh(geo,std({map:kraftT,side:2}));
 m.curl=c=>{const p=geo.attributes.position,L=2*Math.PI*R;for(let i=0;i<=n;i++){const s=(i/n-.5)*L,k=Math.max(c,.001)/R,a=s*k;const x=Math.sin(a)/k,z=-(1-Math.cos(a))/k+R*c;for(let j=0;j<2;j++)p.setXYZ(j*(n+1)+i,x,(1-j)*h,z)}p.needsUpdate=true;geo.computeVertexNormals()};m.curl(1);return m}
export const disc=(R=1.5)=>mesh(new THREE.CylinderGeometry(R,R,TH,56),[std({color:0x9a6a38}),M.out,M.inn]);
export function roundBox(){const g=G();g.add(mesh(new THREE.CylinderGeometry(1.45,1.45,.42,56),M.out,0,.21,0),mesh(new THREE.CylinderGeometry(1.52,1.52,.2,56),[std({color:0xb98149}),M.out,M.out],0,.38,0));return g}
export function sign(txt,w=2.9){const g=G();const p=mesh(new THREE.BoxGeometry(w,1.15,TH),[M.edge,M.edge,M.edge,M.edge,M.out,M.out],0,.6,0);const q=printPlane(w*.92,1.0,1024,Math.round(1024/(w*.92)),(c,W,Hh)=>{c.fillStyle='#17130f';c.textAlign='center';c.textBaseline='middle';c.font=font(320);const m=c.measureText(txt).width;c.font=font(Math.min(330,320*W*.96/m));c.fillText(txt,W/2,Hh*.54)});q.position.set(0,.6,TH/2+.005);g.add(p,q);return g}
export function stage(col,marks){const g=G();const pts=[[-14,13],[-14,3]];const pr=[];// ground + curved wall
 for(let i=0;i<=16;i++){const a=i/16*H;pr.push([-10-4*Math.sin(H-a)+0, 4-4*Math.cos(H-a)])}
 const prof=[[ -14,16],...pr,[24,0]];const v=[],idx=[],uv=[];prof.forEach(([z,y],i)=>{v.push(-45,y,z,45,y,z);uv.push(0,i,1,i);if(i){const k=i*2;idx.push(k-2,k,k-1,k-1,k,k+1)}});
 const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(v,3));geo.setIndex(idx);geo.computeVertexNormals();
 const m=new THREE.Mesh(geo,std({color:col,roughness:.95,side:2}));m.receiveShadow=true;g.add(m);
 const pp=printPlane(17,8.5,2048,1024,(c,w,h)=>{c.strokeStyle=c.fillStyle='rgba(255,255,255,.2)';c.lineWidth=4;c.setLineDash([26,18]);c.strokeRect(60,60,w-120,h-120);c.setLineDash([]);
  for(const [x,y] of [[130,130],[w-130,130],[130,h-130],[w-130,h-130]]){c.beginPath();c.arc(x,y,26,0,7);c.moveTo(x-44,y);c.lineTo(x+44,y);c.moveTo(x,y-44);c.lineTo(x,y+44);c.stroke()}
  c.font=font(58);c.textAlign='center';c.fillText(marks,w/2,h-112)});pp.rotation.x=-H;pp.position.set(0,.006,.2);g.add(pp);return g}
