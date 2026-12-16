'use strict';
(() => {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 if(reduced.matches)return;
 if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add('motion-in');observer.unobserve(entry.target);}}},{threshold:.12});document.querySelectorAll('.home-section article,.about-card,.product,.home-section h2,.inner-v18 .about-photo,.inner-v18 .service-layout>.panel,.inner-v18 .detail,.inner-v18 .contact-panel').forEach(el=>observer.observe(el));}
 const art=document.querySelector('.hero-art');if(!art)return;
 let scheduled=false;const update=()=>{scheduled=false;art.style.setProperty('--parallax',innerWidth>900&&!reduced.matches?`${Math.min(42,Math.max(0,scrollY)*.09)}px`:'0px');};
 addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update);}},{passive:true});addEventListener('resize',update);update();
})();
