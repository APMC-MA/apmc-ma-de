// Seitenkopf der Unterseiten: flache Punktkarte Europa – Asien-Pazifik im Stil des Globus.
// Von Mannheim ziehen sich Verbindungslinien nach Asien, danach laufen Lichtpunkte darauf entlang.
(function(){
  const M = window.APMC_MAP;
  const head = document.querySelector('.phero:not(.phero--legal)');
  if(!M || !head) return;
  let RM = matchMedia('(prefers-reduced-motion: reduce)').matches, q = 1;

  const cv = document.createElement('canvas');
  cv.className = 'phero__map'; cv.setAttribute('aria-hidden','true');
  head.insertBefore(cv, head.firstChild);
  const ctx = cv.getContext('2d');

  // Landzellen aus den Lauflängen lesen
  const cells = [];
  M.rows.split(';').forEach((row,y)=>{ let x=0, v=0; row.split(',').forEach(n=>{ n=+n; if(v) for(let k=x;k<x+n;k++) cells.push([k,y]); x+=n; v=1-v; }); });

  const CITY = { Mannheim:[49.49,8.47], Beijing:[39.9,116.4], Shanghai:[31.23,121.47], Seoul:[37.57,126.98], Tokyo:[35.68,139.69],
                 'Hong Kong':[22.32,114.17], Singapore:[1.35,103.82], Mumbai:[19.08,72.88] };
  const TARGETS = ['Shanghai','Tokyo','Seoul','Singapore','Hong Kong','Beijing','Mumbai'];
  const LABELS = {Mannheim:1, Shanghai:1, Tokyo:1, Singapore:1, Mumbai:1};

  let W=0, H=0, dpr=1, s=1, ox=0, oy=0, base=null, px=0, py=0, tx=0, ty=0, t0=null, run=true;
  const pos = (lat,lon) => [ox + ((lon - M.lon0)/M.step)*s, oy + ((M.lat1 - lat)/M.step)*s];

  function layout(){
    const r = head.getBoundingClientRect();
    dpr = Math.min(2, devicePixelRatio||1)*q; W = r.width; H = r.height;
    cv.width = W*dpr; cv.height = H*dpr;
    // Karte füllt die dunkle Fläche oberhalb des Übergangs, rechtsbündig (Asien rechts, Text links)
    const afterH = parseFloat(getComputedStyle(head,'::after').height) || 300;
    const dark = Math.max(240, H - afterH*.5);
    // Animation liegt über dem Übergang und blendet nach unten weich aus, bevor es hell wird
    cv.style.setProperty('--vfade0', (H - afterH*.66).toFixed(0)+'px'); cv.style.setProperty('--vfade1', (H - afterH*.44).toFixed(0)+'px');
    const wide = W >= 900;
    s = Math.min(dark*0.98 / M.h, (W * (wide ? 0.74 : 1.0)) / M.w);   // immer ganze Strecke Europa → Asien sichtbar
    const mw = M.w*s, mh = M.h*s;
    ox = wide ? W - mw - Math.max(0, (W - 1400)/2) : (W - mw)/2;
    oy = Math.max(8, (dark - mh)/2);
    // Punkte einmal vorzeichnen
    base = document.createElement('canvas'); base.width = cv.width; base.height = cv.height;
    const b = base.getContext('2d'); b.scale(dpr,dpr);
    const r0 = Math.max(.9, s*.2);
    for(const [x,y] of cells){
      const cx = ox + (x+.5)*s, cy = oy + (y+.5)*s;
      const lat = M.lat1 - (y+.5)*M.step;
      const a = .22 + .18*Math.max(0, Math.min(1, (lat+10)/70)); // nach Norden etwas heller
      b.fillStyle = `rgba(160,198,240,${a.toFixed(3)})`;
      b.beginPath(); b.arc(cx, cy, r0, 0, 7); b.fill();
    }
    arcs = TARGETS.map((k,i)=>{
      const [x0,y0] = pos(...CITY.Mannheim), [x1,y1] = pos(...CITY[k]);
      const d = Math.hypot(x1-x0, y1-y0);
      return { k, x0, y0, x1, y1, cx:(x0+x1)/2, cy:Math.min(y0,y1) - d*.28, i, speed:.11 + (i%3)*.025, off:i*.37 };
    });
    if(RM) draw(performance.now());
  }
  let arcs = [];
  const bez = (A,t) => { const u=1-t; return [u*u*A.x0 + 2*u*t*A.cx + t*t*A.x1, u*u*A.y0 + 2*u*t*A.cy + t*t*A.y1]; };

  function draw(now){
    if(t0===null) t0 = now;
    const T = (now - t0)/1000;
    px += (tx-px)*.06; py += (ty-py)*.06;   // weiche Parallaxe zur Maus
    ctx.setTransform(1,0,0,1,0,0); ctx.clearRect(0,0,cv.width,cv.height);
    ctx.drawImage(base, px*dpr, py*dpr);
    ctx.setTransform(dpr,0,0,dpr,px*dpr,py*dpr);
    ctx.lineCap = 'round';

    for(const A of arcs){
      // Linie zeichnet sich beim Laden von Mannheim aus nach Asien
      const grow = RM ? 1 : Math.max(0, Math.min(1, (T - .35 - A.i*.14)/1.5));
      if(grow<=0) continue;
      const g = 1-Math.pow(1-grow,3), n = 40;
      ctx.strokeStyle = 'rgba(205,228,252,.30)'; ctx.lineWidth = 1;
      ctx.beginPath();
      for(let j=0;j<=n*g;j++){ const [x,y]=bez(A,j/n); j?ctx.lineTo(x,y):ctx.moveTo(x,y); }
      ctx.stroke();
      if(grow<1){ const [hx,hy]=bez(A,g); ctx.fillStyle='#fff'; ctx.beginPath(); ctx.arc(hx,hy,2,0,7); ctx.fill(); continue; }
      if(RM) continue;
      // Lichtpunkt mit Schweif läuft entlang der Linie
      const p = ((T - 1.9 - A.i*.14)*A.speed + A.off) % 1.35;
      if(p>=0 && p<=1){
        for(let k=0;k<12;k++){ const q=p-k*.012; if(q<0) break; const [x,y]=bez(A,q); const f=1-k/12;
          ctx.fillStyle=`rgba(255,255,255,${(.85*f).toFixed(2)})`; ctx.beginPath(); ctx.arc(x,y,1.9*f+.4,0,7); ctx.fill(); }
      } else if(p>1 && p<1.3){ // Ankunft: Ring um die Stadt
        const k=(p-1)/.3; ctx.strokeStyle=`rgba(255,255,255,${(.7*(1-k)).toFixed(2)})`; ctx.lineWidth=1.2;
        ctx.beginPath(); ctx.arc(A.x1,A.y1,3+k*16,0,7); ctx.stroke();
      }
    }

    // Städte und Beschriftung
    ctx.font = '600 10.5px "Hanken Grotesk", sans-serif'; ctx.textBaseline = 'middle';
    for(const k in CITY){
      const [x,y] = pos(...CITY[k]); const home = k==='Mannheim';
      const vis = home ? 1 : (RM ? 1 : Math.max(0, Math.min(1, (T - 1.2)/0.8)));
      if(vis<=0) continue;
      ctx.fillStyle = `rgba(255,255,255,${vis})`; ctx.beginPath(); ctx.arc(x,y,home?3.2:2.2,0,7); ctx.fill();
      if(home && !RM){ const pl=(T%2.6)/2.6; ctx.strokeStyle=`rgba(255,255,255,${(.75*(1-pl)).toFixed(2)})`; ctx.lineWidth=1.3; ctx.beginPath(); ctx.arc(x,y,4+pl*18,0,7); ctx.stroke(); }
      if(LABELS[k] && W>=700 && x > W*.45){ ctx.fillStyle=`rgba(225,238,252,${(.75*vis).toFixed(2)})`; ctx.fillText((document.documentElement.lang||'').startsWith('zh') ? ({Mannheim:'曼海姆',Shanghai:'上海',Tokyo:'东京',Singapore:'新加坡',Mumbai:'孟买'}[k]||k) : k.toUpperCase(), x+7, y-(home?7:0)); }
    }
  }

  const pace = window.APMC_PACE(() => { if(q <= .5) return false; q -= .25; layout(); return true; }, () => { RM = true; draw(performance.now()); });
  function frame(now){ if(!run || RM || !pace(now)) return; draw(now); requestAnimationFrame(frame); }
  new ResizeObserver(layout).observe(head); layout();
  if(!RM){
    head.addEventListener('pointermove', e=>{ const r=head.getBoundingClientRect(); tx=((e.clientX-r.left)/r.width-.5)*-14; ty=((e.clientY-r.top)/r.height-.5)*-8; });
    head.addEventListener('pointerleave', ()=>{ tx=0; ty=0; });
    new IntersectionObserver(([e])=>{ const was=run; run=e.isIntersecting; if(run&&!was&&!RM){ pace.reset(); requestAnimationFrame(frame); } }).observe(head);
    requestAnimationFrame(frame);
  }
})();
