// Opening animation: run in, butterfly kick, spin, K kick, logo.
(() => {
/* Kick: joint keyframes solved to limbs, ending in the logo's own silhouette */
const R=Math.PI/180, G=815;
// t, pelvis, torso angle, head angle, leg A, leg B, plant arm, free arm: numbers = [angle,length], {g} = planted
const S=1.39;
const turn=k=>{const f=x=>[x[0]-360,x[1]],m=x=>x.g?x:f(x);return[k[0],k[1],k[2]+360,k[3]+360,m(k[4]),m(k[5]),k[6],[k[7][0]+360,k[7][1]],720,-360,0,360]};
const K=[];
{ const g=[[73,281],[90,270],[108,293],[134,262],[150,190],[118,165],[80,185],[58,255]],w=([a,l])=>[180-a,l];
for(let i=0;i<8;i++){const a=(i+4)%8,b=i%8,c=60*Math.cos(a*Math.PI/4);K.push([i*.07,[862+87*(8-i),i%4===3?532:546],-110,-116,w(g[a]),w(g[b]),[105+c,106],[105-c,106],180])} }
K.push(
[.56,[862,547],-120,-126,[30,200],{g:[780,G]},[60,120],[150,120],184],
[.72,[795,578],-170,-172,[30,300],{g:[780,G]},[110,140],[170,140],200],
[.86,[750,520],-184,-184,[-23,303],{g:[780,G]},[60,166],[150,160],228,0,150],
[.96,[708,455],-112,-112,[-92,290],[40,296],[20,166],[190,166],258,0,104],
[1.08,[664,418],-62,-62,[-194,303],[-48,272],[-22,168],[206,168],292,0,104],
[1.2,[628,440],-14,-10,[-244,298],[-112,298],[-10,168],[196,166],325,0,160],
[1.34,[604,514],-2,-6,{g:[610,G]},[-176,303],[20,150],[120,150],345,-360],
[1.46,[586,545],6,4,{g:[610,G]},[-203,300],[50,140],[85,145],362,-360],
[1.62,[545,562],62,62,{g:[610,G]},{g:[410,G]},[110,110],[140,110],410,-360,98],
[1.79,[495,556],185,190,{g:[600,G]},{g:[410,G]},[165,110],[195,100],500,-360,138],
[1.95,[458,546],262,264,{g:[530,G]},{g:[410,G]},[225,90],[240,85],600,-360,172],
[2.11,[446,552],335,335,{g:[470,G]},{g:[410,G]},[385,115],[300,105],680,-360,165],
[2.25,[442,560],382,374,{g:[470,G]},[-200,290],[422,165],[330,140],720,-360]);
K.push(...[
[1.02, [452,536], 52, 24,{g:[470,G]},[186,285],{g:[530,G]},[-70,150]],
[1.26, [478,494], 71, 10,[128,285],[262,300],{g:[530,G]},[-62,165]],
[1.48, [490,480], 76, 0, [196,262],[330,302],{g:[530,G]},[-52,172]],
[1.62, [493,476], 77,-4, [231,306],[363,304],{g:[530,G]},[-47,174]],
[1.8,  [487,480], 76,-3, [227,303.6],[357,303.6],{g:[530,G]},[-48.5,173]]].map(k=>turn([k[0]+S,...k.slice(1)])));
const add=(p,a,l)=>[p[0]+Math.cos(a*R)*l,p[1]+Math.sin(a*R)*l];
const pol=(o,q,near)=>{let a=Math.atan2(q[1]-o[1],q[0]-o[0])/R;while(a<near-180)a+=360;while(a>near+180)a-=360;return[a,Math.hypot(q[0]-o[0],q[1]-o[1])]};
const KK=K.map(k=>{const n=add(k[1],k[2],k[10]||176);return{t:k[0],v:[...k[1],k[2],k[3],...(k[4].g?pol(k[1],k[4].g,90+(k[9]||0)):k[4]),...(k[5].g?pol(k[1],k[5].g,90+(k[9]||0)):k[5]),...(k[6].g?pol(n,k[6].g,90+(k[11]||0)):k[6]),...k[7],k[8],k[10]||176],g:[k[4].g,k[5].g,k[6].g]}});
function pose(t){t=Math.max(0,Math.min(S+1.8,t));let i=0;while(i<KK.length-2&&t>=KK[i+1].t)i++;
const a=KK[i],b=KK[i+1],z=KK[Math.max(0,i-1)],y=KK[Math.min(KK.length-1,i+2)],h=b.t-a.t,u=(t-a.t)/h,u2=u*u,u3=u2*u;
const v=a.v.map((p,j)=>{const q=b.v[j],m=i?(q-z.v[j])/(b.t-z.t)*h:0,n=i<KK.length-2?(y.v[j]-p)/(y.t-a.t)*h:0;return(2*u3-3*u2+1)*p+(u3-2*u2+u)*m+(3*u2-2*u3)*q+(u3-u2)*n});
const P=[v[0],v[1]],N=add(P,v[2],v[13]),pick=(k,o,j)=>a.g[k]&&b.g[k]?[a.g[k][0]+(b.g[k][0]-a.g[k][0])*u,a.g[k][1]-Math.min(26,Math.abs(b.g[k][0]-a.g[k][0])*.4)*Math.sin(u*Math.PI)]:add(o,v[j],v[j+1]);
return{P,N,H:add(N,v[3],80),A:pick(0,P,4),B:pick(1,P,6),L:pick(2,N,8),F:add(N,v[10],v[11]),ta:v[2],fc:v[12]*R}}
function cap(a,r,b,s){const d=Math.hypot(b[0]-a[0],b[1]-a[1])||1,th=Math.atan2(b[1]-a[1],b[0]-a[0]),f=Math.acos(Math.max(-1,Math.min(1,(r-s)/d))),p=(c,q,w)=>(c[0]+Math.cos(w)*q).toFixed(1)+' '+(c[1]+Math.sin(w)*q).toFixed(1);
return`M${p(a,r,th+f)}A${r} ${r} 0 1 1 ${p(a,r,th-f)}L${p(b,s,th-f)}A${s} ${s} 0 0 1 ${p(b,s,th+f)}Z`}
function mid(a,b,l1,l2,s){const d=Math.min(Math.hypot(b[0]-a[0],b[1]-a[1]),l1+l2-.5),x=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-x*x)),w=Math.atan2(b[1]-a[1],b[0]-a[0]);return[a[0]+Math.cos(w)*x-Math.sin(w)*h*s,a[1]+Math.sin(w)*x+Math.cos(w)*h*s]}
const lerp=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
function leg(P,F,toe,fx){const D=Math.hypot(F[0]-P[0],F[1]-P[1]);if(D>303)F=[P[0]+(F[0]-P[0])*303/D,P[1]+(F[1]-P[1])*303/D];const k=mid(P,F,153,151,-Math.max(-1,Math.min(1,fx*2))),c=lerp(k,F,.86),w=Math.atan2(F[1]-k[1],F[0]-k[0])/R,tip=toe===null?[F[0]+40*fx,F[1]+4]:add(F,w+toe,40);return cap(P,46,k,35)+cap(k,35,c,27)+cap(c,14,F,13)+cap(F,13,tip,8)}
function arm(N,F,s){const e=mid(N,F,85,84,s),c=lerp(e,F,.8);return cap(N,29,e,25)+cap(e,25,c,21)+cap(c,12,F,13)}
function draw(t){const p=pose(t),q=pose(t-.09),toe=(-50+44*Math.max(0,Math.min(1,(t-S-.85)/.4),Math.min(1,(t-.7)/.12)))*(t<1?-1:1);
const g=p.A[1]>G-30?null:toe,h=p.B[1]>G-30?null:toe;
const back=add(p.P,p.ta+90,34*(Math.cos(p.fc)<0?-1:1)),cl=(x)=>Math.max(-38,Math.min(38,x)),dv=[cl((q.P[0]-p.P[0])*1.2),cl((q.P[1]-p.P[1])*1.2)],T1=[back[0]-34+dv[0],back[1]+62+dv[1]],T2=[back[0]-12+dv[0]*1.4,back[1]+74+dv[1]];
const sp=Math.sin(p.fc)*40,fx=Math.cos(p.fc),bx=Math.max(-1,Math.min(1,fx*2)),o=(c,m)=>add(c,p.ta+90,m),N1=o(p.N,sp),N2=o(p.N,-sp),P1=o(p.P,sp*.55),P2=o(p.P,-sp*.55);
return cap(P1,48,N1,44)+cap(P2,48,N2,44)+cap(p.P,50,p.N,48)+cap(N1,34,N2,34)+leg(P1,p.A,g,fx)+leg(P2,p.B,h,fx)+arm(N1,p.L,bx)+arm(N2,p.F,bx)+cap(p.N,22,p.H,20)+cap(p.H,37,add(p.H,Math.atan2(p.H[1]-p.N[1],p.H[0]-p.N[0])/R,10),34)+(t<S+1.7&&(t<.8||t>2.12)?cap(back,7,T1,6)+cap(back,7,T2,6):'')}


