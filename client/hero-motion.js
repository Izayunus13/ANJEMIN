// Background rider, masked lighting, and staggered floating message balloons.
export function heroRiderBackdrop(){
 // Match the original 1100 x 1100 image coordinates; each rim has its own ellipse and occlusion mask.
 const wheel=side=>{
  const rear=side==='rear',cx=rear?238:935,cy=940,rx=79,ry=rear?81:82,id='rider-rim-'+side;
  const obstruction=rear?'<path d="M298 902H438V981H298C283 981 276 969 276 952V931C276 915 284 905 298 902Z" fill="black"/>':'<path d="M882 832 913 828 945 919 915 930Z" fill="black"/>';
  const strokes=[0,72,144,216,288].map(angle=>'<path d="M0-64V-39" transform="rotate('+angle+')"/>').join('');
  return '<svg class="rider-wheel rider-wheel-'+side+'" style="left:'+(cx/11)+'%;top:'+(cy/11)+'%;width:'+(172/11)+'%" viewBox="'+(cx-86)+' '+(cy-86)+' 172 172" aria-hidden="true" focusable="false"><defs><mask id="'+id+'" x="0" y="0" width="1100" height="1100" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse" style="mask-type:luminance"><rect width="1100" height="1100" fill="black"/><ellipse cx="'+cx+'" cy="'+cy+'" rx="77" ry="'+(ry-2)+'" fill="white"/><ellipse cx="'+cx+'" cy="'+cy+'" rx="31" ry="32" fill="black"/>'+obstruction+'</mask></defs><g mask="url(#'+id+')"><g transform="translate('+cx+' '+cy+') scale(1 '+(ry/rx)+')"><g class="wheel-rotor"><circle r="69" fill="none" stroke="#e9d9f7" stroke-width="1.6" stroke-opacity=".6" stroke-dasharray="12 33"/><g fill="none" stroke="#f5eaf8" stroke-width="2.2" stroke-opacity=".8" stroke-linecap="round">'+strokes+'</g><circle r="50" fill="none" stroke="#79618e" stroke-width="1.3" stroke-dasharray="21 15"/></g></g></g></svg>';
 };
 return '<div class="hero-rider-backdrop" aria-hidden="true"><div class="rider-wrap"><div class="rider-route"><div class="rider-ground-shadows" aria-hidden="true"><span class="rider-tire-shadow rider-tire-shadow-rear"></span><span class="rider-tire-shadow rider-tire-shadow-front"></span></div><div class="rider-tilt hero-tilt"><div class="rider-float"><div class="rider-model"><img class="hero-rider-image" src="/anjemin-rider-3d.webp" alt="" width="1100" height="1100" fetchpriority="high" decoding="async" draggable="false"/>'+wheel('rear')+wheel('front')+'<span class="rider-light-mask"><span class="rider-shine"></span></span></div></div></div></div></div></div>';
}
export function heroArtwork(){
 const messages=[['Satu akun, empat layanan','spark'],['Mager? ANJEMIN aja!','bike'],['Titip jajan? Siap!','shopping'],['Ke kampus, sat-set.','map']];
 const bubbles=messages.map(([text,icon],index)=>'<div class="hero-balloon balloon-'+index+'"><div class="balloon-sway"><span class="balloon-message"><svg class="ico sm" aria-hidden="true"><use href="#i-'+icon+'"></use></svg>'+text+'</span></div></div>').join('');
 return '<div class="hero-art hero-art-interactive">'+
 '<div class="phone-float"><div class="phone-ui hero-tilt"><div class="phone-screen"><svg class="phone-journey" viewBox="0 0 200 431" role="img" aria-label="Tujuanmu tinggal pilih! ANJEMIN siap bantu."><defs><pattern id="phone-streets" width="46" height="46" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><path d="M0 0H46" stroke="#e6dcf2" stroke-width="5"/></pattern><linearGradient id="phone-sheet" x2="1" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#f1eafa"/></linearGradient></defs><rect width="200" height="312" fill="url(#phone-streets)"/>'+
 '<path class="journey-road" d="M54 92 80 214Q84 232 102 227L160 210"/><path class="journey-trail" d="M54 92 80 214Q84 232 102 227L160 210" pathLength="100"/><circle cx="54" cy="92" r="7" fill="#9470db"/><circle class="journey-beacon" cx="160" cy="210" r="15"/><circle cx="160" cy="210" r="7" fill="#ffb79d" stroke="#fff" stroke-width="3"/><g class="journey-traveler"><circle r="15" fill="#a486e0" opacity=".22"/><circle r="7.5" fill="#7555bd" stroke="#fff" stroke-width="3"/><animateMotion dur="5s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.12;0.85;1" keyPoints="0;0;1;1" keySplines="0.4 0 0.2 1;0.4 0 0.2 1;0.4 0 0.2 1" path="M54 92 80 214Q84 232 102 227L160 210"/></g>'+
 '<g font-weight="800"><rect x="12.5" y="270.5" width="133" height="27" rx="13.5" fill="#fff" stroke="#e5d9f5"/><circle cx="27" cy="284" r="4" fill="#29a67c"/><text x="37" y="287.4" fill="#7555bd" font-size="9.4" letter-spacing=".4">DALAM PERJALANAN</text><path d="M0 312H200V431H0Z" fill="url(#phone-sheet)"/><path d="M0 312H200" stroke="#ded3ed"/><text x="16" y="345" fill="#514365" font-size="14">Tujuanmu tinggal pilih!</text><text x="16" y="367" fill="#79698e" font-size="13" font-weight="700">ANJEMIN siap bantu.</text><text x="24" y="28" fill="#45384f" font-size="12">9:41</text></g><g fill="#45384f"><path d="M145 27v-3M149 27v-5M153 27v-7M157 27v-9" stroke="#45384f" stroke-width="2.4" stroke-linecap="round"/><rect x="163.7" y="18.7" width="17" height="9" rx="2.6" fill="none" stroke="#45384f" stroke-width="1.2"/><rect x="165.5" y="20.5" width="11" height="5.4" rx="1.2"/><rect x="68" y="419" width="64" height="4" rx="2"/></g></svg><span class="phone-glare"></span><span class="phone-sheen"></span></div><img class="phone-body" src="/hero-phone-3d.webp" alt="" width="465" height="840" decoding="async" draggable="false"/></div></div>'+
 '<div class="hero-balloons" aria-hidden="true">'+bubbles+'</div></div>';
}
let releaseHeroMotion=()=>{};
export function mountHeroMotion(){
 releaseHeroMotion();
 const art=document.querySelector('.hero-art-interactive'),hero=art?.closest('.hero')||document.querySelector('.dashboard-hero');
 if(!hero)return;
 const media=matchMedia('(prefers-reduced-motion: reduce)'),pointer=matchMedia('(hover: hover) and (pointer: fine)'),controller=new AbortController();
 const items=(art?[{node:hero.querySelector('.rider-tilt'),anchor:hero.querySelector('.rider-wrap'),strength:5,drift:0},{node:art.querySelector('.phone-ui'),anchor:art.querySelector('.phone-float'),strength:9,drift:1}]:[]).map(item=>({...item,x:0,y:0,tx:0,ty:0}));
 const scenes=[...hero.querySelectorAll('.world-scene')];
 const sceneMotions=scenes.map(scene=>scene.getAnimations()[0]);
 let frame=0,lastTime=0,inView=true,sceneTimer=0,pointerPosition=null;
 const suspended=()=>!inView||document.hidden||document.documentElement.classList.contains('visuals-paused');
 const enabled=()=>!!art&&!suspended()&&!media.matches&&pointer.matches;
 function updateScenes(){
  clearTimeout(sceneTimer);sceneTimer=0;
  scenes.forEach((scene,index)=>{
   if(!media.matches&&(!sceneMotions[index]||sceneMotions[index].playState==='idle'))sceneMotions[index]=scene.getAnimations()[0];
   const progress=sceneMotions[index]?.effect?.getComputedTiming().progress;
   const active=media.matches?index===0:progress==null?index===0:progress<.33||progress>.92;
   scene.classList.toggle('scene-sleeping',!active);
   if(active||(progress!=null&&progress>.8))scene.querySelectorAll('img[data-src]').forEach(img=>{img.loading='eager';img.src=img.dataset.src;delete img.dataset.src;});
  });
  if(!suspended()&&!media.matches)sceneTimer=setTimeout(updateScenes,600);
 }
 function paint(item){
  const x=Math.round(item.x*1000),y=Math.round(item.y*1000);if(item.drawX===x&&item.drawY===y)return;item.drawX=x;item.drawY=y;
  item.node.style.setProperty('--tilt-x',(item.y*-item.strength).toFixed(3)+'deg');
  item.node.style.setProperty('--tilt-y',(item.x*item.strength).toFixed(3)+'deg');
  if(!item.drift)return;
  item.node.style.setProperty('--drift-x',(item.x*7*item.drift).toFixed(2)+'px');
  item.node.style.setProperty('--drift-y',(item.y*5*item.drift).toFixed(2)+'px');
  item.node.style.setProperty('--light-x',(50+item.x*32).toFixed(2)+'%');
  item.node.style.setProperty('--light-y',(35+item.y*28).toFixed(2)+'%');
 }
 function tick(time){
  frame=0;
  if(!enabled())return;
  if(pointerPosition){
   const position=pointerPosition;pointerPosition=null;
   for(const item of items){
    const rect=item.anchor.getBoundingClientRect(),dx=position.x-(rect.left+rect.width/2),dy=position.y-(rect.top+rect.height/2);
    const reach=Math.max(rect.width,rect.height)/2+160,falloff=Math.max(0,1-Math.max(0,Math.hypot(dx,dy)-reach*.55)/(reach*.65));
    item.tx=Math.max(-1,Math.min(1,dx/(rect.width*.75)))*falloff;
    item.ty=Math.max(-1,Math.min(1,dy/(rect.height*.75)))*falloff;
   }
  }
  const factor=1-Math.exp(-Math.min(time-lastTime||16,40)/95);lastTime=time;
  let moving=false;
  for(const item of items){
   item.x+=(item.tx-item.x)*factor;item.y+=(item.ty-item.y)*factor;
   if(Math.abs(item.tx-item.x)+Math.abs(item.ty-item.y)<.002){item.x=item.tx;item.y=item.ty;}else moving=true;
   paint(item);
  }
  if(moving)frame=requestAnimationFrame(tick);else lastTime=0;
 }
 function schedule(){if(!frame&&enabled())frame=requestAnimationFrame(tick);}
 function reset(immediate=false){
  pointerPosition=null;
  for(const item of items){item.tx=0;item.ty=0;if(immediate){item.x=0;item.y=0;paint(item);}}
  if(immediate){cancelAnimationFrame(frame);frame=0;lastTime=0;}else schedule();
 }
 function move(event){
  if(event.pointerType==='touch'||!enabled())return;
  pointerPosition={x:event.clientX,y:event.clientY};schedule();
 }
 function sync(){
  const paused=suspended();
  clearTimeout(sceneTimer);sceneTimer=0;
  art?.classList.toggle('is-paused',paused);
  if(!art)hero.classList.toggle('is-paused',paused);
  hero.querySelector('.hero-rider-backdrop')?.classList.toggle('is-paused',paused);
  hero.querySelector('.world-backdrop')?.classList.toggle('is-paused',paused);
  if(!enabled())reset(true);
  const svg=art?.querySelector('.phone-journey');
  if(svg?.pauseAnimations){if(media.matches||paused)svg.pauseAnimations();else svg.unpauseAnimations();}
  if(!paused)updateScenes();
 }
 const observer=new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;sync();},{threshold:0});
 observer.observe(hero);
 hero.addEventListener('pointermove',move,{passive:true,signal:controller.signal});
 hero.addEventListener('pointerleave',()=>reset(),{signal:controller.signal});
 window.addEventListener('blur',()=>reset(true),{signal:controller.signal});
 document.addEventListener('visibilitychange',sync,{signal:controller.signal});
 document.addEventListener('anjemin:visual-state',sync,{signal:controller.signal});
 media.addEventListener('change',sync,{signal:controller.signal});pointer.addEventListener('change',sync,{signal:controller.signal});
 sync();
 releaseHeroMotion=()=>{controller.abort();observer.disconnect();clearTimeout(sceneTimer);reset(true);};
}
