// "8 habits", quiet version: one room, one camera, no cuts. Every frame is a pure function of t.
// The room, left to right: door 230, calendar 640, Leo 1060, window 1385, habit board 1800.
const TT=SYNC[SYNC.length-1][1],FL=1560,INK='#1c1145',LINE='#e4dcff';
// wall colour follows the story: [scene time, wall top, wall bottom, light, floor near, floor far]
const MOOD=[[0,'#3a1fb0','#8a45f2','#c79bff','#2b1786','#1d0f63'],[10.95,'#3a1fb0','#8a45f2','#c79bff','#2b1786','#1d0f63'],[11.45,'#0097a7','#2ee0b4','#d6fff0','#00707f','#00525f'],[16.1,'#0097a7','#2ee0b4','#d6fff0','#00707f','#00525f'],[16.6,'#0f1654','#3444a8','#7f92ff','#0c1144','#080b30'],[20.5,'#0f1654','#3444a8','#7f92ff','#0c1144','#080b30'],[21.05,'#0a62f0','#35c3ff','#d2f6ff','#0846b4','#063384'],[29.4,'#0a62f0','#35c3ff','#d2f6ff','#0846b4','#063384'],[29.95,'#3a1fb0','#8a45f2','#c79bff','#2b1786','#1d0f63'],[37.3,'#3a1fb0','#8a45f2','#c79bff','#2b1786','#1d0f63'],[38.2,'#6a1fc0','#ff4fa0','#ffd98a','#5a1596','#3b0c70']];
const mixc=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(lp(parseInt(a.slice(i,i+2),16),parseInt(b.slice(i,i+2),16),k)).toString(16).padStart(2,'0')).join('');
const mood=t=>{let i=0;while(i<MOOD.length-2&&t>=MOOD[i+1][0])i++;const k=io(sg(t,MOOD[i][0],MOOD[i+1][0]));return[1,2,3,4,5].map(c=>mixc(MOOD[i][c],MOOD[i+1][c],k))};
GC[7]=['#ffd42a','#ff9a00','#ffb800','#fff'];
// monotone cubic map between two clocks
const mono=(X,Y)=>{const D=X.slice(1).map((x,i)=>(Y[i+1]-Y[i])/(x-X[i])),m=X.map((_,i)=>i===0?D[0]:i===X.length-1?D[i-1]:2*D[i-1]*D[i]/(D[i-1]+D[i]));return x=>{let i=0;while(i<X.length-2&&x>=X[i+1])i++;const H=X[i+1]-X[i],u=(x-X[i])/H,a=u*u,b=a*u;return(2*b-3*a+1)*Y[i]+(b-2*a+u)*H*m[i]+(3*a-2*b)*Y[i+1]+(b-a)*H*m[i+1]}};
const scene=mono(SYNC.map(a=>a[1]),SYNC.map(a=>a[0])),real=mono(SYNC.map(a=>a[0]),SYNC.map(a=>a[1]));
// one camera. [scene time it arrives, x, y, zoom, move length in real seconds]
const SHOT=[[0,1800,748,1.95,0],[2.75,1440,1000,.86,.55],[4.45,1800,972,1.2,.45],[7.05,1060,1045,1.72,.5],[8.3,1060,985,1.1,.45],[11.45,640,925,1.85,.5],[12.55,690,1000,.92,.45],[13.85,745,1050,1.1,.35],[15.0,640,925,1.85,.4],[16.6,690,1000,.92,.45],[21.05,985,1045,1.55,.5],[22.25,850,990,1.12,.4],[24.95,890,1000,1.32,.45],[26.1,652,925,1.85,.4],[27.35,1385,905,2.05,.5],[29.95,1730,1000,1.0,.5],[35.3,1800,940,1.3,.4],[38.75,1440,1000,.86,.55]].map((s,i)=>[real(s[0])-s[4],...s.slice(1)]);
const swift=u=>{u=cl(u);return u<.5?8*u*u*u*u:1-8*Math.pow(1-u,4)};
function camAt(T){let c=SHOT[0].slice(1,4),z;const hold=(s,T)=>[s[1],s[2],s[3]*(1+.016*Math.max(0,T-s[0]))];c=hold(SHOT[0],T);for(let i=1;i<SHOT.length;i++){const s=SHOT[i];if(T<=s[0])break;const k=swift((T-s[0])/s[4]),b=hold(s,T);c=[lp(c[0],b[0],k),lp(c[1],b[1],k),Math.exp(lp(Math.log(c[2]),Math.log(b[2]),k))]}
 const h=real(37.3),u=T-h;if(u>0&&u<.5)c=[c[0],c[1]+Math.sin(u*38)*7*Math.exp(-u*9),c[2]*(1+.035*Math.exp(-u*8))];return c}
