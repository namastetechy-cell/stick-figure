import * as THREE from 'three';
export {THREE};
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const E={lin:x=>x,io:x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,out:x=>1-Math.pow(1-x,3),in:x=>x*x*x,
 back:x=>1+2.4*Math.pow(x-1,3)+1.4*Math.pow(x-1,2),hold:()=>0,
 bounce:x=>{const n=7.5625,d=2.75;if(x<1/d)return n*x*x;if(x<2/d)return n*(x-=1.5/d)*x+.75;if(x<2.5/d)return n*(x-=2.25/d)*x+.9375;return n*(x-=2.625/d)*x+.984375}};
export const ease=E;
export const lerp=(a,b,k)=>Array.isArray(a)?a.map((v,i)=>v+(b[i]-v)*k):a+(b-a)*k;
// keys: [[time,value,easeIntoThisKey]]
export function K(t,ks){if(t<=ks[0][0])return ks[0][1];for(let i=1;i<ks.length;i++)if(t<ks[i][0]){const a=ks[i-1],b=ks[i];return lerp(a[1],b[1],E[b[2]||'io']((t-a[0])/(b[0]-a[0])))}return ks[ks.length-1][1]}
export const P=(t,a,b,e='io')=>E[e](clamp((t-a)/(b-a)));
export const arc=(t,a,b,h)=>{const k=clamp((t-a)/(b-a));return 4*h*k*(1-k)};
export const rnd=s=>{let x=Math.sin(s*127.1+31.7)*43758.5453;return x-Math.floor(x)};
// decaying squash after an impact
export const thud=(t,t0,a=.25)=>t<t0?0:a*Math.exp(-(t-t0)*9)*Math.cos((t-t0)*26);

const redraws=[];export const redrawAll=()=>redraws.forEach(f=>f());
export function canvasTex(w,h,draw,rep){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
 const tx=new THREE.CanvasTexture(c);tx.colorSpace=THREE.SRGBColorSpace;tx.anisotropy=8;
 const f=()=>{g.clearRect(0,0,w,h);draw(g,w,h);tx.needsUpdate=true};f();redraws.push(f);
 if(rep){tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(...rep)}return tx}
export const STENCIL='900 {}px "BSS", "Inter Black", sans-serif';
export const font=(px,f='BSS')=>f==='BSS'?`900 ${px}px BSS`:`700 ${px}px JBM`;

function grain(g,w,h,base,amt,fib,seed=1){g.fillStyle=base;g.fillRect(0,0,w,h);
 for(let i=0;i<fib;i++){const x=rnd(i+seed)*w,y=rnd(i*1.7+seed+9)*h,l=4+rnd(i*2.3)*22,a=(rnd(i*3.1)-.5)*.9;
  g.strokeStyle=rnd(i*4.7)>.5?`rgba(255,240,210,${amt})`:`rgba(70,35,10,${amt})`;g.lineWidth=.6+rnd(i*5.3)*1.1;
  g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}}
export const kraftT=canvasTex(512,512,(g,w,h)=>{grain(g,w,h,'#c8935a',.13,2200);
 for(let x=0;x<w;x+=16){g.fillStyle='rgba(80,40,10,.035)';g.fillRect(x,0,7,h)}});
export const kraftInT=canvasTex(512,512,(g,w,h)=>grain(g,w,h,'#e0b983',.1,1800,5));
const edgeT=canvasTex(512,32,(g,w,h)=>{g.fillStyle='#7d5128';g.fillRect(0,0,w,h);g.strokeStyle='#e2ba84';g.lineWidth=5;g.beginPath();
 for(let x=0;x<=w;x+=2)g.lineTo(x,h/2+Math.sin(x/w*Math.PI*2*16)*9);g.stroke();g.fillStyle='#d3a368';g.fillRect(0,0,w,5);g.fillRect(0,h-5,w,5)});
export const std=(o)=>new THREE.MeshStandardMaterial({roughness:.85,metalness:0,...o});
export const M={out:std({map:kraftT}),inn:std({map:kraftInT}),edge:std({map:edgeT}),black:std({color:0x17130f,roughness:.6}),white:std({color:0xfffaf0}),
 red:std({color:0xe2472f}),line:new THREE.MeshBasicMaterial({color:0xffffff})};
export function mesh(geo,mat,x=0,y=0,z=0){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;return m}
export const TH=.05;
// flat cardboard panel; +y is the inside
export const panel=(w,d)=>mesh(new THREE.BoxGeometry(w,TH,d),[M.edge,M.edge,M.inn,M.out,M.edge,M.edge]);
export function printPlane(w,h,tw,th,draw){const tx=canvasTex(tw,th,draw);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map:tx,transparent:true,roughness:.8,polygonOffset:true,polygonOffsetFactor:-2}));m.receiveShadow=true;m.userData.tx=tx;return m}
// hand-drawn line that draws itself
export function stroke(pts,r=.035,color=0xffffff,closed=false){const c=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p)),closed,'catmullrom',.02);
 const geo=new THREE.TubeGeometry(c,160,r,6,closed),n=geo.index.count;const m=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color}));
 m.reveal=(a,b=0)=>{const s=Math.floor(clamp(b)*160)*36,e=Math.floor(clamp(a)*160)*36;geo.setDrawRange(s,Math.max(0,e-s));m.visible=e>s};return m}
export const ringPts=(r,ry=r,over=.35)=>Array.from({length:44},(_,i)=>{const a=1.9+i/43*(Math.PI*2+over),k=1+.05*i/43;return[Math.cos(a)*r*k,Math.sin(a)*ry*k,0]});
