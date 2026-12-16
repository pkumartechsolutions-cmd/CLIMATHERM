'use strict';
(()=>{
 const menu=document.querySelector('.ct-product-menu');
 if(menu){
  const button=menu.querySelector('button'),panel=menu.querySelector('.ct-product-links');
  const set=open=>{panel.hidden=!open;button.setAttribute('aria-expanded',String(open));};
  button.addEventListener('click',()=>set(panel.hidden));
  document.addEventListener('click',e=>{if(!menu.contains(e.target))set(false);});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){set(false);button.focus();}});
  menu.addEventListener('focusout',e=>{if(!menu.contains(e.relatedTarget))set(false);});
  panel.addEventListener('click',e=>{if(e.target.closest('a'))set(false);});
 }
 const strip=document.querySelector('.industry-scroll'),grid=strip?.querySelector('.industry-grid');
 if(!grid)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const originals=[...grid.children];
 originals.forEach(card=>{const clone=card.cloneNode(true);clone.setAttribute('aria-hidden','true');grid.append(clone);});
 // Native horizontal scrolling supports touch, trackpad, keyboard and mouse drag.
 let span=0, position=0, last=0, resumeAt=0, dragging=false, startX=0, startScroll=0, pointer=null;
 strip.tabIndex=0;
 strip.setAttribute('role','region');
 strip.setAttribute('aria-label','Industries we serve — scroll horizontally');
 function layout(){
  span=grid.children[originals.length].offsetLeft-grid.children[0].offsetLeft;
  position=strip.scrollLeft;
 }
 function pause(){resumeAt=performance.now()+1800;position=strip.scrollLeft;}
 function preference(){strip.classList.toggle('ct-industry-static',reduced.matches);layout();}
 strip.addEventListener('wheel',pause,{passive:true});
 strip.addEventListener('touchstart',pause,{passive:true});
 strip.addEventListener('touchmove',pause,{passive:true});
 strip.addEventListener('touchend',pause,{passive:true});
 strip.addEventListener('keydown',pause);
 strip.addEventListener('pointerdown',e=>{
  pause();if(e.pointerType!=='mouse'||e.button!==0)return;
  dragging=true;pointer=e.pointerId;startX=e.clientX;startScroll=strip.scrollLeft;
  strip.setPointerCapture(pointer);strip.classList.add('ct-dragging');
 });
 strip.addEventListener('pointermove',e=>{if(dragging&&e.pointerId===pointer){strip.scrollLeft=startScroll+startX-e.clientX;pause();}});
 function release(){dragging=false;pointer=null;strip.classList.remove('ct-dragging');pause();}
 strip.addEventListener('pointerup',release);strip.addEventListener('pointercancel',release);strip.addEventListener('lostpointercapture',release);
 strip.addEventListener('dragstart',e=>e.preventDefault());
 function frame(now){
  const dt=Math.min(now-last,50);last=now;
  if(!reduced.matches&&span>0&&!dragging&&now>=resumeAt){
   position=(position+35*dt/1000)%span;
   strip.scrollLeft=position;
  }else position=strip.scrollLeft;
  requestAnimationFrame(frame);
 }
 preference();layout();
 if('ResizeObserver' in window)new ResizeObserver(layout).observe(grid);
 else window.addEventListener('resize',layout);
 reduced.addEventListener('change',preference);
 requestAnimationFrame(frame);
})();
