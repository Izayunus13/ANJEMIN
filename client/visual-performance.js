// Pause decorative work while a dialog covers the page or the tab is hidden.
let installed=false;
export function installVisualPerformance(){
 if(installed)return;installed=true;
 const root=document.documentElement,modalRoot=document.querySelector('#modal-root');let last;
 function sync(){
  const paused=document.hidden||!!modalRoot?.firstElementChild||!!document.querySelector('.discard-confirm-scrim,dialog[open]');
  if(paused===last)return;last=paused;root.classList.toggle('visuals-paused',paused);
  document.dispatchEvent(new Event('anjemin:visual-state'));
 }
 const observer=new MutationObserver(sync);
 if(modalRoot)observer.observe(modalRoot,{childList:true});
 observer.observe(document.body,{childList:true});
 document.addEventListener('visibilitychange',sync);
 document.addEventListener('toggle',sync,true);
 sync();
}
