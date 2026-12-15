'use strict';
(()=>{
 const hero=document.querySelector('.ref-hero'); if(!hero)return;
 const image=hero.querySelector('#slide-image');
 const slides=[['slide-hd-1.webp','Concept visualization of an environmental test chamber'],['slide-hd-2.webp','Concept visualization of a custom environmental chamber'],['slide-hd-3.webp','Concept visualization of industrial testing equipment']];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'); let index=0,timer=null,playing=!reduced.matches,hover=false,focused=false,request=0,animation;
 const preloaded=slides.map(([src])=>{const img=new Image();img.src='assets/home/'+src;return img;});
 async function show(n){index=(n+slides.length)%slides.length;const target=index,token=++request;try{await preloaded[target].decode();}catch{return;}if(token!==request)return;animation?.cancel();image.src=preloaded[target].src;image.alt=slides[target][1];if(!reduced.matches)animation=image.animate([{opacity:.65,transform:'translateX(10px)'},{opacity:1,transform:'translateX(0)'}],{duration:320,easing:'ease-out'});}
 function schedule(){clearTimeout(timer);timer=null;if(playing&&!hover&&!focused&&!document.hidden)timer=setTimeout(()=>{show(index+1);schedule();},1500);}
 hero.querySelector('.v37-slide-arrow.prev')?.addEventListener('click',()=>{show(index-1);schedule();});hero.querySelector('.v37-slide-arrow.next')?.addEventListener('click',()=>{show(index+1);schedule();});
 hero.addEventListener('mouseenter',()=>{hover=true;schedule();});hero.addEventListener('mouseleave',()=>{hover=false;schedule();});hero.addEventListener('focusin',()=>{focused=true;schedule();});hero.addEventListener('focusout',e=>{if(!hero.contains(e.relatedTarget)){focused=false;schedule();}});document.addEventListener('visibilitychange',schedule);reduced.addEventListener('change',()=>{playing=!reduced.matches;schedule();});schedule();
})();

// Reveal the stationary industry grid in a staggered sequence once visible.
(()=>{
 const grid=document.querySelector('.industry-grid');
 if(!grid || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window))return;
 const observer=new IntersectionObserver(([entry])=>{
  if(!entry.isIntersecting)return;
  grid.classList.add('industry-reveal');observer.disconnect();
 },{threshold:.12});observer.observe(grid);
})();
// Measure the actual header so the hero fills the remaining first viewport.
(()=>{
 const header=document.querySelector('.site-header');if(!header)return;
 const update=()=>document.documentElement.style.setProperty('--home-header-height',`${header.getBoundingClientRect().height}px`);
 update();if('ResizeObserver' in window)new ResizeObserver(update).observe(header);else addEventListener('resize',update);
})();
