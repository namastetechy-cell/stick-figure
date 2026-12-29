// Discipline cast: one adult skeleton (7.5 heads), five characters. Used by the sheets and later by the films.
const NS='http://www.w3.org/2000/svg';
const h=(t,a={},p)=>{const e=document.createElementNS(NS,t);for(const k in a)if(a[k]!=null)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e};
const R=Math.PI/180, dir=a=>[Math.sin(a*R),Math.cos(a*R)], add=(p,d,l)=>[p[0]+d[0]*l,p[1]+d[1]*l], n1=v=>(+v).toFixed(1);
let UID=0;
function smooth(P){const n=P.length;let d=`M${n1(P[0][0])},${n1(P[0][1])}`;for(let i=0;i<n;i++){const a=P[(i+n-1)%n],b=P[i],c=P[(i+1)%n],e=P[(i+2)%n];d+=`C${n1(b[0]+(c[0]-a[0])/6)},${n1(b[1]+(c[1]-a[1])/6)} ${n1(c[0]-(e[0]-b[0])/6)},${n1(c[1]-(e[1]-b[1])/6)} ${n1(c[0])},${n1(c[1])}`}return d+'Z'}
function seg(p,q,r,s){const a=Math.atan2(q[1]-p[1],q[0]-p[0])+Math.PI/2,c=Math.cos(a),d=Math.sin(a);return `M${n1(p[0]+c*r)},${n1(p[1]+d*r)}L${n1(q[0]+c*s)},${n1(q[1]+d*s)}A${s},${s} 0 0 0 ${n1(q[0]-c*s)},${n1(q[1]-d*s)}L${n1(p[0]-c*r)},${n1(p[1]-d*r)}A${r},${r} 0 0 0 ${n1(p[0]+c*r)},${n1(p[1]+d*r)}Z`}
// rim + soft fill light on the union of a group
function lightFilter(p,id,col,dx,dy,k){const f=h('filter',{id,x:'-40%',y:'-40%',width:'180%',height:'180%','color-interpolation-filters':'sRGB'},p);
 h('feOffset',{in:'SourceAlpha',dx:-dx,dy,result:'o'},f);h('feComposite',{in:'SourceAlpha',in2:'o',operator:'out',result:'r'},f);
 h('feFlood',{'flood-color':col,'flood-opacity':k},f);h('feComposite',{in2:'r',operator:'in',result:'rim'},f);
 h('feGaussianBlur',{in:'SourceAlpha',stdDeviation:11},f);h('feOffset',{dx:-dx*5,dy:dy*4,result:'b'},f);h('feComposite',{in:'SourceAlpha',in2:'b',operator:'out',result:'s'},f);
 h('feFlood',{'flood-color':col,'flood-opacity':.34*k},f);h('feComposite',{in2:'s',operator:'in',result:'soft'},f);
 const m=h('feMerge',{},f);['SourceGraphic','soft','rim'].forEach(i=>h('feMergeNode',{in:i},m))}
const CH={
 hood:{top:'#1b2130',top2:'#141926',leg:'#10141f',shoe:'#0a0d15',skin:'#5a3b2c',sleeve:24,cuff:19,legW:[33,25,19]},
 strug:{top:'#6f8296',top2:'#5a6b7e',leg:'#2d3342',shoe:'#3b2a22',skin:'#a8724e',sleeve:21,cuff:14,rolled:1,legW:[30,23,18]},
 today:{top:'#7d8088',top2:'#6a6d75',leg:'#55585f',shoe:'#8d8f95',skin:'#a18878',sleeve:23,cuff:14,short:1,legW:[34,27,22]},
 future:{top:'#17233d',top2:'#101a30',leg:'#0e1424',shoe:'#24150e',skin:'#b47c55',sleeve:22,cuff:17,coat:1,legW:[29,22,16]},
 fight:{top:'#22252d',top2:'#1a1c23',leg:'#16181f',shoe:'#c9ccd3',skin:'#8a5438',sleeve:20,cuff:14,bare:1,shorts:1,wrap:1,legW:[33,23,14]},
 shadow:{top:'#05060a',top2:'#05060a',leg:'#05060a',shoe:'#05060a',skin:'#05060a',sleeve:20,cuff:9,legW:[27,17,6]}};