const S=(t,a,b)=>io(sg(t,a,b));
function room(g,t,cx){const m=mood(t);rect(g,-1500,-600,5200,600+FL,grad([[0,m[0]],[.35,m[0]],[1,m[1]]]));glow(g,cx,900,900,m[2],.5);rect(g,-1500,FL,5200,1500,grad([[0,m[3]],[.45,m[4]],[1,m[4]]]));rect(g,-1500,FL-3,5200,6,m[2],{opacity:.75})}
const soft=(p,x,y,r,o=.13)=>h('ellipse',{cx:x,cy:y,rx:r,ry:r*.085,fill:'#0a0430',opacity:o*2.6},p);
function door(g,k){const x=230,y=FL,q=h('g',{},g);rect(q,x-172,y-800,344,800,'#fffaf0',{rx:10,stroke:LINE,'stroke-width':6});rect(q,x-144,y-772,288,772,grad([[0,'#150f52'],[1,'#7a3fd0']]));[[-90,-660],[40,-700],[96,-560],[-30,-520],[70,-380],[-100,-420]].forEach(s=>ci(q,x+s[0],y+s[1],4,'#fff',{opacity:.8}));const w=288*(1-k*.88);pa(q,`M${x-144},${y-772}L${n(x-144+w)},${n(y-772-k*26)}V${n(y+k*22)}L${x-144},${y}Z`,k>.02?'#ff7a2e':'#ff8c3f');if(w>120)[[-700,-430],[-370,-80]].forEach(z=>pa(q,`M${n(x-144+w*.14)},${y+z[0]}H${n(x-144+w*.86)}V${y+z[1]}H${n(x-144+w*.14)}Z`,'#e8641c'));ci(q,x-144+w*.89,y-390,12,'#fff3dc')}
function page(g,m,d,big,c){rect(g,-140,-160,280,330,'#fffdf7',{rx:14,stroke:LINE,'stroke-width':5});pa(g,'M-140,-78V-146Q-140,-160 -126,-160H126Q140,-160 140,-146V-78Z',c);tx(g,0,-96,m,56,'#fffdf7');tx(g,0,big?70:112,d,big||190,INK)}
function cal(g,t){const G=gt(g,640,800,1.02),fl=(a,b,m1,m2)=>{};soft(g,640,800+0,0,0);
 const pages=[['JANUARY','1',0,'#ff3d4f'],['FEBRUARY',String(Math.min(14,9+Math.floor(sg(t,15.9,18.8)*5.99))),0,'#4668ff'],['JANUARY','1',0,'#ff3d4f'],['START','TODAY',92,'#00b37a']],T=[15.0,22.3,25.0];let i=T.filter(z=>t>=z).length;
 page(G,...pages[i]);if(i===2&&t<25.0){const k=S(t,23.95,24.7);tx(G,0,150,'2027',44,'#9a8f80')}
 if(i>0&&i<3){const u=(t-T[i-1])/1.1;if(u<1){const q=h('g',{transform:`translate(${n(-u*90)},${n(u*u*760)}) rotate(${n(-u*46)})`,opacity:1-sg(u,.75,1)},G);page(q,...pages[i-1])}}
 [-70,70].forEach(z=>rect(G,z-6,-182,12,40,'#a79c8a',{rx:6}))}
