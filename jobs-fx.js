// Seitenkopf „Job Wall“: Radar über der Punktkarte, ausgehend von Mannheim.
// Der Strahl streicht ruhig über die Karte, Land hinter ihm glimmt kurz nach. Wo er die Orte der aktuellen
// Stellen erfasst (aus APMC_JOBS gezählt), leuchten sie auf und senden einen Ping. Alles zeitbasiert.
APMC_FX(api => {
  const M = window.APMC_MAP;
  if(!M) return { draw(){} };
  const cells = [];
  M.rows.split(';').forEach((row,y)=>{ let x=0, v=0; row.split(',').forEach(n=>{ n=+n; if(v) for(let k=x;k<x+n;k++) cells.push([k,y]); x+=n; v=1-v; }); });

  // Orte der Stellen: Deutschland wird zusammengefasst, Ausland einzeln
  const PLACES = [
    {re:/tokyo|tokio/i, lat:35.68, lon:139.69, en:'Tokyo', de:'Tokio', zh:'东京'},
    {re:/shanghai/i, lat:31.23, lon:121.47, en:'Shanghai', de:'Shanghai', zh:'上海'},
    {re:/singapore|singapur/i, lat:1.35, lon:103.82, en:'Singapore', de:'Singapur', zh:'新加坡'},
    {re:/seoul/i, lat:37.57, lon:126.98, en:'Seoul', de:'Seoul', zh:'首尔'},
    {re:/hong kong|hongkong/i, lat:22.32, lon:114.17, en:'Hong Kong', de:'Hongkong', zh:'香港'},
    {re:/beijing|peking/i, lat:39.9, lon:116.4, en:'Beijing', de:'Peking', zh:'北京'},
    {re:/.*/, lat:50.6, lon:9.8, en:'Germany', de:'Deutschland', zh:'德国', de_:true}
  ];
  const today = new Date().toISOString().slice(0,10);
  const live = (window.APMC_JOBS||[]).filter(j => j.deadline ? j.deadline >= today : true);
  const pins = PLACES.map(p=>({...p, n:0, flash:0, ping:-1}));
  live.forEach(j=>{ const pl = typeof j.place==='string' ? j.place : (j.place && (j.place.en||'')) ; const hit = pins.find(p=>p.re.test(pl)); if(hit) hit.n++; });
  const shown = pins.filter(p=>p.n>0);

  const TAU = Math.PI*2, SPEED = .62, TRAIL = 1.15;   // rad/s, Länge des Nachleuchtens in rad
  let s=1, ox=0, oy=0, base=null, cx=0, cy=0, Rmax=1, dots=[], spr=null, lastT=null, prevSweep=null;
  const pos = (lat,lon) => [ox + ((lon - M.lon0)/M.step)*s, oy + ((M.lat1 - lat)/M.step)*s];
  const ang = (x,y) => { let a = Math.atan2(y-cy, x-cx); return a<0 ? a+TAU : a; };
  const behind = (sweep, a) => ((sweep - a) % TAU + TAU) % TAU;      // wie weit liegt ein Winkel hinter dem Strahl

  return {
    layout(a){
      const b = a.box;
      s = Math.min(b.w / M.w, b.h / M.h) * 1.02;
      ox = b.left + (b.w - M.w*s)/2; oy = b.top + (b.h - M.h*s)/2;
      [cx,cy] = pos(49.49, 8.47);
      Rmax = Math.hypot(Math.max(cx-b.left, b.left+b.w-cx), Math.max(cy-b.top, b.top+b.h-cy));
      base = document.createElement('canvas'); base.width = a.cv.width; base.height = a.cv.height;
      const g = base.getContext('2d'); g.scale(a.dpr,a.dpr);
      const r0 = Math.max(.9, s*.2);
      dots = cells.map(([x,y]) => { const X = ox+(x+.5)*s, Y = oy+(y+.5)*s; return { x:X, y:Y, a:ang(X,Y), d:Math.hypot(X-cx,Y-cy) }; });
      g.fillStyle = 'rgba(160,198,240,.26)';
      for(const p of dots){ g.beginPath(); g.arc(p.x, p.y, r0, 0, 7); g.fill(); }
      // feine Skala: Ringe und Gradstriche am äußeren Ring
      g.lineWidth = 1;
      for(let i=1;i<=4;i++){ g.strokeStyle = `rgba(205,228,252,${(.09 - i*.012).toFixed(3)})`; g.beginPath(); g.arc(cx,cy,Rmax*i/4.4,0,7); g.stroke(); }
      const ro = Rmax*4/4.4;
      for(let i=0;i<72;i++){ const an = i/72*TAU, l = i%6 ? 4 : 9; g.strokeStyle = `rgba(205,228,252,${i%6 ? .09 : .18})`;
        g.beginPath(); g.moveTo(cx+Math.cos(an)*ro, cy+Math.sin(an)*ro); g.lineTo(cx+Math.cos(an)*(ro-l), cy+Math.sin(an)*(ro-l)); g.stroke(); }
      spr = document.createElement('canvas'); spr.width = spr.height = 16; const sg = spr.getContext('2d'), gr = sg.createRadialGradient(8,8,0,8,8,8);
      gr.addColorStop(0,'rgba(220,236,255,1)'); gr.addColorStop(.5,'rgba(170,210,250,.7)'); gr.addColorStop(1,'rgba(170,210,250,0)'); sg.fillStyle = gr; sg.fillRect(0,0,16,16);
      shown.forEach(p=>{ [p.x,p.y] = pos(p.lat,p.lon); p.a = ang(p.x,p.y); });
    },
    draw(a, T){
      const dt = lastT===null ? 0 : Math.min(.05, Math.max(0, T-lastT)); lastT = T;
      const c = a.ctx, px = a.px*.4, py = a.py*.4;
      c.drawImage(base, px, py, a.W, a.H);
      c.save(); c.translate(px,py);
      const sweep = a.RM ? 5.6 : (T*SPEED) % TAU;

      // Nachleuchten als weicher Fächer, der zum Strahl hin heller wird
      if(c.createConicGradient){
        const g = c.createConicGradient(sweep - TRAIL, cx, cy), t = TRAIL/TAU;
        g.addColorStop(0,'rgba(140,190,245,0)'); g.addColorStop(t*.55,'rgba(150,198,248,.05)'); g.addColorStop(t*.9,'rgba(160,205,250,.16)');
        g.addColorStop(t,'rgba(185,220,255,.3)'); g.addColorStop(Math.min(1,t+.0008),'rgba(185,220,255,0)'); g.addColorStop(1,'rgba(140,190,245,0)');
        c.fillStyle = g; c.beginPath(); c.arc(cx,cy,Rmax*4/4.4,0,7); c.fill();
      }
      // Land direkt hinter dem Strahl glimmt nach
      if(!a.RM && spr){
        const sz = Math.max(3, s*.9);
        for(const p of dots){ const bh = behind(sweep, p.a); if(bh > .7) continue; const f = 1 - bh/.7;
          c.globalAlpha = f*f*.55; c.drawImage(spr, p.x-sz/2, p.y-sz/2, sz, sz); }
        c.globalAlpha = 1;
      }
      // Strahl: feine Linie mit hellem Kopf am Rand
      const ex = cx+Math.cos(sweep)*Rmax*4/4.4, ey = cy+Math.sin(sweep)*Rmax*4/4.4, lg = c.createLinearGradient(cx,cy,ex,ey);
      lg.addColorStop(0,'rgba(230,242,255,.75)'); lg.addColorStop(1,'rgba(230,242,255,.1)');
      c.strokeStyle = lg; c.lineWidth = 1.2; c.beginPath(); c.moveTo(cx,cy); c.lineTo(ex,ey); c.stroke();

      // Mannheim mit ruhigem Puls
      const pu = a.RM ? 0 : (T % 2.6)/2.6;
      c.strokeStyle = `rgba(255,255,255,${(.6*(1-pu)*(1-pu)).toFixed(3)})`; c.lineWidth = 1.2; c.beginPath(); c.arc(cx,cy,4+pu*26,0,7); c.stroke();
      c.fillStyle = '#fff'; c.beginPath(); c.arc(cx,cy,3.4,0,7); c.fill();

      // Orte: leuchten auf, wenn der Strahl sie überquert, und klingen weich aus
      const fs = Math.round(10.5*a.box.scale+1);
      c.font = `600 ${fs}px "Hanken Grotesk", sans-serif`; c.textBaseline = 'middle';
      shown.forEach(p=>{
        if(!a.RM && prevSweep!==null){ const crossed = behind(sweep, p.a) < behind(prevSweep, p.a); if(crossed){ p.flash = 1; p.ping = 0; } }
        p.flash *= Math.exp(-dt*.9); if(p.ping >= 0){ p.ping += dt/1.4; if(p.ping > 1) p.ping = -1; }
        const f = a.RM ? .7 : p.flash, r = 3.2 + 1.6*f;
        const g = c.createRadialGradient(p.x,p.y,0,p.x,p.y,r*5); g.addColorStop(0,`rgba(255,214,140,${(.12+.5*f).toFixed(3)})`); g.addColorStop(1,'rgba(255,214,140,0)');
        c.fillStyle = g; c.beginPath(); c.arc(p.x,p.y,r*5,0,7); c.fill();
        c.fillStyle = `rgba(255,232,190,${(.6+.4*f).toFixed(3)})`; c.beginPath(); c.arc(p.x,p.y,r,0,7); c.fill();
        if(p.ping >= 0){ const k = 1 - Math.pow(1-p.ping, 3); c.strokeStyle = `rgba(255,230,180,${(.65*(1-p.ping)).toFixed(3)})`; c.lineWidth = 1; c.beginPath(); c.arc(p.x,p.y,5+k*26,0,7); c.stroke(); }
        // Beschriftung als ruhige Kapsel
        const label = `${(p[a.lang]||p.en).toUpperCase()} · ${p.n}`, tw = c.measureText(label).width, lx = p.x + 11, h = fs + 9;
        c.fillStyle = `rgba(7,20,46,${(.42+.2*f).toFixed(3)})`; c.beginPath();
        if(c.roundRect) c.roundRect(lx-6, p.y-h/2, tw+12, h, h/2); else c.rect(lx-6, p.y-h/2, tw+12, h); c.fill();
        c.fillStyle = `rgba(235,244,255,${(.7+.3*f).toFixed(3)})`; c.fillText(label, lx, p.y+.5);
      });
      prevSweep = sweep;
      c.restore();
    }
  };
});
