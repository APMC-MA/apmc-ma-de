// Seitenkopf „Mitmachen“ und „Teams“: Viele einzelne Punkte fliegen auf geschwungenen Bahnen herein und setzen sich zur APMC-Blüte zusammen.
// Bild dahinter: Jede*r Einzelne wird Teil des Ganzen. Danach atmet die Blüte ruhig, ein Lichtband zieht langsam darüber,
// und die Maus schiebt Punkte federnd zur Seite. Alles zeitbasiert, damit es bei jeder Bildrate gleich ruhig läuft.
APMC_FX(api => {
  let lines = [], fill = [], dust = [], R = 1, spr = null, sprSoft = null, lastT = null;
  const rnd = (a,b) => a + Math.random()*(b-a);
  const ready = APMC_FX.load('img/logo.png').then(img => {
    if(!img) return;
    const S = 260, c = document.createElement('canvas'); c.width = c.height = S;
    const x = c.getContext('2d', {willReadFrequently:true}); x.drawImage(img, 0, 0, S, S);
    const d = x.getImageData(0, 0, S, S).data;
    const at = (xx,yy) => (Math.round(yy)*S + Math.round(xx))*4;
    // Linien des Logos: dichter abgetastet (gleichmäßiges Dreiecksraster), Blütenblätter: grobes Raster mit wenig Deckkraft
    for(let yy=1; yy<S-1; yy+=2.6) for(let xx=1; xx<S-1; xx+=2.6){
      const jx = xx + ((Math.round(yy/2.6))%2 ? 1.3 : 0), o = at(jx,yy);
      if(jx >= S-1 || d[o+3] < 140) continue;
      if(d[o] < 150) lines.push({ ux:jx/S-.5, uy:yy/S-.5 });
    }
    for(let yy=2; yy<S-2; yy+=7) for(let xx=2; xx<S-2; xx+=7){
      const jx = xx + ((Math.round(yy/7))%2 ? 3.5 : 0), o = at(jx,yy);
      if(jx < S-2 && d[o+3] > 140 && d[o] >= 150) fill.push({ ux:jx/S-.5, uy:yy/S-.5, fill:1 });
    }
    for(const p of lines.concat(fill)){
      const r = Math.hypot(p.ux, p.uy), a0 = Math.atan2(p.uy, p.ux);
      // Start weit außen, leicht versetzt; die Bahn biegt sich wie bei einem Wirbel ins Zentrum
      Object.assign(p, { r, a0, sa: a0 + rnd(-.9,.9) + Math.PI*.15, sd: rnd(1.15, 2.1), curl: rnd(.6, 1.4) * (Math.random()<.5?-1:1),
        delay: .15 + r*1.5 + rnd(0,.55), dur: rnd(1.5, 2.1), ox:0, oy:0, vx:0, vy:0, tw: rnd(0,6.28), sz: p.fill ? rnd(.55,.8) : rnd(.85,1.15) });
    }
    for(let i=0;i<90;i++) dust.push({ u:Math.random(), v:Math.random(), s:rnd(.08,.3), ph:rnd(0,6.28), z:rnd(.3,1) });
    const mk = (s, a, b) => { const cv = document.createElement('canvas'); cv.width = cv.height = s; const g = cv.getContext('2d'), gr = g.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);
      gr.addColorStop(0,'rgba(255,255,255,1)'); gr.addColorStop(a,'rgba(226,239,255,'+b+')'); gr.addColorStop(1,'rgba(226,239,255,0)'); g.fillStyle = gr; g.fillRect(0,0,s,s); return cv; };
    spr = mk(24,.42,.85); sprSoft = mk(64,.15,.35);
  });
  const easeOut = k => 1 - Math.pow(1-k, 4);
  return {
    ready,
    layout(a){ R = Math.min(a.box.w, a.box.h) * .42; },
    draw(a, T){
      if(!spr) return;
      const dt = lastT===null ? 0 : Math.min(.05, Math.max(0, T-lastT)); lastT = T;
      const c = a.ctx, b = a.box, cx = b.cx + a.px*.5, cy = b.cy + a.py*.5;
      const settle = a.RM ? 1 : Math.min(1, Math.max(0, (T-1.6)/1.6));   // 0 während des Einflugs, 1 wenn die Blüte steht

      // Hintergrund: weicher Schein, der mit der Blüte heller wird
      const glow = c.createRadialGradient(cx,cy,R*.15,cx,cy,R*1.6);
      glow.addColorStop(0,`rgba(110,170,240,${(.12+.14*settle).toFixed(3)})`); glow.addColorStop(1,'rgba(110,170,240,0)');
      c.fillStyle = glow; c.beginPath(); c.arc(cx,cy,R*1.6,0,7); c.fill();

      // feiner Staub mit Tiefe (nähere Teilchen bewegen sich stärker mit der Maus)
      for(const p of dust){
        const x = b.left + p.u*b.w + Math.sin(T*p.s + p.ph)*16*p.z + a.px*p.z*.6, y = b.top + p.v*b.h + Math.cos(T*p.s*.8 + p.ph)*11*p.z + a.py*p.z*.6;
        c.globalAlpha = (.08 + .14*p.z) * (.7 + .3*Math.sin(T*.9 + p.ph)); const s = 2 + 3*p.z; c.drawImage(spr, x-s/2, y-s/2, s, s);
      }

      // ruhiger Orbit um die Blüte
      if(settle > 0){
        c.globalAlpha = .1*settle; c.strokeStyle = 'rgba(205,228,252,1)'; c.lineWidth = 1;
        c.beginPath(); c.ellipse(cx, cy, R*1.18, R*1.18, 0, 0, 7); c.stroke();
        for(let i=0;i<3;i++){ const an = T*.18 + i*2.094; c.globalAlpha = .55*settle; const s = 5;
          c.drawImage(spr, cx + Math.cos(an)*R*1.18 - s/2, cy + Math.sin(an)*R*1.18 - s/2, s, s); }
      }

      const breath = 1 + .01*Math.sin(T*.9), rot = a.RM ? 0 : .025*Math.sin(T*.21), cr = Math.cos(rot), sr = Math.sin(rot);
      const size = Math.max(2.2, R/56), band = (T*.16) % 2.4 - .7;   // Lichtband läuft diagonal über die Blüte
      const kSpring = 1 - Math.exp(-dt*9), kDamp = Math.exp(-dt*6);
      const draw = (p) => {
        const k = a.RM ? 1 : Math.max(0, Math.min(1, (T - p.delay)/p.dur)), e = easeOut(k);
        const ux = p.ux*cr - p.uy*sr, uy = p.ux*sr + p.uy*cr;
        const tx = cx + ux*2*R*breath, ty = cy + uy*2*R*breath;
        // Bahn: Radius schrumpft, Winkel dreht sich (Wirbel), am Ende genau auf dem Ziel
        const rr = (p.sd*(1-e) + p.r*2*e) * R, an = p.sa + (p.a0 - p.sa)*e + p.curl*(1-e)*(1-e);
        let x = k>=1 ? tx : cx + Math.cos(an)*rr + (tx - (cx + Math.cos(p.a0)*p.r*2*R))*e;
        let y = k>=1 ? ty : cy + Math.sin(an)*rr*.82 + (ty - (cy + Math.sin(p.a0)*p.r*2*R*.82))*e;
        // Maus: Feder mit Dämpfung, Punkte weichen aus und schwingen zurück
        const dx = x + p.ox - a.mx, dy = y + p.oy - a.my, dd = Math.hypot(dx,dy), rad = R*.42;
        const f = dd < rad && dd > .001 ? (1 - dd/rad)*(1 - dd/rad)*R*.28 : 0;
        p.vx = (p.vx + ((f ? dx/dd*f : 0) - p.ox)*kSpring)*kDamp; p.vy = (p.vy + ((f ? dy/dd*f : 0) - p.oy)*kSpring)*kDamp;
        p.ox += p.vx; p.oy += p.vy; x += p.ox; y += p.oy;
        const sheen = settle * Math.max(0, 1 - Math.abs((p.ux + p.uy)*.7 - band)/.16);
        let al = (.15 + .85*e) * (p.fill ? .32 : (k>=1 ? .74 + .2*Math.sin(T*1.6 + p.tw) : 1));
        al = Math.min(1, al + sheen*(p.fill ? .35 : .4));
        const s = size*p.sz*(1 + .5*sheen) * (k<1 ? 1 + (1-e)*.8 : 1);
        c.globalAlpha = al; c.drawImage(spr, x-s/2, y-s/2, s, s);
        if(sheen > .5 && !p.fill){ c.globalAlpha = (sheen-.5)*.25; c.drawImage(sprSoft, x-s*1.6, y-s*1.6, s*3.2, s*3.2); }
      };
      fill.forEach(draw); lines.forEach(draw);
      c.globalAlpha = 1;
    }
  };
});