function torn(g,t){if(t<GR[1])return;const P=pull(Math.min(t,GR[2])),k=S(t,GR[1],GR[2]),u=Math.max(0,t-GR[2]),D=1.35,v=cl(u/D),sw=Math.sin(v*Math.PI*2)*(1-v),x=P[0]-u*0-v*70+sw*46,y=lp(P[1],FL+70,v*v*(1.6-.6*v)),r=-15*k-v*8+sw*16,fl=1-S(v,.72,1)*.8;const q=h('g',{transform:`translate(${n(x)},${n(y)}) scale(1,${n(fl)}) rotate(${n(r)}) scale(1.02) translate(-130,-159)`},g);page(q,'JANUARY','1',0,'#ff3d4f');tx(q,0,150,'2027',44,'#9a8f80')}
function win(g,t){const x=1385,y=850;h('rect',{x:x-118,y:y-190,width:236,height:380,rx:10},h('clipPath',{id:'wc'},defs));rect(g,x-134,y-206,268,412,'#fffaf0',{rx:16,stroke:LINE,'stroke-width':5});const q=h('g',{'clip-path':'url(#wc)'},g);rect(q,x-118,y-190,236,380,grad([[0,'#7fd0ff'],[1,'#ffe3c2']]));rect(q,x-118,y+150,236,60,'#d9d2c6');
 rect(q,x-92,y-168,184,74,INK,{rx:10});rect(q,x-4,y-94,8,260,INK);tx(q,x,y-138,'WAITING FOR',24,'#cfc6e0');tx(q,x,y-106,'JANUARY 1',31,'#ffd98a');
 [-72,0,72].forEach((d,i)=>{const s=Math.sin(t*1.3+i)*1.5,c=['#8d93a6','#9c97a8','#8a9a9c'][i],b=gt(q,x+d,y+196,1,s);pa(b,'M-31,0V-92C-31,-122 -20,-132 0,-132C20,-132 31,-122 31,-92V0Z',c);const hd=gt(b,0,-160,1,i%2?-9:9);ci(hd,0,0,27,'#d3b79f');pa(hd,'M-28,-3C-30,-34 30,-34 28,-3C14,-15 -14,-15 -28,-3Z','#6a5f60');st(hd,'M-14,3q5,5 10,0M5,3q5,5 10,0',INK,3);const z=(t*.32+i*.33)%1;tx(q,x+d+34+z*8,y-14-z*50,'z',22+z*12,INK,{opacity:.55*Math.sin(z*Math.PI)})})}
const BC=[1800,850],PG=GP.map(z=>[BC[0]+z[0]*1.16,BC[1]+z[1]*1.16]),PB=[...[0,1,2,3].map(i=>[1800-165+i*110,FL]),...[0,1,2].map(i=>[1800-110+i*110,FL-94]),[1800,FL-188]];
const T0=i=>i<7?30.5+i*.42:35.6,ROT=37.35;
function board(g,t){const dead=t>2.15,on=S(t,37.7,38.8);if(on>0)glow(g,BC[0],BC[1]-60,820,'#ffe14d',.8*on);
 const fk=t<1.7?1:dead?0:(Math.floor(t*17)%2),B=gt(g,BC[0],BC[1]-262,1,0,-1),lit=dead?on:fk;if(lit>0)glow(B,0,66,240,'#ffe04a',.95*lit);rect(B,-20,-6,40,34,INK,{rx:7});pa(B,'M-20,26C-22,46 -46,56 -46,88C-46,114 -25,132 0,132C25,132 46,114 46,88C46,56 22,46 20,26Z',lit>.5?'#ffd76a':'#cfc2f5',{stroke:INK,'stroke-width':5});st(B,'M-13,92L-5,66L5,92L13,66',lit>.5?'#fff8dc':'#9a8f80',4);
 rect(g,BC[0]-104,BC[1]-262,208,58,INK,{rx:12});tx(g,BC[0],BC[1]-219,on>.5?'2027':'GOALS',42,on>.5?'#ffd76a':'#f1e8d9',{'letter-spacing':5});
 const rot=i=>{const u=Math.max(0,t-ROT-(i===7?0:.1)),r=1.6,v=62;return u<r?v*u*u/(2*r):v*(u-r/2)};
 PG.forEach((p,i)=>{ci(g,p[0],p[1],i<7?56:74,'none',{stroke:LINE,'stroke-width':4,'stroke-dasharray':'9 10'});ci(g,p[0],p[1],8,'#d9c9ff')});
 soft(g,1800,FL+6,250);PB.forEach((b,i)=>{const k=S(t,T0(i)-.55,T0(i)+.05),q=gt(g,b[0],b[1],.47);if(k>0){pa(q,`M-110,-190L${-110-k*60},${-190-k*40}L${-20-k*60},${-200-k*50}L0,-190Z`,'#ffc978');pa(q,`M110,-190L${110+k*60},${-190-k*40}L${20+k*60},${-200-k*50}L0,-190Z`,'#ffc978')}rect(q,-112,-190,224,190,'#ffab40',{rx:8,stroke:'#d9771c','stroke-width':6});if(k<=0)rect(q,-17,-190,34,64,'#ffe3a3');tx(q,0,-46,i+1,104,'#7d2f00')});
 PG.forEach((p,i)=>{const a=t-T0(i);if(a<=0)return;const D=i<7?1.35:1.75,u=io(cl(a/D)),b=PB[i],x=lp(b[0],p[0],u),y=lp(b[1]-60,p[1],u)-Math.sin(u*Math.PI)*(i<7?46:20),r=i<7?64:84;if(i===7&&u<1)glow(g,x,y,150,'#ffd98a',.7);gear(g,x,y,r,(i===7?1:-1.3)*rot(i)+i*7+(1-u)*-70,GC[i],i+1,{n:i<7?10:13,keep:1,s:lp(.35,1,cl(u*1.8))})})}
