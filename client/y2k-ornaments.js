// Landing ornaments float above sections; account ornaments sit behind their content.
const paths={
 spark:'M60 10C66 43 77 54 110 60 77 66 66 77 60 110 54 77 43 66 10 60 43 54 54 43 60 10Z',
 star:'M60 12 75 43 109 48 84 72 90 107 60 91 30 107 36 72 11 48 45 43Z',
 cross:'M53 22Q53 15 60 15T67 22V50H95Q102 50 102 57T95 64H67V92Q67 99 60 99T53 92V64H25Q18 64 18 57T25 50H53Z'
};
const ring='M7 60a53 18 0 1 0 106 0a53 18 0 1 0-106 0M17 60a43 10 0 1 1 86 0a43 10 0 1 1-86 0';
function ornament(shape,index){
 const id='y2k-metal-'+index;
 const defs='<defs><radialGradient id="'+id+'-body" cx="28%" cy="20%" r="86%"><stop offset="0" stop-color="#ffffff"/><stop offset=".18" stop-color="#f2e9ff"/><stop offset=".48" stop-color="#c4abe6"/><stop offset=".76" stop-color="#9470bc"/><stop offset="1" stop-color="#51356e"/></radialGradient><linearGradient id="'+id+'-chrome" x1="0" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#8a6aa7"/><stop offset=".2" stop-color="#efe4ff"/><stop offset=".32" stop-color="#ffffff"/><stop offset=".48" stop-color="#b79bd3"/><stop offset=".64" stop-color="#6b4c88"/><stop offset=".82" stop-color="#e7d6fc"/><stop offset="1" stop-color="#9e7bbf"/></linearGradient></defs>';
 let body;
 if(shape==='orbit'){
  body='<g transform="rotate(-24 60 60)"><path d="'+ring+'" fill-rule="evenodd" fill="#71518d" transform="translate(1 3)"/><path d="'+ring+'" fill-rule="evenodd" fill="url(#'+id+'-chrome)" stroke="#eadcfa" stroke-width=".7"/></g><circle cx="60" cy="60" r="24" fill="#65427f" transform="translate(1 2)"/><circle cx="60" cy="60" r="24" fill="url(#'+id+'-body)" stroke="#ecdefb" stroke-width=".7"/><path d="M47 47Q51 39 61 39" fill="none" stroke="white" stroke-opacity=".75" stroke-width="3" stroke-linecap="round"/><g transform="rotate(-24 60 60)"><path d="M7 60C7 84 113 84 113 60L103 60C103 74 17 74 17 60Z" fill="url(#'+id+'-chrome)" stroke="#c8ade3" stroke-width=".7"/><path d="M8 61C9 82 112 82 112 61" fill="none" stroke="#77538e" stroke-opacity=".5" stroke-width="1.5"/><path d="M17 62C26 74 96 74 103 62" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="1.1"/></g>';
 }else if(shape==='ring'){
  const d='M60 17a37 37 0 1 0 0 74a37 37 0 1 0 0-74M60 31a23 23 0 1 1 0 46a23 23 0 1 1 0-46';
  body='<path d="'+d+'" fill="#74518f" fill-rule="evenodd" transform="translate(2 4)"/><path d="'+d+'" fill="url(#'+id+'-chrome)" fill-rule="evenodd" stroke="#e9dbf7" stroke-width=".8"/><path d="M29 43A34 34 0 0 1 66 20" fill="none" stroke="white" stroke-opacity=".85" stroke-width="2" stroke-linecap="round"/>';
 }else{
  const d=paths[shape];
  body='<path d="'+d+'" fill="#73518f" transform="translate(2 4)" stroke="#604275" stroke-width="1.1" stroke-linejoin="round"/><path d="'+d+'" fill="url(#'+id+'-body)" stroke="#eadcf9" stroke-width="1.2" stroke-linejoin="round"/>'+(shape==='spark'?'<path d="M60 22C65 45 75 55 97 60" fill="none" stroke="white" stroke-opacity=".78" stroke-width="2.2" stroke-linecap="round"/><path d="M25 62C46 67 54 77 60 97" fill="none" stroke="#76518e" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/>':'');
 }
 return '<span class="y2k-ornament y2k-'+shape+' y2k-pos-'+index+'"><svg class="y2k-model" viewBox="0 0 120 120" aria-hidden="true" focusable="false">'+defs+body+'</svg></span>';
}
export function y2kBackdrop(){return '<span class="y2k-decor-anchor" aria-hidden="true"></span>';}
let releaseOrnaments=()=>{};
export function mountY2kOrnaments(){
 releaseOrnaments();
 const source=document.querySelector('.y2k-decor-anchor')?.closest('.y2k-page');if(!source)return;
 const behindContent=source.classList.contains('main-area');
 const layer=document.createElement('div');layer.id='y2k-floating-layer';layer.className='y2k-floating-layer'+(behindContent?' y2k-behind-content':'');layer.setAttribute('aria-hidden','true');layer.inert=true;
 const canvas=document.createElement('div');canvas.className='y2k-decoration-canvas';
 canvas.innerHTML=['spark','orbit','star','ring','spark','cross','orbit','star',null,'spark'].map((shape,index)=>shape?ornament(shape,index):'').join('');
 layer.append(canvas);(behindContent?source:document.body).append(layer);
 const controller=new AbortController();let frame=0,measureNeeded=true,pageLeft=0,pageTop=0,lastWidth=-1,lastHeight=-1,lastX=null,lastY=null;
 const paused=()=>document.hidden||document.documentElement.classList.contains('visuals-paused');
 function place(){
  frame=0;if(behindContent||!source.isConnected||paused())return;
  if(measureNeeded){
   const rect=source.getBoundingClientRect();pageLeft=rect.left+window.scrollX;pageTop=rect.top+window.scrollY;measureNeeded=false;
   if(rect.width!==lastWidth){canvas.style.width=rect.width+'px';lastWidth=rect.width;}
   if(rect.height!==lastHeight){canvas.style.height=rect.height+'px';lastHeight=rect.height;}
  }
  const x=pageLeft-window.scrollX,y=pageTop-window.scrollY;
  if(x!==lastX||y!==lastY){canvas.style.transform='translate3d('+x+'px,'+y+'px,0)';lastX=x;lastY=y;}
 }
 function schedule(measure=false){measureNeeded=measureNeeded||measure;if(!frame&&!paused())frame=requestAnimationFrame(place);}
 function sync(){layer.classList.toggle('is-paused',paused());if(paused()){cancelAnimationFrame(frame);frame=0;}else schedule(true);}
 const observer=new ResizeObserver(()=>schedule(true));if(!behindContent)observer.observe(source);
 const visibility=new IntersectionObserver(entries=>{for(const entry of entries)entry.target.classList.toggle('is-offscreen',!entry.isIntersecting);},{rootMargin:'60px'});
 canvas.querySelectorAll('.y2k-ornament').forEach(node=>visibility.observe(node));
 if(!behindContent){
  window.addEventListener('scroll',()=>schedule(),{passive:true,signal:controller.signal});
  window.addEventListener('resize',()=>schedule(true),{passive:true,signal:controller.signal});
  window.visualViewport?.addEventListener('resize',()=>schedule(true),{passive:true,signal:controller.signal});
 }
 document.addEventListener('visibilitychange',sync,{signal:controller.signal});document.addEventListener('anjemin:visual-state',sync,{signal:controller.signal});
 place();sync();
 releaseOrnaments=()=>{controller.abort();observer.disconnect();visibility.disconnect();cancelAnimationFrame(frame);layer.remove();};
}
