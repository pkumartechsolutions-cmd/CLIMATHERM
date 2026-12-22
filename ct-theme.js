(()=>{
const d=document,$=s=>d.querySelector(s),$$=s=>[...d.querySelectorAll(s)];
d.documentElement.classList.add('js');
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const hd=$('.hd'),onScroll=()=>hd.classList.toggle('scrolled',scrollY>10);addEventListener('scroll',onScroll,{passive:true});onScroll();
const toggle=(btn,el)=>{const o=el.classList.toggle('open');btn.setAttribute('aria-expanded',o)};
const burger=$('.burger'),nav=$('#nav');burger.onclick=()=>toggle(burger,nav);
const drop=$('.drop'),db=drop.querySelector('button');db.onclick=()=>toggle(db,drop);
const shut=()=>{drop.classList.remove('open');db.setAttribute('aria-expanded',false)};
d.addEventListener('click',e=>{if(!drop.contains(e.target))shut()});d.addEventListener('keydown',e=>{if(e.key==='Escape')shut()});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}),{threshold:.08});
$$('.reveal').forEach(e=>io.observe(e));
if(!still)$$('[data-n]').forEach(el=>{const end=+el.dataset.n,suf=el.textContent.replace(/\d/g,'');let t0;const step=t=>{t0??=t;const p=Math.min((t-t0)/1100,1);el.textContent=Math.round(end*p)+suf;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)});
const slides=$$('.slide');let s=0;if(slides.length&&!still)setInterval(()=>{slides[s].classList.remove('on');s=(s+1)%slides.length;slides[s].classList.add('on')},5000);
const tabs=$$('[role=tab]');
const pick=i=>tabs.forEach((t,j)=>{t.setAttribute('aria-selected',i===j);t.tabIndex=i===j?0:-1;d.getElementById(t.getAttribute('aria-controls')).hidden=i!==j});
tabs.forEach((t,i)=>{t.onclick=()=>pick(i);t.onkeydown=e=>{const k={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1}[e.key];if(k){e.preventDefault();const n=(i+k+tabs.length)%tabs.length;pick(n);tabs[n].focus()}}});
if(tabs.length)pick(0);
const q=$('#q');if(q){let cat='';const run=()=>{let n=0;$$('.card').forEach(c=>{const ok=(!cat||c.dataset.cat===cat)&&c.dataset.q.includes(q.value.trim().toLowerCase());c.hidden=!ok;if(ok){n++;c.classList.add('seen')}});$('#none').hidden=n>0};
q.oninput=run;$$('.chip').forEach(b=>b.onclick=()=>{cat=b.dataset.cat;$$('.chip').forEach(x=>x.setAttribute('aria-pressed',x===b));run()})}
const f=$('#enquiry');if(f)f.onsubmit=async e=>{e.preventDefault();if(!f.reportValidity()||f.dataset.sending)return;
const v=Object.fromEntries(new FormData(f)),button=f.querySelector('button'),status=$('#status'),original=button.textContent;
f.dataset.sending='1';f.setAttribute('aria-busy','true');button.disabled=true;button.textContent='Sending enquiry…';status.hidden=true;status.textContent='';
try{const r=await fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(v),signal:AbortSignal.timeout(20000)});const data=await r.json().catch(()=>({}));if(!r.ok||!data.ok)throw new Error(data.error||'Email service unavailable. Please use WhatsApp or try again later.');f.reset();status.textContent='';status.hidden=true;const popup=$('#enquiry-success');popup.showModal();}
catch(err){status.hidden=false;status.textContent=err.name==='TimeoutError'?'Delivery could not be confirmed. Please contact us by WhatsApp.':err.message||'Unable to send. Please try again later.';}
finally{delete f.dataset.sending;f.removeAttribute('aria-busy');button.disabled=false;button.textContent=original;}};
})();
(()=>{
// if a local image is missing, load it from the live website
document.querySelectorAll('img').forEach(i=>{const fix=()=>{const m=i.getAttribute('src').match(/assets\/.*$/);if(m&&!i.dataset.live){i.dataset.live=1;i.src='https://climatherm-lovat.vercel.app/'+m[0]}};i.addEventListener('error',fix);if(i.complete&&!i.naturalWidth)fix()});
const p=new URLSearchParams(location.search).get('product'),el=document.querySelector('#enquiry [name=product]');if(p&&el)el.value=p;
})();
document.addEventListener('click',e=>{const a=e.target.closest('a');if(a)a.classList.add('clk')});
(function(){const t=document.querySelector('.sc-track');if(!t)return;const n=t.children.length,dots=document.querySelector('.sc-dots');let i=0,tm;
for(let k=0;k<n;k++){const d=document.createElement('i');d.onclick=()=>go(k,1);dots.appendChild(d)}
function go(k,user){i=(k+n)%n;t.style.transform='translateX(-'+i*100+'%)';[...dots.children].forEach((d,x)=>d.classList.toggle('on',x===i));if(user)auto()}
function auto(){clearInterval(tm);tm=setInterval(()=>go(i+1),5500)}
document.querySelectorAll('.sc-b').forEach(b=>b.onclick=()=>go(i+ +b.dataset.d,1));
const v=document.querySelector('.sc-view');v.addEventListener('mouseenter',()=>clearInterval(tm));v.addEventListener('mouseleave',auto);
let sx=null;v.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});v.addEventListener('touchend',e=>{if(sx==null)return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)go(i+(dx<0?1:-1),1);sx=null});
go(0);auto()})();
(function(){const t=document.querySelector('.wc-track');if(!t)return;const n=t.children.length,d=document.querySelector('.wc-dots');let i=0,tm;
for(let k=0;k<n;k++){const e=document.createElement('i');e.onclick=()=>{go(k);auto()};d.appendChild(e)}
function go(k){i=(k+n)%n;t.style.transform='translateX(-'+i*100+'%)';[...d.children].forEach((e,x)=>e.classList.toggle('on',x===i))}
function auto(){clearInterval(tm);tm=setInterval(()=>go(i+1),i===0?4000:3000)}
const c=t.parentNode;c.addEventListener('mouseenter',()=>clearInterval(tm));c.addEventListener('mouseleave',auto);go(0);auto()})();
(function(){const c=document.querySelector('.wcar');if(!c)return;const t=c.querySelector('.wc-track'),d=c.querySelector('.wc-dots');
const step=x=>{const k=[...d.children].findIndex(e=>e.classList.contains('on'));d.children[(k+x+d.children.length)%d.children.length].click()};
c.querySelector('.wc-prev').onclick=e=>{e.preventDefault();step(-1)};c.querySelector('.wc-next').onclick=e=>{e.preventDefault();step(1)};
let sx=null;c.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});c.addEventListener('touchend',e=>{if(sx==null)return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)step(dx<0?1:-1);sx=null})})();
(function(){const c=document.querySelector('.wcar');if(!c)return;c.addEventListener('scroll',()=>{c.scrollLeft=0;c.scrollTop=0})})();
(function(){const b=document.querySelector('.bn');if(!b)return;const t=b.querySelector('.bn-track'),n=t.children.length,d=b.querySelector('.bn-dots');let i=0,tm;
for(let k=0;k<n;k++){const e=document.createElement('i');e.onclick=()=>go(k,1);d.appendChild(e)}
function go(k,u){i=(k+n)%n;t.style.transform='translateX(-'+i*100+'%)';[...d.children].forEach((e,x)=>e.classList.toggle('on',x===i));if(u)auto()}
function auto(){clearInterval(tm);tm=setInterval(()=>go(i+1),3500)}
b.querySelector('.bn-prev').onclick=()=>go(i-1,1);b.querySelector('.bn-next').onclick=()=>go(i+1,1);
document.addEventListener('visibilitychange',()=>{if(document.hidden)clearInterval(tm);else auto()});
b.addEventListener('scroll',()=>{b.scrollLeft=0;b.scrollTop=0});
let sx=null;b.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});b.addEventListener('touchend',e=>{if(sx==null)return;const x=e.changedTouches[0].clientX-sx;if(Math.abs(x)>40)go(i+(x<0?1:-1),1);sx=null});
go(0);auto()})();
/* V62 alias list opens on hover (mouse); tap still works on touch */
(function(){var hv=window.matchMedia&&matchMedia('(hover:hover)').matches;if(!hv)return;
document.querySelectorAll('details.alias-d').forEach(function(d){var s=d.querySelector('summary');
d.addEventListener('mouseenter',function(){d.open=true});
d.addEventListener('mouseleave',function(){d.open=false});
if(s)s.addEventListener('click',function(e){e.preventDefault()});
if(s)s.style.cursor='default';});})();