function memories(g,t){[[0,-345,8.35,.24],[-108,-330,10.05,.2],[108,-330,10.2,.2],[-210,-300,10.4,.18],[210,-300,10.5,.18]].forEach((m,i)=>{const k=S(t,m[2],m[2]+.6)*(1-S(t,11.2+i*.06,11.9+i*.06));if(k<=0)return;moti(g,{x:1060+m[0],y:760+m[1]+190+(1-k)*30+Math.sin(t*1.6+i)*7,s:m[3],t:t*.6+i,pose:'wave',ex:i%2?'joy':'proud',op:k*.95})})}
function visitor(g,t){const a=out(sg(t,12.45,14.0)),L=S(t,16.6,18.5);
 const G3=[['book',575],['shoe',710],['guitar',845]];
 const goals=()=>G3.forEach(([k,x1],i)=>{const u=out(sg(t,13.0+i*.25,14.4+i*.2));if(u<=0)return;const v=S(t,18.55+i*.38,20.1+i*.36);if(v>=1)return;goal(h('g',{opacity:Math.min(1,u*5)*(1-sg(v,.82,1))},g),k,v>0?lp(x1,230,v):lp(230,x1,u),v>0?lp(FL+18+(i%2)*26,FL-4,v):lp(FL-4,FL+18+(i%2)*26,u),v>0?lp(.72,.34,v):lp(.34,.72,u),t*.75,{walk:(v>0&&v<1)||(u>0&&u<.97)?.8:.0,flip:v>0&&k!=='book',dim:t>16.4?1:0})});
 goals();if(a>0&&L<1)moti(g,{x:L>0?lp(355,230,out(L)):lp(230,355,a),y:L>0?lp(FL+96,FL-2,L):lp(FL-2,FL+96,a),s:L>0?lp(.86,.36,L):lp(.36,.86,a),t:t*.75,walk:L>0?.7:1-sg(t,13.6,14.0),tip:1,case:1,hk:S(t,15.3,16.0),pose:'wave',ex:t<15.2?'joy':'smirk',op:Math.min(1,a*5)*(1-sg(L,.85,1))})}