const POSE={
 stand:{aF:[8,14],aB:[8,14],lF:[5,2],lB:[5,2]},
 sit:{lean:24,bend:34,head:44,aF:[38,62],aB:[30,58],lF:[84,-4],lB:[78,6]},
 wind:{lean:27,bend:8,head:22,aF:[62,118],aB:[-24,34],lF:[34,-8],lB:[-30,-44],fB:28},
 decide:{lean:1,bend:-3,head:-12,aF:[4,26],aB:[-7,14],lF:[7,0],lB:[-9,-13],fist:1},
 run:{lean:15,bend:2,head:2,aF:[-46,42],aB:[42,128],lF:[62,-14],lB:[-26,-78],fF:-10,fB:62,fist:1},
 trudge:{lean:15,bend:17,head:30,aF:[16,30],aB:[-14,2],lF:[23,1],lB:[-16,-34],fB:20},
 walk:{lean:2,bend:-2,head:-3,aF:[-21,-2],aB:[24,46],lF:[25,6],lB:[-20,-36],fF:-10,fB:24},
 desk:{lean:13,bend:16,head:20,aF:[30,84],aB:[36,88],lF:[84,-2],lB:[80,4]},
 phone:{lean:-13,bend:38,head:40,aF:[16,112],aB:[24,108],lF:[80,12],lB:[86,20]},
 reach:{lean:18,bend:6,head:16,aF:[44,58],aB:[-14,6],lF:[27,-2],lB:[-19,-28],fB:16},
 reachUp:{lean:6,bend:8,head:-20,aF:[95,105],aB:[10,24],lF:[4,-107],lB:[86,-4],fF:72},
 guard:{lean:9,bend:8,head:7,aF:[30,150],aB:[56,140],lF:[24,-3],lB:[-24,-32],fB:14,fist:1},
 jab:{lean:15,bend:4,head:6,aF:[26,148],aB:[86,88],lF:[36,-6],lB:[-34,-42],fB:30,fist:1},
 knee:{lean:26,bend:22,head:34,aF:[2,14],aB:[44,24],lF:[4,-107],lB:[86,-4],fF:72,fist:1},
 win:{lean:-3,bend:-5,head:-20,aF:[166,174],aB:[-8,10],lF:[8,1],lB:[-10,-14],fist:1},
 loom:{lean:14,bend:34,head:30,aF:[46,84],aB:[58,104],lF:[6,-2],lB:[-8,-14]}};
