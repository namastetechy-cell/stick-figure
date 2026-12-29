const DUR=36.2,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),sg=(t,a,b)=>cl((t-a)/(b-a)),io=k=>k*k*(3-2*k),out=k=>1-Math.pow(1-k,3),lp=(a,b,k)=>a+(b-a)*k;
const pop=k=>k<=0?0:k>=1?1:1+2.2*Math.pow(k-1,3)+1.2*Math.pow(k-1,2);
const mixP=(a,b,k)=>{const o={};for(const q in a)o[q]=typeof a[q]==='number'?lp(a[q],b[q]??a[q],k):Array.isArray(a[q])&&b[q]?a[q].map((p,i)=>p.map((v,j)=>lp(v,b[q][i][j],k))):k<.5?a[q]:b[q]??a[q];return Object.assign({},b,o)};
const F=n=>Object.assign({tilt:0,drop:0,lL:[[-72,-228],[-80,-44]],lR:[[72,-228],[80,-44]]},POSE[n]);
let root,defs,gid=0;
const grad=(st,rad,a={})=>{const id='G'+gid++,g=h(rad?'radialGradient':'linearGradient',Object.assign({id},rad?{}:{x1:0,y1:0,x2:0,y2:1},a),defs);st.forEach(q=>h('stop',{offset:q[0],'stop-color':q[1],'stop-opacity':q[2]??1},g));return`url(#${id})`};
const rect=(p,x,y,w,hh,f,o={})=>h('rect',Object.assign({x,y,width:w,height:hh,fill:f},o),p);
const glow=(p,x,y,r,c,o=1)=>h('circle',{cx:x,cy:y,r,fill:grad([[0,c,.9],[.4,c,.35],[1,c,0]],1),opacity:o},p);
function text(p,x,y,t,z,k=1,c='#fff',o={}){if(k<=0)return;const g=h('g',{transform:`translate(${x},${y+(1-out(cl(k)))*46}) rotate(${o.rot||0}) scale(${o.s||1})`,opacity:cl(k*1.6)*(o.op??1)},p);h('text',{'text-anchor':o.a||'middle','font-size':z,fill:c,stroke:o.st||'#150a26','stroke-width':o.sw??z*.16,'stroke-linejoin':'round','paint-order':'stroke','letter-spacing':1.5},g).textContent=t;return g}
const cam=(x,y,s,sx=0,sy=0)=>h('g',{transform:`translate(${540+sx},${960+sy}) scale(${s}) translate(${-x},${-y})`},root);
const shake=(t,a)=>[Math.sin(t*71)*a,Math.cos(t*83)*a];
const blink=(t,p=2.7)=>{const k=(t%p)/.16;return k<1?Math.abs(k-.5)*2:1};