// ---------- Leo's arms: fixed bones, joints on springs, wrist and fingers follow through ----------
// key: [time, shoulder angle, forearm angle, finger curl, upper-arm foreshortening]. 0 = straight down, + = away from the body, - = across it.
const UA=150,FA=134,SHX=104,SHY=-651,LX=1060,LS=.9,LY=FL+12;
const REST=[17,3,.5,1],FISTUP=[40,-112,1,.86];
const KR=[[0,46,70,.12,1],[2.35,34,82,.04,1],[4.3,...REST],[6.5,35,-154,.8,.74],[9.95,...REST],[21.1,...FISTUP],[23.9,...REST],[26.35,...FISTUP],[29.5,60,88,.06,1],[32,...REST],[38.75,128,170,1,1]];
const KL=[[0,...REST],[2.42,26,104,.04,1],[4.35,...REST],[13.0,46,164,.02,1],[15.35,...REST],[18.5,74,98,.06,1],[20.3,13,-3,.45,1],[21.15,26,-14,1,1],[25.75,24,-2,.5,1],[26.4,26,-14,1,1],[29.6,...REST],[38.83,128,170,1,1]];
const step=(u,w,z)=>{if(u<=0)return 0;const d=w*Math.sqrt(1-z*z);return 1-Math.exp(-z*w*u)*(Math.cos(d*u)+z*w/d*Math.sin(d*u))};
const joint=(K,c,t,w,z)=>{let v=K[0][c];for(let i=1;i<K.length&&K[i][0]<t;i++)v+=(K[i][c]-K[i-1][c])*step(t-K[i][0],w,z);return v};
// calendar: reach, close the fingers on the corner, pull, let go
const COR=[773,962],GR=[23.75,25.0,25.75],pull=t=>{const u=S(t,GR[1],GR[2]);return[COR[0]+u*u*42,COR[1]+u*205]};
const grip=t=>S(t,GR[0],GR[1]-.1)*(1-S(t,GR[2]+.04,GR[2]+.75));
function armAt(s,t){const K=s<0?KL:KR;let a=joint(K,1,t,5.3,.88),f=joint(K,2,t-.07,5.1,.83),c=cl(joint(K,3,t-.03,8,.95)),u=joint(K,4,t,5.3,.95);
 a+=Math.sin(t*1.5+s)*1.1;f+=Math.sin(t*1.5+s-.5)*1.8;
 if(s<0){const e=S(t,13.65,14.0)*(1-S(t,15.05,15.4));f+=Math.sin((t-13.65)*9)*17*e;a+=Math.sin((t-13.65)*8.4-.4)*2.5*e}
 const y=S(t,39.2,39.5)*(1-S(t,40.6,41.2));a+=Math.sin((t-39.2)*7.5)*5*y;f+=Math.sin((t-39.2)*7.5-.5)*7*y;
 if(s<0){const g=grip(t);if(g>0){const P=pull(t),sx=LX-SHX*LS,sy=LY+SHY*LS,vx=P[0]-sx,vy=P[1]-sy,vd=Math.hypot(vx,vy),X=(vx/LS)*(1-34*LS/vd),Y=(vy/LS)*(1-34*LS/vd),d=Math.min(Math.hypot(X,Y),UA+FA-1),th=Math.atan2(-X,Y)*57.3,A=Math.acos(cl((UA*UA+d*d-FA*FA)/(2*UA*d)))*57.3,B=Math.acos(cl((FA*FA+d*d-UA*UA)/(2*FA*d)))*57.3;a=lp(a,th-A,g);f=lp(f,th+B,g);const cc=t<GR[1]?lp(.08,.95,S(t,GR[1]-.2,GR[1]-.02)):lp(.95,.15,S(t,GR[2]-.02,GR[2]+.16));c=lp(c,cc,Math.min(1,g*1.5))}}
 return{a,f,c,u}}
const wrist0=(s,t)=>armAt(s,t).f;
function rigArm(s,t){const q=armAt(s,t),r=v=>v/57.3,E=[s*SHX+s*Math.sin(r(q.a))*UA*q.u,SHY+Math.cos(r(q.a))*UA*q.u],W=[E[0]+s*Math.sin(r(q.f))*FA,E[1]+Math.cos(r(q.f))*FA],held=s<0&&t>GR[1]-.1&&t<GR[2]?0:1;
 return{A:[E,W],v:{c:q.c,m:lp(-1,1,S(q.f,38,84)),i:cl(-(q.f+14)/50),w:Math.max(-24,Math.min(24,(q.f-wrist0(s,t-.09))*.5))*s*held}}}