function head(g,ch,front,o){const c=CH[ch],hood=ch==='hood',sh=ch==='shadow';
 if(hood||sh){const f=c.top;
  if(front){h('path',{d:'M-56,54 C-70,10 -62,-46 -30,-66 C-12,-77 12,-77 30,-66 C62,-46 70,10 56,54 C30,76 -30,76 -56,54Z',fill:f},g);
   h('path',{d:'M-38,34 C-47,-4 -40,-40 0,-52 C40,-40 47,-4 38,34 C24,58 -24,58 -38,34Z',fill:'#04050a'},g);
   if(hood){h('path',{d:'M-27,12 C-27,34 -14,48 0,48 C14,48 27,34 27,12 C18,20 10,14 6,6 L0,12 L-6,6 C-10,14 -18,20 -27,12Z',fill:c.skin,opacity:.2+.5*o.ember},g);h('path',{d:'M-9,29 Q0,26 9,29',stroke:'#1c0f0a','stroke-width':3,fill:'none','stroke-linecap':'round',opacity:.8},g);
    h('path',{d:'M-46,24 C-54,-8 -44,-46 0,-60 C44,-46 54,-8 46,24',fill:'none',stroke:'#2d3650','stroke-width':3},g)}
  }else{h('path',{d:'M-46,50 C-64,8 -62,-52 -14,-67 C16,-76 46,-56 47,-32 C42,-8 46,22 36,50 C8,68 -28,66 -46,50Z',fill:f},g);
   h('path',{d:'M22,-54 C40,-48 46,-34 44,-20 C40,0 44,22 34,44 C12,34 2,-22 22,-54Z',fill:'#04050a'},g);
   if(hood)h('path',{d:'M35,2 L42,14 L36,18 L37,28 L30,42 C20,38 18,20 24,6Z',fill:c.skin,opacity:.2+.6*o.ember},g)}
  if(sh)(front?[-17,17]:[24,38]).forEach((x,i)=>h('path',{d:front?`M${x-12},${i?-2:-10} Q${x},${-14} ${x+12},${i?-10:-2} Q${x},2 ${x-12},${i?-2:-10}Z`:`M${x-6},-12 Q${x+2},-12 ${x+6},-3 Q${x-2},-1 ${x-6},-12Z`,fill:'#dfe9ff',class:'eyes'},g));
  return}
 const sk=c.skin,hair=ch==='fight'?'#120d0c':'#19130f',ink='#1d120d',ft=ch==='future',td=ch==='today',fi=ch==='fight';
 if(front){h('path',{d:'M-19,24 L-21,72 L21,72 L19,24Z',fill:sk},g);h('path',{d:'M-19,42 Q0,62 19,42 L20,56 Q0,70 -20,56Z',fill:'#000',opacity:.28},g);
  [-1,1].forEach(s=>h('ellipse',{cx:s*38,cy:0,rx:7,ry:12,fill:sk},g));
  h('path',{d:'M-37,-14 C-38,-52 38,-52 37,-14 C37,10 33,26 21,40 C13,49 -13,49 -21,40 C-33,26 -37,10 -37,-14Z',fill:sk},g);
  h('path',{d:'M-37,-14 C-38,-52 -4,-48 -4,-30 C-8,0 -10,30 -8,46 C-16,45 -20,42 -21,40 C-33,26 -37,10 -37,-14Z',fill:'#000',opacity:.2},g);
  if(!td&&!fi)h('path',{d:'M-36,4 C-30,16 -16,17 0,15 C16,17 30,16 36,4 C34,24 30,31 21,40 C13,49 -13,49 -21,40 C-30,31 -34,24 -36,4Z',fill:hair,opacity:ft?.85:.3},g);
  h('path',{d:fi?'M-38,-10 C-42,-60 42,-60 38,-10 C34,-28 20,-36 0,-36 C-20,-36 -34,-28 -38,-10Z':ft?'M-39,-8 C-46,-44 -30,-64 6,-62 C36,-62 44,-38 39,-8 C36,-22 32,-30 26,-34 C8,-28 -14,-32 -22,-40 C-32,-32 -36,-22 -39,-8Z':'M-40,-4 C-50,-36 -38,-54 -26,-58 C-20,-68 -4,-64 2,-66 C16,-70 24,-60 32,-56 C46,-46 45,-22 40,-4 C37,-16 34,-22 28,-26 L20,-16 L10,-29 L-4,-15 L-12,-28 L-24,-14 C-32,-20 -37,-14 -40,-4Z',fill:hair},g);
  if(fi){h('path',{d:'M-40,-26 Q0,-38 40,-26 L39,-12 Q0,-24 -39,-12Z',fill:'#d8232f'},g);h('path',{d:'M-22,-8 Q0,-15 22,-8 L24,4 Q0,-4 -24,4Z',fill:'#000',opacity:.3},g);h('path',{d:'M-12,28 Q0,32 12,28',stroke:'#000',opacity:.25,'stroke-width':4,fill:'none'},g);return}
  const tired=ch==='strug'||td;[-1,1].forEach(s=>{
   h('path',{d:tired?`M${s*7},-13 Q${s*16},-17 ${s*26},-9`:`M${s*7},-11 Q${s*17},-18 ${s*27},-14`,stroke:hair,'stroke-width':5,fill:'none','stroke-linecap':'round'},g);
   h('path',{d:`M${s*9},1 Q${s*17},${tired?-3:-6} ${s*25},1 Q${s*17},6 ${s*9},1Z`,fill:'#efe6dc'},g);h('circle',{cx:s*17,cy:tired?1.4:0,r:3.7,fill:ink},g);
   h('path',{d:`M${s*8},0 Q${s*17},${tired?-3:-7} ${s*26},1`,stroke:ink,'stroke-width':tired?4:2.8,fill:'none','stroke-linecap':'round'},g);
   if(tired)h('path',{d:`M${s*10},9 Q${s*17},13 ${s*24},8`,stroke:'#3a2033',opacity:.5,'stroke-width':3,fill:'none','stroke-linecap':'round'},g)});
  h('path',{d:'M-3,2 L-6,16 Q0,20 6,16',stroke:'#000',opacity:.35,'stroke-width':3,fill:'none','stroke-linecap':'round'},g);
  h('path',{d:tired?'M-10,31 Q0,27 10,31':'M-10,29 Q0,31 11,28',stroke:tired?ink:'#e0a98a','stroke-width':3.4,fill:'none','stroke-linecap':'round'},g);
 }else{h('path',{d:'M-22,20 L-28,66 L16,66 L14,34Z',fill:sk},g);h('path',{d:'M-14,40 L16,46 L16,58 L-20,54Z',fill:'#000',opacity:.25},g);
  h('path',{d:'M-38,-4 C-42,-44 -12,-56 12,-52 C32,-49 37,-34 35,-18 L45,5 L36,10 L38,20 L34,27 C36,40 26,48 14,47 C0,46 -10,38 -18,28 C-30,24 -37,12 -38,-4Z',fill:sk},g);
  if(!td&&!fi)h('path',{d:'M-8,8 C2,18 22,14 36,16 L38,20 L34,27 C36,40 26,48 14,47 C2,46 -8,36 -10,24Z',fill:hair,opacity:ft?.85:.3},g);
  h('path',{d:ft?'M-40,8 C-50,-40 -20,-64 14,-62 C34,-60 42,-46 34,-34 C14,-38 2,-34 -2,-24 L-6,2 L-18,14 C-30,18 -38,16 -40,8Z':fi?'M-40,4 C-46,-42 -14,-58 12,-55 C28,-52 34,-44 34,-36 C14,-40 0,-32 -4,-14 L-8,6 L-20,18 C-32,18 -38,12 -40,4Z':'M-40,12 C-54,-34 -30,-62 -6,-60 C8,-70 38,-62 40,-40 L36,-22 L26,-36 L18,-24 L6,-34 L-2,-14 L-6,4 L-18,20 C-32,22 -38,20 -40,12Z',fill:hair},g);
  h('ellipse',{cx:-8,cy:2,rx:7,ry:11,fill:sk},g);
  if(fi){h('path',{d:'M-41,-20 Q0,-30 36,-30 L36,-17 Q0,-17 -40,-7Z',fill:'#d8232f'},g);h('path',{d:'M-38,-16 C-66,-14 -74,4 -92,2 C-82,12 -62,8 -38,-6Z M-38,-12 C-56,2 -60,18 -78,24 C-60,26 -48,10 -37,-4Z',fill:'#b01925'},g)}
  else{h('path',{d:'M19,-13 L33,-12',stroke:hair,'stroke-width':5,'stroke-linecap':'round'},g);h('path',{d:`M21,-2 L32,-1`,stroke:ink,'stroke-width':4.5,'stroke-linecap':'round'},g);h('path',{d:'M27,24 L36,22',stroke:ink,'stroke-width':3,'stroke-linecap':'round'},g)}
 }}
