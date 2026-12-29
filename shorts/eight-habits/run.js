// Side-view run. Ankle paths are planted by IK: during stance the foot moves back at exactly ground speed.
const CYC=2/3,STANCE=.36,REACH=[115,-195],RUNV=(REACH[0]-REACH[1])/STANCE/CYC; // units per second
const smoothPath=P=>{const m=P.length;let d=`M${n(P[0][0])},${n(P[0][1])}`;for(let i=0;i<m;i++){const a=P[(i+m-1)%m],b=P[i],c=P[(i+1)%m],e=P[(i+2)%m];d+=`C${n(b[0]+(c[0]-a[0])/6)},${n(b[1]+(c[1]-a[1])/6)} ${n(c[0]-(e[0]-b[0])/6)},${n(c[1]-(e[1]-b[1])/6)} ${n(c[0])},${n(c[1])}`}return d+'Z'};
const SW=[[.36,-195,-92,46],[.48,-222,-205,84],[.62,-92,-268,66],[.78,92,-212,14],[.9,158,-112,-14],[1,115,-48,-8]];
function ankle(p){p=((p%1)+1)%1;if(p<STANCE){const u=p/STANCE,l=Math.max(0,(u-.55)/.45),e=l*l*(3-2*l);return[REACH[0]+(REACH[1]-REACH[0])*u,-44-48*e-4*Math.max(0,1-u*8),46*e-8*Math.max(0,1-u*6)]}
 let i=0;while(p>SW[i+1][0])i++;const A=SW[Math.max(0,i-1)],B=SW[i],C=SW[i+1],E=SW[Math.min(SW.length-1,i+2)],u=(p-B[0])/(C[0]-B[0]),h1=C[0]-B[0];
 return[1,2,3].map(k=>{const mb=i?(C[k]-A[k])/(C[0]-A[0]):(k===1?(REACH[1]-REACH[0])/STANCE:(C[k]-B[k])/h1),mc=i+2<SW.length?(E[k]-B[k])/(E[0]-B[0]):(k===1?(REACH[1]-REACH[0])/STANCE:(C[k]-B[k])/h1*.6),u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*B[k]+(u3-2*u2+u)*h1*mb+(-2*u3+3*u2)*C[k]+(u3-u2)*h1*mc})}