class Kick {
constructor() { this.el = {}; document.querySelectorAll('[data-ref]').forEach((e) => { this.el[e.dataset.ref] = e; }); }
stop() { cancelAnimationFrame(this.raf); const e = this.el; if (!e.svgRef) return; e.svgRef.style.display = 'none'; e.panelRef.style.display = 'none'; e.markRef.style.opacity = 1; }
start() { cancelAnimationFrame(this.raf); const e = this.el; if (!e.svgRef || !e.manRef) return; e.svgRef.style.display = 'block'; e.panelRef.style.display = 'block'; e.markRef.style.opacity = 0; const t0 = performance.now(); const tick = (n) => { const T = Math.max(0, (n - t0) / 1000); if (T >= 6.93) { this.stop(); return; } this.frame(T); this.raf = requestAnimationFrame(tick); }; this.frame(0); this.raf = requestAnimationFrame(tick); }
frame(W) {
const T = W - 1.632, e = this.el, c = (a, b) => Math.max(0, Math.min(1, (T - a) / (b - a))), io = (u) => u * u * (3 - 2 * u), out = (u) => 1 - Math.pow(1 - u, 3), set = (n, k, v) => e[n].setAttribute(k, v);
const k = W < 2.25 ? W + 0.2 - 0.84 * io(Math.max(0, Math.min(1, (W - 0.45) / 1.8))) : S + (T - 0.35) * 0.82, m = c(2.32, 2.44);
set('manRef', 'd', draw(k)); set('manRef', 'opacity', m < 1 ? 1 : 0); set('endRef', 'opacity', m); set('shRef', 'opacity', c(2.6, 3));
[['g1', 0.05, 0.6], ['g2', 0.1, 0.38], ['g3', 0.15, 0.2]].forEach(([n, d, o]) => { set(n, 'd', draw(k - d)); set(n, 'opacity', o * (1 - c(2.35, 2.6))); });
const u = c(2.2, 2.75), v = u - 1; set('discRef', 'r', u ? Math.max(0, 303 * (1 + 2.4 * v * v * v + 1.4 * v * v)) : 0);
set('outRef', 'stroke-dasharray', io(c(2.55, 3.2)) * 100 + ' 100'); set('inRef', 'stroke-dasharray', io(c(2.55, 3.2)) * 100 + ' 100');
set('bandRef', 'opacity', c(2.8, 3.2)); set('wordRef', 'opacity', c(2.95, 3.35)); set('wordRef', 'transform', 'rotate(' + (-28 * (1 - out(c(2.95, 3.6)))) + ' 498 497)');
const f = io(c(4.5, 5.2)); let tf = 'none';
e.svgRef.style.transform = 'none';
const pad = 0.92, b = e.svgRef.getBoundingClientRect(), q = e.markRef.getBoundingClientRect(), z = e.svgRef.clientWidth ? b.width / e.svgRef.clientWidth : 1, side = Math.min(b.width, b.height);
const dx = (q.left + q.width / 2 - b.left - b.width / 2) / z, dy = (q.top + q.height / 2 - b.top - b.height / 2) / z, s = pad + (q.width / side - pad) * f;
tf = 'translate(' + dx * f + 'px,' + dy * f + 'px) scale(' + s + ')'; e.svgRef.style.transform = tf; e.svgRef.style.clipPath = f ? 'none' : 'inset(-4.35% -100% -4.35% -4.35%)';
e.panelRef.style.clipPath = 'inset(0 0 ' + f * 100 + '% 0)';
}
}
const kick = new Kick(), still = matchMedia('(prefers-reduced-motion: reduce)');
still.addEventListener('change', () => { if (still.matches) kick.stop(); });
document.getElementById('replay').addEventListener('click', () => kick.start());
if (!still.matches) kick.start();
})();
