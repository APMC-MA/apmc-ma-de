// Gemeinsames Grundgerüst für die Animationen in den Seitenköpfen.
// APMC_FX(setup): setup(api) liefert { layout(api), draw(api, T) }.
// Kümmert sich um Canvas, Größe, freien Platz rechts vom Text, weiches Ausblenden nach unten,
// Mausposition, Pause außerhalb des Bildschirms und „Bewegung reduzieren“.
window.APMC_FX = function(setup){
  const head = document.querySelector('.phero:not(.phero--legal)');
  if(!head) return;
  // Handy: Logos und Ortsnamen der Kopfgrafik lägen direkt hinter dem Text, deshalb dort weglassen
  if(innerWidth<=600 && /(partners|jobs)(\.html)?$/.test(location.pathname)) return;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cv = document.createElement('canvas');
  cv.className = 'phero__map phero__fx'; cv.setAttribute('aria-hidden','true');
  head.insertBefore(cv, head.firstChild);
  const ctx = cv.getContext('2d');
  const api = { head, cv, ctx, RM, W:0, H:0, dpr:1, mx:-1e4, my:-1e4, px:0, py:0, box:null,
    lang: document.documentElement.lang === 'de' ? 'de' : document.documentElement.lang.startsWith('zh') ? 'zh' : 'en' };
  const fx = setup(api);
  let t0 = null, run = true, tx = 0, ty = 0, ready = false, last = 0, q = 1, frozen = false;

  function layout(){
    const r = head.getBoundingClientRect();
    api.dpr = Math.min(2, devicePixelRatio||1)*q; api.W = r.width; api.H = r.height;
    cv.width = api.W*api.dpr; cv.height = api.H*api.dpr;
    const afterH = parseFloat(getComputedStyle(head,'::after').height) || 300;
    const dark = Math.max(240, api.H - afterH*.5);
    cv.style.setProperty('--vfade0', (api.H - afterH*.66).toFixed(0)+'px');
    cv.style.setProperty('--vfade1', (api.H - afterH*.44).toFixed(0)+'px');
    const wide = api.W >= 900;
    let textRight = 0;
    head.querySelectorAll('.wrap > *').forEach(el=>{ const rg=document.createRange(); rg.selectNodeContents(el); textRight = Math.max(textRight, rg.getBoundingClientRect().right - r.left); });
    const w = wide ? Math.min(760, Math.max(560, api.W - textRight - 30)) : api.W*.95;
    const left = wide ? api.W - w - Math.max(0,(api.W-1500)/2) : api.W*.025;
    const h = Math.min(dark - 24, 520);
    api.box = { left, top:12, w, h, cx:left + w/2, cy:12 + h/2, wide, dark, scale: wide ? Math.min(1.1, Math.max(.78, w/680)) : .62 };
    fx.layout && fx.layout(api);
    ready = true;
    if(RM || frozen) draw(performance.now());
  }
  function draw(now){
    if(!ready) return;
    if(t0===null) t0 = now;
    const dt = last ? Math.min(.05,(now-last)/1000) : 0; last = now; const k = 1-Math.exp(-dt*3.6);   // same feel at any frame rate
    api.px += (tx-api.px)*k; api.py += (ty-api.py)*k;
    const c = api.ctx; c.setTransform(api.dpr,0,0,api.dpr,0,0); c.clearRect(0,0,api.W,api.H);
    fx.draw(api, RM || frozen ? 99 : (now - t0)/1000 * .7);   // Corporate-Stil: 30 % langsamer
  }
  const pace = window.APMC_PACE(
    () => { if(q <= .5) return false; q -= .25; layout(); return true; },
    () => { frozen = true; api.RM = true; draw(performance.now()); });
  function frame(now){ if(!run || frozen || !pace(now)) return; draw(now); requestAnimationFrame(frame); }
  const start = () => {
    new ResizeObserver(layout).observe(head); layout();
    if(RM) return;
    head.addEventListener('pointermove', e=>{ const r=head.getBoundingClientRect(); api.mx=e.clientX-r.left; api.my=e.clientY-r.top; tx=(api.mx/r.width-.5)*-6; ty=(api.my/r.height-.5)*-4; });
    head.addEventListener('pointerleave', ()=>{ api.mx=api.my=-1e4; tx=ty=0; });
    new IntersectionObserver(([e])=>{ const was=run; run=e.isIntersecting; if(run&&!was&&!frozen){ last=0; pace.reset(); requestAnimationFrame(frame); } }).observe(head);
    requestAnimationFrame(frame);
  };
  (fx.ready || Promise.resolve()).then(start);
};
window.APMC_FX.load = src => new Promise(r=>{ const i=new Image(); i.onload=()=>r(i); i.onerror=()=>r(null); i.src=src; });