function knee(H,A,a=180,b=184){let dx=A[0]-H[0],dy=A[1]-H[1],d=Math.min(Math.hypot(dx,dy),a+b-.5);const t=Math.atan2(dy,dx),q=Math.acos((a*a+d*d-b*b)/(2*a*d));return[H[0]+Math.cos(t-q)*a,H[1]+Math.sin(t-q)*a]}
function runner(parent,o){const g=h('g',{transform:`translate(${o.x},${o.y}) scale(${o.s})`},parent),D=h('defs',{},g),id='rn';cel(D,id,'#ffe0ae','#2a0f45');
 const c=CH.leo,skin=c.skin,top='#3f7f6b',leg='#2f4672',p=o.t/CYC,w=2*Math.PI,py=-374-12*Math.cos(w*(p-.43)*2),lean=12+1.5*Math.sin(w*p*2),dk=(e,q=.3)=>{};
 const G=far=>{const q=h('g',{filter:`url(#${id})`},g);return q},far=(q,d)=>h('path',{d,fill:'#1c0b38',opacity:.34},q);
 const up=h('g',{transform:`translate(0,${n(py)}) rotate(${n(lean)})`});
 const legd=(ph,isFar)=>{const A=ankle(ph),H=[isFar?6:-4,py],K=knee(H,A),q=G(),f=h('g',{transform:`translate(${n(A[0])},${n(A[1])}) rotate(${n(A[2])})`},q);
  h('path',{d:'M-27,-16C-36,4 -38,24 -34,38H74C82,26 70,12 50,6C34,2 26,-6 22,-16Z',fill:'#fff6e6'},f);h('path',{d:'M-36,30H77C80,42 76,46 70,46H-32C-37,44 -38,36 -36,30Z',fill:'#ff5a4d'},f);h('path',{d:'M26,-2l12,12M38,3l11,11',stroke:'#ff7a3d','stroke-width':4.5,'stroke-linecap':'round'},f);
  const L=limb(H,K,A,[[0,58],[.2,57],[.48,43],[.7,40],[1,34]],1);h('path',{d:L,fill:leg},q);h('path',{d:limb([H[0]-6,H[1]+30],[K[0]-6,K[1]],[A[0]-3,A[1]-6],[[0,1.8],[1,1.8]],1),fill:'#1f3156'},q);if(isFar){far(q,L);h('path',{d:'M-36,-16H80V46H-36Z',fill:'#1c0b38',opacity:0},f)}};
 const arm=(ph,isFar)=>{const sw=-Math.cos(w*(ph-.8)),a=(4+46*sw)/57.3,b=(4+46*sw+84+16*sw)/57.3,Sx=isFar?14:-10,Sy=-246,E=[Sx+Math.sin(a)*128,Sy+Math.cos(a)*128],W=[E[0]+Math.sin(b)*112,E[1]+Math.cos(b)*112],wr=h('g',{transform:`translate(0,${n(py)}) rotate(${n(lean)})`},g),q=h('g',{filter:`url(#${id})`},wr);
  const L=limb([Sx,Sy],E,W,ARM,1.02);hand(q,[W[0]+Math.sin(b)*6,W[1]+Math.cos(b)*6],-b*57.3,'fist',c,.98,false);h('path',{d:L,fill:skin},q);h('path',{d:limb([Sx,Sy],E,W,ARM,1.08,0,.6,1),fill:top},q);h('path',{d:limb([Sx,Sy],E,W,ARM,1.08,.55,.63,4),fill:'#67a892'},q);if(isFar)far(q,L)};
 arm(p+.5,true);legd(p+.5,true);legd(p,false);
 g.appendChild(up);const t=h('g',{filter:`url(#${id})`},up),j=4*Math.sin(w*(p-.1)*2);
 const nod=-lean*.75+2.2*Math.sin(w*(p-.12)*2);
 h('path',{d:'M-30,-272L-26,-352H34L30,-272Z',fill:skin},t);h('path',{d:'M-28,-312Q10,-282 33,-318V-346H-28Z',fill:c.skinD,opacity:.7},t);
 const B=smoothPath([[-60,24],[-68,-70],[-80,-180],[-60,-262],[-22,-296],[28,-290],[60,-240],[80,-150],[94+j*.5,-62+j],[80,24+j*.6],[10,32]]);h('path',{d:B},h('clipPath',{id:'rb'},D));h('path',{d:B,fill:top},t);const k=h('g',{'clip-path':'url(#rb)'},t);
 h('path',{d:'M34,-300C30,-230 58,-130 52,60H140V-300Z',fill:'#fff4e2'},k);h('path',{d:'M34,-300C30,-230 58,-130 52,60',stroke:'#2c5d4e','stroke-width':6,fill:'none'},k);h('path',{d:'M-34,-306L-44,-276L20,-236L36,-300Z',fill:'#67a892'},k);h('path',{d:'M-90,10Q0,30 90,8M-40,-60q20,16 46,4',stroke:'#1c0b38',opacity:.25,'stroke-width':4.5,fill:'none'},k);
 // head in profile
 const hd=h('g',{transform:`translate(18,-384) rotate(${n(nod)},0,80)`,filter:`url(#${id})`},up),ink='#24120f',cb=i=>3*Math.sin(w*(p-.2)*2+i*.7);
 [[-60,-26,30],[-58,8,25],[-46,34,19]].forEach((q,i)=>h('circle',{cx:q[0]-cb(i)*.5,cy:q[1]+cb(i),r:q[2],fill:c.hair},hd));
 h('path',{d:'M-56,-10C-62,-72 -22,-90 12,-86C46,-82 61,-58 60,-32C60,-22 63,-16 63,-8C70,2 82,12 82,20C82,28 74,31 66,31C67,36 70,40 68,46C70,66 58,82 30,83C4,84 -16,72 -28,52C-44,42 -54,18 -56,-10Z',fill:skin},hd);
 h('path',{d:'M-54,0C-44,44 -10,64 26,66C40,66 54,64 64,60C58,78 44,83 28,83C0,84 -40,66 -54,0Z',fill:c.skinD,opacity:.4},hd);
 h('ellipse',{cx:24,cy:28,rx:15,ry:9,fill:'#ff5a4a',opacity:.28},hd);h('ellipse',{cx:-16,cy:6,rx:12,ry:18,fill:skin},hd);h('path',{d:'M-20,-3q12,2 6,18',stroke:c.skinD,'stroke-width':3.6,fill:'none','stroke-linecap':'round'},hd);
 const hp=Math.max(0,Math.min(1,o.joy??0)),mo=26+14*hp;h('path',{d:`M69,41Q48,47 28,36C28,${40+mo*.6} 44,${44+mo} 60,${38+mo*.9}C67,${34+mo*.7} 70,52 69,41Z`,fill:'#5a1220',stroke:ink,'stroke-width':4,'stroke-linejoin':'round'},hd);h('path',{d:'M67,43Q48,49 31,39Q32,47 36,51Q52,57 67,52Z',fill:'#fffdf6'},hd);
 h('path',{d:'M26,-6C30,-22 46,-24 55,-12C56,-2 54,6 50,9C40,11 30,6 26,-6Z',fill:'#fffaf2'},hd);h('ellipse',{cx:47,cy:-5,rx:8,ry:11,fill:c.iris},hd);h('ellipse',{cx:49,cy:-5,rx:4.4,ry:6.5,fill:'#140907'},hd);h('circle',{cx:50,cy:-9,r:2.7,fill:'#fff'},hd);h('path',{d:'M24,-6C29,-24 46,-27 57,-13',stroke:ink,'stroke-width':5.5,fill:'none','stroke-linecap':'round'},hd);
 h('path',{d:'M24,-37Q42,-48 58,-34',stroke:c.hair,'stroke-width':9,fill:'none','stroke-linecap':'round'},hd);
 h('ellipse',{cx:43,cy:-5,rx:22,ry:26,fill:'#fff','fill-opacity':.1,stroke:'#33202a','stroke-width':5.5},hd);h('path',{d:'M21,-8L-14,-4',stroke:'#33202a','stroke-width':5.5,'stroke-linecap':'round'},hd);
 [[48,-70,22],[26,-90,25],[-4,-98,27],[-34,-86,27],[-54,-58,26],[-26,-56,24],[4,-68,24],[30,-62,18],[-38,-30,20]].forEach((q,i)=>h('circle',{cx:q[0]-cb(i)*.4,cy:q[1]+cb(i)*.8,r:q[2],fill:c.hair},hd));[[26,-96],[-6,-104],[-38,-90],[-56,-60]].forEach((q,i)=>h('path',{d:`M${q[0]-9},${q[1]+7+cb(i)*.8}q3,-14 18,-12`,stroke:c.hairL,'stroke-width':5.5,fill:'none','stroke-linecap':'round'},hd));
 arm(p,false)}
