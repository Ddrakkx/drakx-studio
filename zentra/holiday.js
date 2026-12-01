/* Зимова атмосфера Zentra (для нового дизайну).
   Вмикається саме в межах дат і саме вимикається. Перегляд поза датами: ?xmas=1 увімкнути, ?xmas=0 вимкнути. */
(()=>{
'use strict';
const FROM=new Date(2026,10,30);  // з 30 листопада
const TO=new Date(2027,0,8);      // до 7 січня включно
const q=/[?&]xmas=(\d)/.exec(location.search),now=new Date();
if(q?q[1]==='0':!(now>=FROM&&now<TO))return;
const root=document.documentElement,st=document.querySelector('.stick'),hero=document.querySelector('.hero'),contact=document.querySelector('.contact');
if(!st)return;
root.classList.add('xm');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,small=innerWidth<861;
const css=document.createElement('style');
css.textContent=`
.xm canvas.snow{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}
.xm .contact canvas.snow{z-index:1}
/* іній: холодне світло по верхньому краю скла і темних карток */
.xm .isl,.xm .day li{box-shadow:inset 0 0 0 1px rgba(214,232,255,.2),inset 0 1.5px 0 rgba(235,245,255,.6),inset 0 18px 30px -18px rgba(205,228,255,.4),0 24px 60px rgba(0,0,0,.5)}
.xm .svc.bot::before,.xm .bundle::before{content:"";position:absolute;inset:0 0 auto;height:150px;pointer-events:none;background:radial-gradient(60% 100% at 22% 0,rgba(205,226,255,.22),transparent 70%),radial-gradient(46% 80% at 78% 0,rgba(205,226,255,.15),transparent 70%)}
.xm .top{box-shadow:inset 0 0 0 1px rgba(214,232,255,.18),inset 0 1.5px 0 rgba(235,245,255,.5)}
.xm .wish{display:block;width:100%;color:#1b1b1b;font-weight:600;font-size:clamp(20px,2vw,30px);letter-spacing:-.03em;padding-bottom:14px}`;
document.head.append(css);
const f=document.querySelector('footer');if(f){const w=document.createElement('span');w.className='wish';w.textContent='Теплих свят і вдалого нового року';f.prepend(w)}
if(reduce||(navigator.connection||{}).saveData)return;
/* сніжинка малюється один раз; три глибини: дальні дрібні, в фокусі, великі розмиті перед камерою */
const dot=(soft)=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(soft?.25:.5,`rgba(255,255,255,${soft?.42:.85})`);g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return c};
const cold=dot(0),blur=dot(1),tint=(s,c)=>{const k=document.createElement('canvas');k.width=k.height=64;const x=k.getContext('2d');x.drawImage(s,0,0);x.globalCompositeOperation='source-in';x.fillStyle=c;x.fillRect(0,0,64,64);return k};
const C=tint(cold,'#dfeaff'),B=tint(blur,'#cfe0ff'),W=tint(cold,'#ffb27a'),WB=tint(blur,'#ff9a55');
function snow(box,n,glow){const c=document.createElement('canvas');c.className='snow';c.setAttribute('aria-hidden','true');const x=c.getContext('2d');let w=0,h=0,on=false,raf=0,t0=0,slow=0;box.append(c);
 const F=Array.from({length:n},()=>{const z=Math.random();return{x:Math.random(),y:Math.random(),z,s:z<.62?.8+z*1.8:z<.93?2+Math.random()*1.8:9+Math.random()*17,v:z<.62?.018+z*.03:z<.93?.05+Math.random()*.03:.11+Math.random()*.05,p:Math.random()*6.28,a:z<.62?.34:z<.93?.8:.13}});
 const size=()=>{const r=box.getBoundingClientRect(),k=Math.min(1,1280/r.width);w=c.width=Math.round(r.width*k);h=c.height=Math.round(r.height*k)};size();addEventListener('resize',size);
 const draw=ms=>{raf=on&&!c.hold?requestAnimationFrame(draw):0;if(!raf)return;const dt=Math.min(.05,(ms-t0)/1000||.016);if(t0&&dt>.034)slow++;else slow=Math.max(0,slow-.25);t0=ms;if(slow>40&&F.length>24){F.length=Math.floor(F.length*.6);slow=0}
  x.clearRect(0,0,w,h);const isl=glow&&document.getElementById('isl'),gx=isl?parseFloat(isl.style.getPropertyValue('--ix'))/innerWidth*w:0,gy=isl?parseFloat(isl.style.getPropertyValue('--iy'))/box.clientHeight*h:0;
  for(const p of F){p.y+=p.v*dt;p.x+=Math.sin(ms*.0006+p.p)*.012*dt+.006*dt;if(p.y>1.06){p.y=-.06;p.x=Math.random()}if(p.x>1.05)p.x=-.05;const X=p.x*w,Y=p.y*h;let warm=0;if(glow){const d=Math.hypot(X-gx,(Y-gy)*.8);warm=Math.max(0,1-Math.abs(d-h*.3)/(h*.26))}const big=p.z>=.93,s=p.s*(w/1280)*(innerWidth<861?2.1:1.15);x.globalAlpha=p.a*(1-warm*.75);x.drawImage(big?B:C,X-s,Y-s,s*2,s*2);if(warm>.05){x.globalAlpha=p.a*warm*.9;x.drawImage(big?WB:W,X-s,Y-s,s*2,s*2)}}x.globalAlpha=1};
 c.wake=()=>{if(on&&!c.hold&&!raf){t0=0;raf=requestAnimationFrame(draw)}};new IntersectionObserver(e=>{on=e[0].isIntersecting;c.wake()}).observe(box);return c}
const c1=snow(st,small?70:170,true);if(contact)snow(contact,small?40:90,false);
/* на макрокадрах фільму сніг зупиняється зовсім: плавність фільму важливіша */
addEventListener('scroll',()=>{const r=hero.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/(r.height-innerHeight)));const o=p<.1?1-p*10:p>.88?Math.min(1,(p-.88)*12):0;c1.style.opacity=o;c1.hold=!o;c1.wake()},{passive:true});
})();
