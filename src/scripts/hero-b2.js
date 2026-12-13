// Hero B2: interactive CSS 3D tower. Ported from the approved preview; classes prefixed hb- to isolate from the site.
if(document.querySelector('#hb-hero')){

const $=s=>document.querySelector(s),rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const root=document.documentElement,hero=$('#hb-hero'),tw=$('#hb-tw'),scene=$('#hb-scene'),stage=$('#hb-stage');
const W=250,H=24,G=14,N=11,TOT=N*(H+G);
const FL=[
['Entrances and lobby','Access control','Smart locks and keys at every entrance, with each opening recorded.'],
['Data centres','Sector','Cabinet and cage locks that show who opened what, and when.'],
['Telecoms','Sector','Distributed sites and cabinets secured with keys that can be set per person and withdrawn without changing a lock.'],
['Banking and finance','Sector','Branches, vaults and cash rooms where proof of access matters.'],
['Oil and gas','Sector','Industrial sites that need hardened access control and fire protection.'],
['Facility management','Sector','One supplier for locks, alarms and upkeep across a portfolio of buildings.'],
['Retail','Sector','Practical locking and fire protection for stores and back rooms.'],
['Logistics','Sector','Access control and fire safety for warehouses and distribution sites.'],
['Fire detection','Fire safety','Detection and alarm points installed, tested and maintained as one system.'],
['Façade and cladding','Façade','Cladding, branding and the building skin, installed at height.'],
['Roof and crown','Façade','Tower-top structures and signage fitted by trained teams.']];
const SEC=['Telecoms','Banking','Oil and gas','Data centres','Facilities','Retail','Logistics'];
// geometry
function box(w,d,h,cls){const f=document.createElement('div');f.className=cls||'';f.style.cssText='position:absolute;left:0;top:0;transform-style:preserve-3d;width:0;height:0';
 const mk=(c,wd,ht,tr)=>{const e=document.createElement('div');e.className='hb-fc '+c;e.style.cssText=`width:${wd}px;height:${ht}px;left:${-wd/2}px;top:${-ht/2}px;transform:${tr}`;f.appendChild(e);return e};
 mk('hb-sd',w,h,`translateZ(${d/2}px)`);mk('hb-sd',w,h,`rotateY(180deg) translateZ(${d/2}px)`);mk('hb-sd',d,h,`rotateY(90deg) translateZ(${w/2}px)`);mk('hb-sd',d,h,`rotateY(-90deg) translateZ(${w/2}px)`);
 mk('hb-tp',w,d,`rotateX(90deg) translateZ(${h/2}px)`);mk('hb-tp',w,d,`rotateX(-90deg) translateZ(${h/2}px)`);return f}
const ey=(v,extra='')=>`translateY(calc(${v}px * var(--ex,1)))${extra}`;
const plane=(cls,size,y)=>{const e=document.createElement('div');e.className=cls;e.style.cssText=`width:${size}px;height:${size}px;left:${-size/2}px;top:${-size/2}px;transform:${ey(y,' rotateX(90deg)')}`;tw.appendChild(e)};
plane('hb-gg',900,TOT/2+30);plane('hb-gp',640,TOT/2+30);plane('hb-ring',330,TOT/2+30);plane('hb-ring',440,TOT/2+30);
const floors=[];
for(let i=0;i<N;i++){const f=box(W,W,H,'hb-fl');f.style.setProperty('--i',i);f.style.transform=ey(TOT/2-(i+.5)*(H+G));
 const d=document.createElement('div');d.className='hb-dr';f.firstChild.appendChild(d);f.dataset.i=i;tw.appendChild(f);floors.push(f)}
const core=box(46,46,TOT-G,'hb-core');core.style.transform=`translateY(${-G/2}px)`;tw.appendChild(core);
const crown=box(70,70,60,'hb-crown');crown.style.transform=ey(-TOT/2-40);tw.appendChild(crown);
const beam=document.createElement('div');beam.className='hb-beam';beam.style.cssText=`width:${W*1.5}px;height:${W*1.5}px;left:${-W*.75}px;top:${-W*.75}px;--bt:${-TOT}px;transform:translateY(${TOT/2}px) rotateX(90deg)`;tw.appendChild(beam);
// billboard labels
const mkl=(cls,html)=>{const e=document.createElement('div');e.className='hb-lbl';e.innerHTML=`<div class="${cls}">${html}</div>`;tw.appendChild(e);return e};
const ringL=SEC.map(s=>mkl('hb-sec',s));
const PK=10,pks=Array.from({length:PK},()=>mkl('hb-pk',''));
const stag=mkl('hb-stag','');
// state
let ry=-32,rx=-20,rxT=-20,ex=1,exT=1,orb=0,intro=rm?1:0,sel=-1,hov=-1,drag=false,paused=rm,off=false,last=performance.now(),clk=0;
const R=265;
function render(){
 const e=1-Math.pow(1-intro,3),ryv=ry-(1-e)*220;
 tw.style.transform=`rotateX(${rx}deg) rotateY(${ryv}deg)`;tw.style.setProperty('--ex',ex.toFixed(3));
 scene.style.setProperty('--zi',((.6+.4*e)*(1-(ex-1)*.4)).toFixed(3));
 const bb=`rotateY(${-ryv}deg) rotateX(${-rx}deg) translate(-50%,-50%)`,th=ryv*Math.PI/180,gy=(TOT/2+30)*ex;
 ringL.forEach((l,i)=>{const a=i*2*Math.PI/SEC.length+orb,x=R*Math.sin(a),z=R*Math.cos(a),zd=-x*Math.sin(th)+z*Math.cos(th);
  l.style.transform=`translate3d(${x.toFixed(1)}px,${gy.toFixed(1)}px,${z.toFixed(1)}px) ${bb}`;l.style.opacity=(.12+.88*(zd/R+1)/2).toFixed(2)});
 pks.forEach((p,j)=>{if(rm){p.style.display='none';return}const q=((clk*.00014)+j/PK)%1,a=q*Math.PI*5+j*1.7,r=W/2+30,y=(TOT/2-q*TOT)*ex;
  p.style.transform=`translate3d(${(r*Math.sin(a)).toFixed(1)}px,${y.toFixed(1)}px,${(r*Math.cos(a)).toFixed(1)}px) ${bb}`;p.style.opacity=Math.sin(q*Math.PI).toFixed(2)});
 if(sel>=0){const y=(TOT/2-(sel+.5)*(H+G))*ex;stag.style.transform=`translate3d(${W/2+90}px,${y.toFixed(1)}px,0) ${bb}`}
}
function loop(now){const dt=Math.min(40,now-last);last=now;clk+=dt;
 if(intro<1)intro=Math.min(1,intro+dt/2400);
 if(!drag&&!paused&&!off&&sel<0)ry+=dt*.0085;
 if(!drag)rx+=(rxT-rx)*Math.min(1,dt/160);
 ex+=(exT-ex)*Math.min(1,dt/170);orb-=dt*.00028;
 render();requestAnimationFrame(loop)}
if(rm){ex=exT;render()}else requestAnimationFrame(loop);
const redraw=()=>{if(rm){ex=exT;render()}};
// pointer
let sx=0,sy=0,moved=0,lx=0,ly=0;
stage.addEventListener('pointerdown',e=>{drag=true;sx=lx=e.clientX;sy=ly=e.clientY;moved=0;stage.classList.add('hb-dragging')});
addEventListener('pointermove',e=>{
 if(drag){ry+=(e.clientX-lx)*.45;rx=Math.max(-52,Math.min(-4,rx+(e.clientY-ly)*.2));rxT=rx;moved=Math.max(moved,Math.hypot(e.clientX-sx,e.clientY-sy));lx=e.clientX;ly=e.clientY;redraw();return}
 const r=stage.getBoundingClientRect();if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom){rxT=-20+((e.clientY-r.top)/r.height-.5)*-10}
 const f=e.target.closest&&e.target.closest('.hb-fl');const h=f?+f.dataset.i:-1;if(h!==hov){hov=h;floors.forEach((x,i)=>x.classList.toggle('hb-hov',i===h));stage.classList.toggle('hb-over',h>=0)}});
