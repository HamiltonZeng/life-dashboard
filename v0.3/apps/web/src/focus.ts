const controls = 'button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),summary,[tabindex="0"]';
function visibleControl(el: Element) {
  if (el instanceof SVGGraphicsElement) {
    return el.getBoundingClientRect().width > 0 && getComputedStyle(el).visibility === 'visible';
  }
  return el.checkVisibility();
}
function selector(el:Element) {
  if(el.id)return '#'+CSS.escape(el.id);
  if(el.tagName==='SUMMARY'&&el.parentElement?.dataset.reportSection)return `[data-report-section="${CSS.escape(el.parentElement.dataset.reportSection)}"] > summary`;
  const keys=['data-action','data-route','data-record-id','data-task-id','data-point-key','data-metric-id','data-field-key','data-planning','data-report','data-id','name'];
  const attrs=keys.filter(k=>el.hasAttribute(k)).map(k=>`[${k}="${CSS.escape(el.getAttribute(k)!)}"]`).join('');
  return attrs ? el.tagName.toLowerCase()+attrs : '';
}
let opener='';
export function captureFocus(root:Element) {
  const disclosure=new Map(Array.from(root.querySelectorAll<HTMLDetailsElement>('details[data-report-section]'),e=>[e.dataset.reportSection,e.open]));
  const pathname=location.pathname;
  const modal=document.querySelector<HTMLElement>('.ld-modal');
  const el=document.activeElement;
  const local=el instanceof Element && root.contains(el);
  const active=local?selector(el):'';
  const field=el instanceof HTMLTextAreaElement || (el instanceof HTMLInputElement && ['text','search','url','tel'].includes(el.type));
  const start=field?el.selectionStart:null,end=field?el.selectionEnd:null;
  return () => {
    if(location.pathname===pathname)for(const el of document.querySelectorAll<HTMLDetailsElement>('details[data-report-section]')){
      const prior=disclosure.get(el.dataset.reportSection);if(prior!==undefined)el.open=prior;
    }
    const next=document.querySelector<HTMLElement>('.ld-modal');
    if(next){
      next.setAttribute('role','dialog');next.setAttribute('aria-modal','true');
      const title=next.querySelector<HTMLElement>('h2,h3');
      if(title){if(!title.id)title.id='ld-active-dialog-title';next.setAttribute('aria-labelledby',title.id);}
    }
    const changed=!!next && (!modal||modal.id!==next.id);
    if(changed && !modal && active)opener=active;
    const restore=!next&&modal?opener:active;
    if(!next&&modal)opener='';
    const scope=next??document;
    const target=changed ? next.querySelector<HTMLElement>(controls) : restore ? [...scope.querySelectorAll<HTMLElement>(restore)].find(visibleControl) : null;
    if(target){target.focus({preventScroll:true});
      if(!changed&&start!==null&&end!==null&&(target instanceof HTMLTextAreaElement||target instanceof HTMLInputElement))target.setSelectionRange(start,end);}
  };
}
export function installDialogKeys() {
  document.addEventListener('keydown',e=>{
    const dialog=document.querySelector<HTMLElement>('.ld-modal');
    if(!dialog)return;
    if(e.key==='Escape'){const close=dialog.querySelector<HTMLElement>('[data-action="close-modal"]');if(close){e.preventDefault();close.click();}return;}
    if(e.key!=='Tab')return;
    const items=[...dialog.querySelectorAll<HTMLElement>(controls)].filter(visibleControl);
    if(!items.length)return;
    if(e.shiftKey && document.activeElement===items[0]){e.preventDefault();items.at(-1)!.focus();}
    else if(!e.shiftKey && document.activeElement===items.at(-1)){e.preventDefault();items[0]!.focus();}
  });
}
