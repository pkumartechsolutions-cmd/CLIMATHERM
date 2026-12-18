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
const f=$('#enquiry');if(f)f.onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f));
const msg=`Enquiry from website\nName: ${v.name}\nCompany: ${v.company}\nEmail: ${v.email}\nProduct/Service: ${v.product}\nRequirements: ${v.message}`;
open('https://wa.me/918951048701?text='+encodeURIComponent(msg),'_blank','noopener');$('#status').textContent='WhatsApp is opening with your enquiry. Press send there to deliver it.'};
})();
(()=>{
// if a local image is missing, load it from the live website
document.querySelectorAll('img').forEach(i=>{const fix=()=>{const m=i.getAttribute('src').match(/assets\/.*$/);if(m&&!i.dataset.live){i.dataset.live=1;i.src='https://climatherm-lovat.vercel.app/'+m[0]}};i.addEventListener('error',fix);if(i.complete&&!i.naturalWidth)fix()});
const p=new URLSearchParams(location.search).get('product'),el=document.querySelector('#enquiry [name=product]');if(p&&el)el.value=p;
})();
document.addEventListener('click',e=>{const a=e.target.closest('a');if(a)a.classList.add('clk')});