// draw a figure standing on y=0
function fig(parent,ch,pose,o={}){o=Object.assign({ember:.5,rim:'#9fb8ff',k:.9,rx:3.2,ry:2.4,s:1,x:0,y:0},o);
 const c=CH[ch],p=Object.assign({lean:0,bend:0,head:0,fF:0,fB:0},typeof pose==='string'?POSE[pose]:pose),F=!!o.front,id='f'+UID++;
 const g=h('g',{transform:`translate(${o.x},${o.y}) scale(${(o.flip?-1:1)*o.s},${o.s})`,opacity:o.op},parent),D=h('defs',{},g);
 lightFilter(D,id,o.rim,(o.flip?-1:1)*o.rx*(o.lightL?-1:1),o.ry,o.k);lightFilter(D,id+'b',o.rim,(o.flip?-1:1)*o.rx*.6*(o.lightL?-1:1),o.ry*.5,o.k*.45);
 const T=ch==='shadow'?205:188,S=ch==='shadow'?200:180,UA=ch==='shadow'?158:132,FA=ch==='shadow'?160:118,hw=F?33:0,sw=F?(ch==='today'?62:ch==='fight'?74:ch==='shadow'?66:70):0;
 const leg=(a,s,side)=>{const m=F?side:1,H=[side*hw,8],K=add(H,[dir(a)[0]*m,dir(a)[1]],T),A=add(K,[dir(s)[0]*m,dir(s)[1]],S);return[H,K,A]};
 const LF=leg(...p.lF,1),LB=leg(...p.lB,-1),low=Math.max(LF[2][1],LB[2][1])+24,oy=p.seat!=null?-p.seat:-low;
 const rg=h('g',{transform:`translate(0,${n1(oy)})`},g);
 const up=a=>[Math.sin(a*R),-Math.cos(a*R)],M=add([0,0],up(p.lean),105),N=add(M,up(p.lean+p.bend),122),hd=add(N,up(p.lean+p.bend*.9),F?66:62);
 const foot=(A,ang,side,q)=>{const m=h('g',{transform:`translate(${n1(A[0])},${n1(A[1])}) rotate(${ang})`},q);
  if(F)h('path',{d:'M-19,-12 C-24,10 -26,24 -20,25 L20,25 C26,24 24,10 19,-12Z',fill:c.shoe,transform:`translate(${side*4},0)`},m);
  else{h('path',{d:'M-21,-12 C-27,8 -28,24 -22,25 L62,25 C69,24 66,9 50,5 C34,2 24,-4 19,-14Z',fill:c.shoe},m);h('path',{d:'M-23,19 H65 V25 H-22Z',fill:ch==='hood'||ch==='shadow'?'#05070c':'#e6e6ea',opacity:.8},m)}};
 const drawLeg=(L,ang,side,back)=>{const q=h('g',{filter:`url(#${id}${back?'b':''})`},rg),w=c.legW,col=c.leg;
  if(!c.shorts)foot(L[2],ang,side,q);
  if(c.shorts){h('path',{d:seg(L[0],L[1],30,22)+seg(L[1],L[2],23,13),fill:c.skin},q);const e=add(L[0],[(L[1][0]-L[0][0])/T,(L[1][1]-L[0][1])/T],138);h('path',{d:seg(L[0],e,37,35),fill:col},q);h('path',{d:seg(add(L[2],[0,-1],22),L[2],16,16),fill:'#d9dbe0'},q);foot(L[2],ang,side,q)}
  else{h('path',{d:seg(L[0],L[1],w[0],w[1])+seg(L[1],L[2],w[1],w[2]),fill:col},q);if(ch!=='shadow'){h('path',{d:`M${n1(L[1][0]-w[1]*.7)},${n1(L[1][1]-8)}q${w[1]*.7},12 ${w[1]*1.3},2M${n1(L[1][0]-w[1]*.6)},${n1(L[1][1]+8)}q${w[1]*.6},8 ${w[1]},-1`,stroke:'#000',opacity:.3,'stroke-width':3.5,fill:'none','stroke-linecap':'round'},q)}}
  if(back)q.appendChild(h('path',{d:seg(L[0],L[1],w[0],w[1])+seg(L[1],L[2],w[1],w[2]),fill:'#000',opacity:.28}))};
 const shD=add(N,up(p.lean+p.bend),-24);
 let tg;const arm=(a,side,back)=>{const m=F?side:1,H=[shD[0]+side*sw,shD[1]+(F?6:4)],E=add(H,[dir(a[0])[0]*m,dir(a[0])[1]],UA),W=add(E,[dir(a[1])[0]*m,dir(a[1])[1]],FA),q=h('g',F?{}:{filter:`url(#${id}${back?'b':''})`},F?tg:rg);
  const d=[dir(a[1])[0]*m,dir(a[1])[1]],hand=add(W,d,p.fist?11:16),s=c.sleeve,ang=Math.atan2(d[1],d[0])/R-90;
  if(ch==='shadow'){h('path',{d:seg(H,E,20,12)+seg(E,W,12,7),fill:c.top},q);[-30,-14,2,18].forEach(k=>{const v=dir(a[1]+k);h('path',{d:seg(W,add(W,[v[0]*m,v[1]],62-Math.abs(k)*.4),6,1.2),fill:c.top},q)});return}
  if(!back&&side>0)g.hand=[o.x+(o.flip?-1:1)*o.s*hand[0],o.y+o.s*(hand[1]+oy)];const hg=h('g',{transform:`translate(${n1(hand[0])},${n1(hand[1])}) rotate(${n1(ang)})`},q);
  if(p.fist)h('rect',{x:-16,y:-15,width:32,height:32,rx:11,fill:c.wrap?'#e9e4da':c.skin},hg);else h('path',{d:'M-11,-18 C-15,0 -14,22 -6,28 C2,32 10,26 12,10 L16,0 L11,-16Z',fill:c.wrap?'#e9e4da':c.skin},hg);
  const bare=c.bare,mid=add(H,[(E[0]-H[0])/UA,(E[1]-H[1])/UA],78);
  h('path',{d:seg(H,E,bare?25:s+3,bare?16:s)+seg(E,W,bare?17:(c.short||c.rolled?15:s),bare?12:(c.short||c.rolled?11:c.cuff)),fill:bare||0?c.skin:c.top2},q);
  if(c.short||c.rolled){h('path',{d:seg(E,W,15,11),fill:c.skin},q);h('path',{d:c.rolled?seg(H,E,s+3,s)+seg(E,add(E,d,16),s+1,s):seg(H,mid,s+4,s+5),fill:c.top2},q);if(c.short)h('path',{d:seg(mid,E,16,15),fill:c.skin},q),q.appendChild(h('path',{d:seg(H,mid,s+4,s+4),fill:c.top2}))}
  else if(!bare)h('path',{d:seg(add(W,[d[1],-d[0]],c.cuff-4),add(W,[d[1],-d[0]],4-c.cuff),4.5,4.5),fill:ch==='future'?'#e8edf6':'#0c101a',opacity:ch==='future'?.95:.6},q);
  if(c.wrap){const w0=add(W,d,-52);h('path',{d:seg(w0,W,14.5,13),fill:'#e9e4da'},q);for(let i=0;i<4;i++){const z=add(w0,d,8+i*13);h('path',{d:seg(add(z,[d[1],-d[0]],12),add(z,[d[1],-d[0]],-12),1.3,1.3),fill:'#9b948a'},q)}}
  if(!bare)h('path',{d:`M${n1(E[0]-s*.6)},${n1(E[1]-7)}q${s*.6},10 ${s*1.1},1`,stroke:'#000',opacity:.35,'stroke-width':3.5,fill:'none','stroke-linecap':'round'},q);
  if(back)h('path',{d:seg(H,E,s+3,s)+seg(E,W,s*.8,c.cuff),fill:'#000',opacity:.22},q)};
 if(!F)arm(p.aB,-1,1);
 if(c.coat&&!o.noTail){const q=h('g',{filter:`url(#${id}b)`},rg),sway=F?0:-(p.lF[0]||0)*.9;h('path',{d:F?'M-66,-20 L-80,250 L80,250 L66,-20Z':`M-46,-20 C-60,90 ${-70+sway},180 ${-78+sway},232 L${46+sway*.3},242 L46,-20Z`,fill:'#0c1426'},q)}
 drawLeg(LB,p.fB,-1,!F);drawLeg(LF,p.fF,1,0);
 // torso
 const u1=up(p.lean),u2=up(p.lean+p.bend),r1=[-u1[1],u1[0]],r2=[-u2[1],u2[0]],P=(b,r,x)=>[b[0]+r[0]*x,b[1]+r[1]*x];
 const pr=F?{hem:[62,62],w:[ch==='fight'?56:62,ch==='fight'?56:62],ch:[ch==='today'?74:84,ch==='today'?74:84],sh:[ch==='fight'?72:78,ch==='fight'?72:78],nk:[25,25]}:{hem:[47,49],w:ch==='today'?[56,42]:[44,42],ch:[52,49],sh:[32,40],nk:[17,25]};
 const hemB=add([0,0],u1,c.shorts?-6:-34),wB=add([0,0],u1,62),cB=add(M,u2,58),sB=add(N,u2,-12),nB=add(N,u2,12);
 const tors=smooth([P(hemB,r1,pr.hem[0]),P(wB,r1,pr.w[0]),P(cB,r2,pr.ch[0]),P(sB,r2,pr.sh[0]),P(nB,r2,pr.nk[0]),P(nB,r2,-pr.nk[1]),P(sB,r2,-pr.sh[1]),P(cB,r2,-pr.ch[1]),P(wB,r1,-pr.w[1]),P(hemB,r1,-pr.hem[1])]);
 const rotT=`translate(${n1(M[0])},${n1(M[1])}) rotate(${n1(p.lean+p.bend*.7)})`;
 if(ch==='strug'){const b=h('g',{transform:rotT,filter:`url(#${id}b)`},rg);h('path',{d:F?'M-70,-100 C-92,-60 -92,60 -72,88 L72,88 C92,60 92,-60 70,-100Z':'M-34,-112 C-104,-124 -124,-60 -120,20 C-118,72 -92,86 -40,82Z',fill:'#7a4a2c'},b);if(!F)h('path',{d:'M-116,14 C-116,62 -96,72 -58,70 L-58,14Z',fill:'#613820'},b)}
 tg=h('g',{filter:`url(#${id})`},rg);if(F){arm(p.aB,-1,0);arm(p.aF,1,0)}const hg=()=>{const q=h('g',{transform:`translate(${n1(hd[0])},${n1(hd[1])}) rotate(${p.head})`},tg);head(q,ch,F,o)};
 const hoodish=ch==='hood'||ch==='shadow';if(!hoodish)hg();
 h('path',{d:tors},h('clipPath',{id:id+'t'},D));h('path',{d:tors,fill:c.top},tg);
 const dt=h('g',{'clip-path':`url(#${id}t)`},tg),q=h('g',{transform:rotT},dt),line=(d,w=3,op=.4,s='#000')=>h('path',{d,stroke:s,opacity:op,'stroke-width':w,fill:'none','stroke-linecap':'round'},q);
 if(ch==='hood'){h('path',{d:'M-120,120 H120 V160 H-120Z',fill:'#0c101a',opacity:.7},q);if(F){line('M0,-120V130',3);line('M-46,98 L-34,48 H34 L46,98',3.5);}else{line('M-6,98 L8,48 H60',3.5);}}
 if(ch==='strug'){if(F){h('path',{d:'M-22,-140 L0,-100 L22,-140Z',fill:c.skin},q);h('path',{d:'M-24,-138 L-32,-112 L-2,-96Z M24,-138 L32,-112 L2,-96Z',fill:'#8fa2b6'},q);line('M0,-96V130',2.5);h('path',{d:'M-8,-96 L9,-92 L15,20 L3,40 L-9,22Z',fill:'#8c2f36'},q);[-1,1].forEach(s=>h('path',{d:`M${s*56},-140 L${s*46},10 L${s*62},14 L${s*72},-140Z`,fill:'#4d2c18'},q))}else{h('path',{d:'M-18,-130 C36,-110 34,-20 -30,40 L-44,34 C14,-20 14,-90 -34,-116Z',fill:'#4d2c18'},q)}}
 if(ch==='today'){line(F?'M-26,-122 Q0,-98 26,-122':'M0,-122 Q14,-112 26,-118',5,.35);line(F?'M-50,60 Q-20,76 -8,66':'M10,40 Q30,52 44,40',4,.25);line(F?'M50,80 Q20,96 4,84':'M0,66 Q26,78 46,66',4,.25)}
 if(ch==='future'){if(F){h('path',{d:'M-30,-140 L0,40 L30,-140Z',fill:'#e8edf6'},q);h('path',{d:'M-7,-112 L7,-112 L10,6 L0,26 L-10,6Z',fill:'#e08a2c'},q);h('path',{d:'M-32,-140 L-58,-70 L-36,-58 L0,50 L-14,-60Z M32,-140 L58,-70 L36,-58 L0,50 L14,-60Z',fill:'#22335a'},q);line('M0,50V150',3)}else{h('path',{d:'M12,-140 L30,-30 L60,-100 L30,-140Z',fill:'#e8edf6'},q);h('path',{d:'M6,-140 L-2,-62 L18,-54 L36,26 L38,-40Z',fill:'#22335a'},q)}}
 if(ch==='fight'){if(F){h('path',{d:'M-100,-150 L-46,-150 C-48,-80 -70,-62 -100,-56Z M100,-150 L46,-150 C48,-80 70,-62 100,-56Z M-26,-150 Q0,-70 26,-150Z',fill:c.skin},q)}else h('path',{d:'M-28,-150 C-30,-72 24,-72 20,-150Z',fill:c.skin},q);h('path',{d:'M-120,86 H120 V108 H-120Z',fill:'#d8232f'},q)}
 h('path',{d:tors,fill:`url(#${id}g)`},tg);const lg=h('linearGradient',{id:id+'g',x1:0,y1:0,x2:0,y2:1},D);h('stop',{offset:.3,'stop-color':'#000','stop-opacity':0},lg);h('stop',{offset:1,'stop-color':'#000','stop-opacity':.42},lg);
 if(hoodish)hg();
 if(F)h('path',{d:tors,fill:'none',stroke:'#000','stroke-width':5,opacity:.3},tg);else arm(p.aF,1,0);
 if(ch==='hood'){const e=h('g',{transform:rotT,style:'mix-blend-mode:screen'},rg),L=o.ember,ex=F?0:34;const rr=h('radialGradient',{id:id+'e'},D);[[0,'#fff3c4',1],[.12,'#ffb14a',.95],[.35,'#ff5a14',.5],[1,'#ff3a00',0]].forEach(s=>h('stop',{offset:s[0],'stop-color':s[1],'stop-opacity':s[2]},rr));
  h('circle',{cx:ex,cy:-52,r:16+150*L,fill:`url(#${id}e)`,opacity:.35+.65*L},e);h('path',{d:'M0,20 C-14,18 -17,4 -9,-6 C-8,2 -3,2 -3,-3 C-5,-14 2,-20 7,-26 C6,-14 17,-8 14,6 C12,16 7,20 0,20Z',transform:`translate(${ex},-54) scale(${.6+L*.9})`,fill:L>.3?'#ffe3a0':'#c2481c'},e)}
 return g}
