/* Navegación con mandos estándar mediante Gamepad API. */
(() => {
  'use strict';
  const style = document.createElement('style');
  style.textContent = `.t27-pad-focus{outline:3px solid #c5f36a!important;outline-offset:3px!important}#t27-pad-status{position:fixed;left:12px;bottom:12px;z-index:100000;background:#172b37;color:#e8f4e9;border:1px solid #739a68;border-radius:8px;padding:8px 12px;font:12px system-ui;pointer-events:none;max-width:70vw}`;
  document.head.append(style);
  const status = document.createElement('div');
  status.id = 't27-pad-status'; status.hidden = true; status.setAttribute('role','status');
  document.body.append(status);
  let selected = null, index = 0, signature = '', previous = [], active = false, padIndex = null, editing = false, nextMove = 0;
  const visible = el => !!el && !el.closest('[hidden]') && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
  function scope() {
    for (const id of ['cloudGate','storyScene','front']) { const el = document.getElementById(id); if (visible(el)) return el; }
    return document.body;
  }
  function controls() { return [...scope().querySelectorAll('button,select,input:not([type=hidden]):not([type=file]),a[href],textarea')].filter(el => visible(el) && !el.disabled); }
  function clear() { selected?.classList.remove('t27-pad-focus'); selected = null; }
  function choose(el, scroll = true) { if (!el) return; clear(); selected = el; el.classList.add('t27-pad-focus'); if (scroll) el.scrollIntoView({block:'nearest',inline:'nearest'}); }
  function sync() {
    const list = controls(), key = scope().id + ':' + list.map(el => el.id || el.getAttribute('onclick') || el.tagName).join('|');
    if (key !== signature) { signature = key; index = 0; editing = false; }
    if (!list.includes(selected)) { index = Math.min(index, Math.max(0,list.length-1)); choose(list[index],false); }
    return list;
  }
  function move(dx,dy) {
    const list = sync(); if (!list.length) return;
    if (editing && selected?.tagName === 'SELECT') { const el=selected; el.selectedIndex=Math.max(0,Math.min(el.options.length-1,el.selectedIndex+(dy||dx))); el.dispatchEvent(new Event('change',{bubbles:true})); return; }
    if (editing && selected?.type === 'number') { if ((dy||dx)>0) selected.stepUp(); else selected.stepDown(); selected.dispatchEvent(new Event('change',{bubbles:true})); return; }
    if (editing) return;
    const r=selected.getBoundingClientRect(), x=r.left+r.width/2,y=r.top+r.height/2;
    let best=null, score=Infinity;
    for(const el of list) { if(el===selected)continue; const b=el.getBoundingClientRect(), vx=b.left+b.width/2-x,vy=b.top+b.height/2-y,forward=vx*dx+vy*dy,side=Math.abs(vx*dy-vy*dx); if(forward>3 && forward+side*2.5<score){best=el;score=forward+side*2.5;} }
    if(!best) best=list[(list.indexOf(selected)+(dy||dx)+list.length)%list.length];
    index=list.indexOf(best); choose(best);
  }
  function confirm() { sync(); if(!selected)return; if(selected.matches('select,input:not([type=checkbox]):not([type=radio]),textarea')) { editing=!editing; if(editing)selected.focus({preventScroll:true}); else selected.blur(); } else selected.click(); }
  function back() { if(editing){editing=false;selected?.blur();return;} const list=sync(); const b=list.find(el=>el.tagName==='BUTTON' && /^(volver|cancelar|menú principal)(\s|$)/i.test(el.textContent.trim())); if(b)b.click(); }
  function tabs(delta) { if(scope()!==document.body)return; const buttons=[...document.querySelectorAll('#nav button')].filter(el=>visible(el)&&!el.disabled&&!/menú principal/i.test(el.textContent)); if(!buttons.length)return; let i=buttons.findIndex(el=>el.classList.contains('active')); if(i<0)i=buttons.findIndex(el=>el.textContent.trim()===page); buttons[(i+delta+buttons.length)%buttons.length].click(); }
  function shortcut(name) { if(scope()!==document.body)return; const b=[...document.querySelectorAll('#nav button')].find(el=>el.textContent.trim()===name&&!el.disabled); b?.click(); }
  function pause() { if(scope().id==='front'||scope()===document.body){const b=controls().find(el=>el.tagName==='BUTTON'&&/^(pausar|reanudar|continuar)$/i.test(el.textContent.trim())); b?.click();} }
  function loop(now) {
    requestAnimationFrame(loop);
    if(!navigator.getGamepads || document.hidden)return;
    const pads=Array.from(navigator.getGamepads()).filter(p=>p&&p.connected&&p.mapping==='standard');
    const pad=pads.find(p=>p.index===padIndex)||pads[0];
    if(!pad){if(padIndex!==null){clear();status.hidden=true;}padIndex=null;previous=[];active=false;editing=false;return;}
    const pressed=pad.buttons.map(b=>b.pressed);
    if(padIndex!==pad.index){padIndex=pad.index;previous=pressed;active=false;editing=false;}
    const edge=i=>pressed[i]&&!previous[i];
    const dx=pressed[14]||pad.axes[0]<-.65?-1:pressed[15]||pad.axes[0]>.65?1:0;
    const dy=pressed[12]||pad.axes[1]<-.65?-1:pressed[13]||pad.axes[1]>.65?1:0;
    if(dx||dy||pressed.some((v,i)=>v&&!previous[i]))active=true;
    status.hidden=false; status.textContent=editing?'MANDO · Editar: cruceta / teclado · ✕ u ○ salir':'MANDO CONECTADO · ✕ aceptar · ○ volver · L1/R1 pestañas';
    if(active){sync(); if((dx||dy)&&now>=nextMove){move(dx,dy);nextMove=now+180;} if(!dx&&!dy)nextMove=0;
      if(edge(0))confirm(); else if(edge(1))back(); else if(!editing){if(edge(4))tabs(-1);else if(edge(5))tabs(1);else if(edge(3))shortcut('Tácticas');else if(edge(2))shortcut('Plantilla');else if(edge(9))pause();}
    }
    previous=pressed;
  }
  document.addEventListener('pointerdown',()=>{active=false;editing=false;clear();});
  document.addEventListener('visibilitychange',()=>{previous=[];active=false;editing=false;clear();});
  requestAnimationFrame(loop);
})();
