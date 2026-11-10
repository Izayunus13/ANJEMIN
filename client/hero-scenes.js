// Three matching 3D environments share one road and a 36-second crossfade cycle.
const asset=(name,extra='',deferred=false)=>'<img '+(deferred?'data-src':'src')+'="/'+name+'" alt="" draggable="false" decoding="async" '+extra+'/>';
// The renders already contain reflections; small compositor-friendly glints add motion.
const lighting=name=>{
 const points=name.includes('tree')?[[60,30,-3]]:name.includes('campus')?[[52,65,-1],[93,37,-4]]:[[64,43,-2],[89,62,-5]];
 return points.map(([left,top,delay])=>'<span class="world-surface-glint" style="--glint-left:'+left+'%;--glint-top:'+top+'%;--glint-delay:'+delay+'s"></span>').join('');
};
const architecture=(name,kind)=>'<div class="world-architecture world-architecture-'+kind+'">'+asset(name,'width="1800" height="600" loading="'+(kind==='city'?'eager':'lazy')+'"',kind!=='city')+lighting(name)+'</div>';
function grove(){
 const trees=[[-5,27,5.8,-1.3],[17,23,6.7,-3.1],[36,30,7.4,-2.4],[63,24,6.1,-4.2],[82,28,7.9,-.8]];
 return trees.map(([left,width,duration,delay],index)=>'<div class="world-tree tree-'+index+'" style="--tree-left:'+left+'%;--tree-width:'+width+'%;--tree-time:'+duration+'s;--tree-delay:'+delay+'s"><span class="world-tree-shadow"></span><div class="world-tree-body">'+asset('hero-tree-3d.webp','width="720" height="720" loading="lazy"',true)+lighting('hero-tree-3d.webp')+'</div></div>').join('');
}
export function landingSceneBackdrop(){
 return '<div class="landing-motion-backdrop world-backdrop" aria-hidden="true">'+
 '<div class="world-sky"></div><div class="world-scene world-scene-city">'+architecture('hero-city-3d.webp','city')+'</div>'+
 '<div class="world-scene world-scene-grove scene-sleeping"><div class="world-grove-ground"></div>'+grove()+'</div>'+
 '<div class="world-scene world-scene-campus scene-sleeping">'+architecture('hero-campus-3d.webp','campus')+'</div>'+
 '<div class="world-road-shell"><svg class="world-road-svg" viewBox="0 0 1440 270" preserveAspectRatio="none" focusable="false"><defs><linearGradient id="world-road-surface" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a193bc"/><stop offset=".18" stop-color="#b4a6ce"/><stop offset=".62" stop-color="#c0b2d8"/><stop offset="1" stop-color="#d3c8e4"/></linearGradient><linearGradient id="world-road-curb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcd1eb"/><stop offset=".2" stop-color="#cdbfe0"/><stop offset=".58" stop-color="#a18dbb"/><stop offset="1" stop-color="#89739f"/></linearGradient><linearGradient id="world-road-side" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#806f9a"/><stop offset="1" stop-color="#d3c5e5"/></linearGradient></defs><path d="M-70 43H1510L1585 270H-145Z" fill="url(#world-road-side)"/><path d="M-70 33H1510L1520 56H-80Z" fill="url(#world-road-curb)"/><path d="M-80 56H1520L1585 260H-145Z" fill="url(#world-road-surface)"/><path class="world-road-highlight" d="M-70 33H1510" fill="none" stroke="#e8dff2" stroke-opacity=".85" stroke-width="1" vector-effect="non-scaling-stroke"/><path d="M-80 57H1520" fill="none" stroke="#8d78a4" stroke-opacity=".28" stroke-width="2" vector-effect="non-scaling-stroke"/><path d="M-90 134H1530" fill="none" stroke="#89759f" stroke-opacity=".27" stroke-width="7" stroke-dasharray="75 53"/><path d="M-90 131H1530" fill="none" stroke="#efe7fb" stroke-width="5" stroke-dasharray="75 53"/><path d="M-110 226H1550" fill="none" stroke="#f8f3ff" stroke-opacity=".65" stroke-width="3"/></svg><span class="world-road-glint"></span></div>'+
 '<div class="world-bottom-blend"></div><div class="world-scene-markers"><i></i><i></i><i></i></div></div>';
}