function leoAt(g,t){const LG=[[0,F('idle')],[21.0,F('hero')],[24.2,F('idle')],[26.35,F('hero')],[31.6,F('idle')],[38.7,F('yes')]],TL=[[0,3],[2.35,7],[4.2,2],[6.6,6],[9.95,-3],[13.2,-4],[18.5,-7],[20.3,-9],[21.1,0],[24.2,-6],[26,3],[29.6,6],[38.75,-5]];
 let i=0;while(i<LG.length-1&&t>=LG[i+1][0])i++;const legs=i?mixP(LG[i-1][1],LG[i][1],io(sg(t,LG[i][0],LG[i][0]+.8))):LG[0][1],dr=16*S(t,20.2,20.9)*(1-S(t,21,21.6)),tilt=joint(TL,1,t,5.5,.9),L=rigArm(-1,t),R=rigArm(1,t);
 const E=[[0,'warm',{px:.8,py:-.4}],[2.3,'worry',{px:.8,py:-.4}],[6.8,'smirk',{px:.3,py:-.8}],[10.0,'warm',{px:0,py:-.8}],[12.5,'warm',{px:-.9}],[13.6,'joy',{}],[15.4,'warm',{px:-.8}],[17,'worry',{px:-.9}],[20.4,'tired',{}],[21.3,'locked',{}],[24.1,'locked',{px:-.8}],[25.8,'proud',{}],[29.6,'fired',{px:.9}],[38.8,'joy',{}]];let e=0;while(e<E.length-1&&t>=E[e+1][0])e++;
 soft(g,LX,FL+18,165);leo(g,{x:LX,y:LY,s:LS,pose:{lL:legs.lL,lR:legs.lR,drop:dr,tilt:tilt+Math.sin(t*1.1)*1.2,rig:1,aL:L.A,aR:R.A,vL:L.v,vR:R.v,hL:'',hR:''},ex:EXb(E[e][1],t,E[e][2]),rim:'#fff0d8',sh:'#4a1766'})}
function cap(t){const i=CAPS.findIndex((c,i)=>t>=c[0].s-.08&&t<(CAPS[i+1]?Math.min(CAPS[i+1][0].s-.08,c[c.length-1].e+.7):c[c.length-1].e+.5));if(i<0)return;const c=CAPS[i],e=h('text',{x:540,y:250,'text-anchor':'middle','font-size':76,stroke:INK,'stroke-width':15,'stroke-linejoin':'round','paint-order':'stroke',opacity:sg(t,c[0].s-.08,c[0].s+.04)},root);c.forEach((w,j)=>{const on=t>=w.s-.03&&t<(c[j+1]?c[j+1].s-.03:9e9);h('tspan',{fill:on?'#ffe02e':'#ffffff'},e).textContent=w.w+(j<c.length-1?' ':'')})}
function draw(T){T=cl(T,0,TT-.001);const t=Math.min(scene(T),41.99);UID=0;gid=0;root.textContent='';defs=h('defs',{},root);
 const c=camAt(T),p=camAt(T-1/60),vx=Math.abs(c[0]-p[0])*c[2],vz=Math.abs(c[2]/p[2]-1)*420,B=h('g',{},root),bx=Math.max(vx*.24,vz*.22),by=vz*.22;
 if(bx>2.2){const F=h('filter',{id:'mb',filterUnits:'userSpaceOnUse',x:-60,y:-60,width:1200,height:2040,'color-interpolation-filters':'sRGB'},defs);h('feGaussianBlur',{stdDeviation:`${n(Math.min(16,bx-1.5))} ${n(Math.min(7,Math.max(0,by-1)))}`},F);B.setAttribute('filter','url(#mb)')}
 const g=cam(...c);B.appendChild(g);room(g,t,c[0]);
 const op=S(t,11.75,12.5)*(1-S(t,20.15,20.9));door(g,op);if(op>0)glow(g,230,FL-380,420,'#ffe2a8',.35*op*(1-S(t,15,16.5)));cal(g,t);win(g,t);board(g,t);torn(g,t);leoAt(g,t);memories(g,t);visitor(g,t);
 cap(T)}
