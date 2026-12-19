// Seitenkopf „Events“: Warme Laternen steigen in mehreren Tiefen ruhig nach oben, ein Bezug zu asiatischen Festen.
// Nahe Laternen sind größer, heller und schneller, ferne klein und gedämpft; jede schwankt leicht und ihr Licht flackert.
// Die Maus verschiebt die Ebenen sanft gegeneinander (Parallaxe). Bei „Bewegung reduzieren“ stehen sie still.
APMC_FX(api => {
  const N = 30, L = [], sparks = [];
  const rnd = (a,b) => a + Math.random()*(b-a);
  let spr = [], halo = null, lastT = null, B = null;
  // Antippen: die getroffene (oder nächste) Laterne leuchtet ein paar Sekunden heller auf und steigt etwas schneller
  api.head.addEventListener('pointerdown', e => {
    if(e.target.closest('a,button,input,textarea')) return;
    const r = api.head.getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top;
    let best = null, bd = 1e9;
    for(const l of L){ if(l.sx === undefined) continue; const d = Math.hypot(l.sx - mx, l.sy - my) - l.sh*.5; if(d < bd){ bd = d; best = l; } }
    if(best && bd < 70) best.boost = 1;
  });

  // Laterne einmal in hoher Qualität vorzeichnen (in drei Größen), dann nur noch skaliert setzen
  function lantern(h){
    const w = h*.66, pad = 4, cv = document.createElement('canvas'); cv.width = Math.ceil(w+pad*2); cv.height = Math.ceil(h*1.22+pad*2);
    const g = cv.getContext('2d'), cx = cv.width/2, cy = pad + h*.12 + h*.44;
    // Körper: gewölbt, innen hell und warm, zum Rand hin rot
    const body = g.createRadialGradient(cx, cy+h*.06, h*.04, cx, cy, h*.5);
    body.addColorStop(0,'#fff3d6'); body.addColorStop(.32,'#ffc978'); body.addColorStop(.7,'#ef7d3c'); body.addColorStop(1,'#b8452a');
    g.fillStyle = body; g.beginPath(); g.ellipse(cx, cy, w/2, h*.42, 0, 0, Math.PI*2); g.fill();
    // Rippen aus Papier
    g.strokeStyle = 'rgba(120,36,18,.28)'; g.lineWidth = Math.max(.6, h/90);
    for(let i=-2;i<=2;i++){ g.beginPath(); g.ellipse(cx, cy, Math.abs(i)/2.6*w/2 + .01, h*.42, 0, 0, Math.PI*2); g.stroke(); }
    for(let i=1;i<4;i++){ const yy = cy - h*.42 + i*h*.21, k = Math.sqrt(1 - Math.pow((yy-cy)/(h*.42),2)); g.beginPath(); g.moveTo(cx - w/2*k, yy); g.lineTo(cx + w/2*k, yy); g.stroke(); }
    // Glanz oben links
    const sh = g.createRadialGradient(cx - w*.18, cy - h*.2, 0, cx - w*.18, cy - h*.2, h*.3);
    sh.addColorStop(0,'rgba(255,255,255,.35)'); sh.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle = sh; g.beginPath(); g.ellipse(cx, cy, w/2, h*.42, 0, 0, Math.PI*2); g.fill();
    // Kappen und Quaste
    g.fillStyle = '#5a2116'; const cw = w*.46, ch = h*.07;
    g.beginPath(); g.roundRect ? g.roundRect(cx-cw/2, cy-h*.42-ch*.55, cw, ch, ch/2) : g.rect(cx-cw/2, cy-h*.42-ch*.55, cw, ch); g.fill();
    g.beginPath(); g.roundRect ? g.roundRect(cx-cw/2, cy+h*.42-ch*.45, cw, ch, ch/2) : g.rect(cx-cw/2, cy+h*.42-ch*.45, cw, ch); g.fill();
    g.strokeStyle = 'rgba(255,190,120,.6)'; g.lineWidth = Math.max(.7, h/70); g.beginPath(); g.moveTo(cx, cy+h*.42+ch*.5); g.lineTo(cx, cy+h*.58); g.stroke();
    return cv;
  }
  function mkHalo(){ const s = 128, cv = document.createElement('canvas'); cv.width = cv.height = s; const g = cv.getContext('2d'), gr = g.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);
    gr.addColorStop(0,'rgba(255,190,110,.55)'); gr.addColorStop(.3,'rgba(255,160,80,.22)'); gr.addColorStop(1,'rgba(255,150,70,0)'); g.fillStyle = gr; g.fillRect(0,0,s,s); return cv; }

  function spawn(l, first){
    l.z = Math.pow(Math.random(), 1.6);                         // 0 = fern, 1 = nah; mehr ferne als nahe
    l.h = 16 + l.z*52;                                          // Höhe in px (vor Skalierung)
    l.u = rnd(-.05, 1.05); l.v = first ? rnd(0, 1.1) : rnd(1.08, 1.25);
    l.vs = (.018 + l.z*.04) * rnd(.85, 1.15);                   // Steiggeschwindigkeit (Anteile der Höhe pro s)
    l.sw = rnd(.4, 1.1); l.ph = rnd(0, 6.28); l.fl = rnd(5, 9); l.tilt = rnd(-.06,.06); l.boost = 0;
    return l;
  }
  return {
    layout(a){
      B = a.box;
      const k = a.box.scale;
      spr = [lantern(40*k), lantern(80*k), lantern(140*k)]; halo = mkHalo();
      if(!L.length){ for(let i=0;i<N;i++) L.push(spawn({}, true)); L.sort((p,q)=>p.z-q.z); for(let i=0;i<26;i++) sparks.push({ u:Math.random(), v:Math.random(), s:rnd(.01,.03), ph:rnd(0,6.28) }); }
    },
    draw(a, T){
      if(!halo) return;
      const dt = lastT===null ? 0 : Math.min(.05, Math.max(0, T-lastT)); lastT = T;
      const c = a.ctx, b = a.box, k = b.scale, W = b.w + 160, X0 = b.left - 80, top = -60, H = b.dark + 60;
      // warmer Schimmer am unteren Rand, als käme das Licht von einem Fest darunter
      const gl = c.createRadialGradient(b.cx, b.top + b.h*.95, 0, b.cx, b.top + b.h*.95, b.w*.7);
      gl.addColorStop(0,'rgba(255,170,90,.12)'); gl.addColorStop(1,'rgba(255,170,90,0)'); c.fillStyle = gl; c.fillRect(0,0,a.W,a.H);
      // Funken
      c.globalCompositeOperation = 'lighter';
      for(const s of sparks){ if(!a.RM){ s.v -= s.s*dt; if(s.v < -.05){ s.v = 1.05; s.u = Math.random(); } }
        const x = X0 + s.u*W + Math.sin(T*.7 + s.ph)*8, y = top + s.v*H, al = .25 + .25*Math.sin(T*3 + s.ph);
        c.globalAlpha = al; c.drawImage(halo, x-3, y-3, 6, 6); }
      for(const l of L){
        if(!a.RM){ l.v -= l.vs*dt*(1 + 1.2*l.boost); if(l.v < -.12) spawn(l, false); }
        l.boost = Math.max(0, (l.boost||0) - dt/3.2); const bo = Math.sin(Math.min(1, l.boost)*Math.PI/2);
        const sway = Math.sin(T*l.sw + l.ph), x = X0 + l.u*W + sway*10*(.4+l.z) + a.px*(.3 + l.z*1.6), y = top + l.v*H + a.py*(.3 + l.z*1.2);
        const h = l.h*k, fade = Math.min(1, Math.max(0, (l.v + .08)/.25)) * Math.min(1, Math.max(0, (1.18 - l.v)/.2));
        const flick = .86 + .1*Math.sin(T*l.fl + l.ph) + .04*Math.sin(T*l.fl*2.3 + l.ph*1.7);
        const al = Math.min(1, (.35 + .65*l.z + .35*bo) * fade);
        l.sx = x; l.sy = y; l.sh = h;
        // Lichthof
        const hr = h*(1.5 + .9*l.z)*flick*(1 + 1.7*bo); c.globalAlpha = Math.min(1, al*(.55 + .35*l.z)*flick*(1 + 1.8*bo)); c.drawImage(halo, x-hr, y-hr*.95, hr*2, hr*2);
        if(bo > .01){ c.globalAlpha = .85*bo; const hr2 = h*1.1; c.drawImage(halo, x-hr2, y-hr2*.9, hr2*2, hr2*2); }
        // Laterne
        const sp = h < 30*k ? spr[0] : h < 64*k ? spr[1] : spr[2], sc = h / (sp.height/1.22 - 8/1.22);
        const w = sp.width*sc, hh = sp.height*sc;
        c.save(); c.translate(x, y); c.rotate(l.tilt + sway*.05); if(bo > .01) c.scale(1 + .06*bo, 1 + .06*bo);
        c.globalCompositeOperation = 'source-over'; c.globalAlpha = al*(.78 + .22*flick);
        c.drawImage(sp, -w/2, -hh*.45, w, hh);
        c.restore(); c.globalCompositeOperation = 'lighter';
      }
      c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
    }
  };
});