addEventListener('pointerup',e=>{if(!drag)return;drag=false;stage.classList.remove('hb-dragging');
 if(moved<6){const f=e.target.closest&&e.target.closest('.hb-fl');if(f)pick(+f.dataset.i)}});
// floor selection
const card=$('#hb-card'),dots=$('#hb-fdots');
FL.forEach((f,i)=>{const b=document.createElement('button');b.setAttribute('aria-label','Floor '+(i+1)+': '+f[0]);b.setAttribute('aria-pressed','false');b.title=f[0];b.onclick=()=>pick(i);dots.appendChild(b)});
function pick(i){i=(i+N)%N;sel=i;floors.forEach((x,j)=>x.classList.toggle('hb-sel',j===i));[...dots.children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 $('#hb-cn').textContent=String(i+1).padStart(2,'0')+' / '+N+'  ·  '+FL[i][1].toUpperCase();$('#hb-ct').textContent=FL[i][0];$('#hb-cp').textContent=FL[i][2];
 stag.firstChild.textContent=String(i+1).padStart(2,'0')+'  '+FL[i][0];stag.firstChild.classList.add('hb-on');card.classList.add('hb-show');hero.classList.add('hb-paused');redraw()}
function unpick(){sel=-1;floors.forEach(x=>x.classList.remove('hb-sel'));[...dots.children].forEach(b=>b.setAttribute('aria-pressed','false'));stag.firstChild.classList.remove('hb-on');card.classList.remove('hb-show');hero.classList.toggle('hb-paused',paused||off);redraw()}
$('#hb-cx').onclick=unpick;$('#hb-cprev').onclick=()=>pick(sel-1);$('#hb-cnext').onclick=()=>pick(sel+1);
addEventListener('keydown',e=>{if(e.key==='Escape'&&sel>=0)unpick()});
// explode
const exb=$('#hb-exb');exb.onclick=()=>{const on=exb.getAttribute('aria-pressed')!=='true';exb.setAttribute('aria-pressed',on);exb.textContent=on?'Assemble':'Explode view';exT=on?1.7:1;redraw()};
// scale
function sc(){const w=innerWidth;scene.style.setProperty('--sc',w>900?Math.min(1,innerHeight/900+.1):.5)}sc();addEventListener('resize',sc);
new IntersectionObserver(([en])=>{off=!en.isIntersecting;hero.classList.toggle('hb-paused',off||paused||sel>=0)},{threshold:.2}).observe(hero);
// modes and copy
const MODES=['access','fire','facade','maint'];
const HEAD=[['Every door.','Every key.','Accounted for.'],['Ready before','it is','needed.'],['Branded','at every','height.'],['Built once.','Kept','performing.']];
const SUB=['Smart keys and locks that log every opening, with rights you can change from one place.','Detection, alarm and suppression designed as one system, then tested and maintained.','Cladding and branding installed at height by the same team that designs it.','We keep servicing what we install, so the building performs long after handover.'];
const tabs=[...document.querySelectorAll('.hb-t')],h1=$('#hb-h1'),sub=$('#hb-sub');let cur=-1;
const paint=i=>{h1.innerHTML=HEAD[i].map(l=>`<span class="hb-l"><span>${l}</span></span>`).join('');sub.textContent=SUB[i]};
function go(n){const i=(n+4)%4;if(i===cur)return;const first=cur<0;cur=i;MODES.forEach((m,j)=>hero.classList.toggle('hb-m-'+m,j===i));
 tabs.forEach((t,j)=>{t.setAttribute('aria-pressed',j===i);if(j===i){const b=t.querySelector('i');b.style.animation='none';void b.offsetWidth;b.style.animation=''}});
 if(sel>=0)unpick();
 if(first||rm){paint(i);return}
 h1.classList.add('hb-out');sub.classList.add('hb-out');setTimeout(()=>{paint(i);h1.classList.remove('hb-out');sub.classList.remove('hb-out')},230)}
tabs.forEach((t,i)=>t.addEventListener('click',()=>go(i)));
$('#hb-rail').addEventListener('animationend',e=>{if(e.animationName==='hb-fill')go(cur+1)});
const pz=$('#hb-pz');pz.addEventListener('click',()=>{paused=!paused;pz.setAttribute('aria-pressed',paused);pz.setAttribute('aria-label',paused?'Play':'Pause');hero.classList.toggle('hb-paused',paused||sel>=0)});
if(rm){hero.classList.add('hb-static');pz.hidden=true}
// theme
go(0);

}
