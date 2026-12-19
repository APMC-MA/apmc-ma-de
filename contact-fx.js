// Seitenkopf „Kontakt“: vier Schmetterlingskoi als feine Federzeichnung, einfarbig Weiß auf Navy.
// Form nach Davids Aquarell-Vorlage (schlanker Körper, große Brustflossen, langer Schwanzschleier),
// gezeichnet nur aus Haarlinien: doppelter Skizzen-Umriss, Schraffur statt Farbflecken, Punktierung,
// Schuppenbögen, Seitenlinie, Kiemenbogen, Barteln und viele feine Flossenstrahlen.
// Bewegung: der Körper folgt seiner Bahn und schlängelt sich in einer Welle vom Kopf zum Schwanz,
// Flossen und Schleier wehen nach. Die Koi ziehen locker im Kreis ohne feste Bahn;
// Antippen aufs Wasser wirft Futter hinein, sie schwimmen hin und fressen es. „Bewegung reduzieren“: Standbild.
APMC_FX(api => {
  const SEG = 22, NT = 18, fish = [], food = [], ripples = [];
  const rnd = (a,b) => a + Math.random()*(b-a);
  const ink = a => 'rgba(232,240,252,' + a + ')';
  // Muster je Koi, nur als Zeichnung: Schraffur (einfach oder gekreuzt), Punktierung, Netzschuppen
  const KINDS = [
    { patches:[{at:.07,r:.075,off:0},{at:.27,r:.08,off:-.25},{at:.47,r:.065,off:.3},{at:.64,r:.05,off:-.2}], cross:false, speckN:0,  scale:.16 },
    { patches:[{at:.06,r:.06,off:0}], cross:true, speckN:34, dash:true, scale:.14 },
    { patches:[], cross:false, speckN:70, scale:.22 },
    { patches:[{at:.08,r:.085,off:0}], cross:false, speckN:24, scale:.3, net:true }
  ];
  let lastT = null, k = 1;

  function make(i){
    const kd = KINDS[i];
    const specks = Array.from({length: kd.speckN}, () => ({ u: rnd(.1, .8), t: rnd(-.75, .75), r: rnd(.0035, .007) }));
    const blobs = kd.patches.map(() => Array.from({length:3}, (_, n) => ({ du: n ? rnd(-.045,.045) : 0, dt: n ? rnd(-.4,.4) : 0, rs: n ? rnd(.5,.8) : 1, sq: rnd(.75,1.2) })));
    // feste Abweichungen für den zweiten Skizzenstrich: zittert nicht, wirkt aber von Hand gezogen
    const jit = Array.from({length: SEG}, () => rnd(-1, 1));
    return { kd, specks, blobs, jit, lobe: [rnd(.86, 1), rnd(.86, 1)], hatch: rnd(.6, 1), len: rnd(124, 142), x:0, y:0, a:rnd(0,6.28), v:rnd(20,28), vt:24, wander:rnd(-1,1), rr:rnd(.7,1.15), trail:[], ph:rnd(0,6.28) };
  }

  api.head.addEventListener('pointerdown', e => {
    if(api.RM || e.target.closest('a,button,input,textarea,h1,p')) return;
    const r = api.head.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    ripples.push({ x, y, t:0 });
    for(let i=0;i<5;i++) food.push({ x: x + rnd(-14,14)*k, y: y + rnd(-10,10)*k, age:0 });
    if(food.length > 30) food.splice(0, food.length - 30);
  });

  const smooth = (c, P, move) => { move ? c.moveTo(P[0][0], P[0][1]) : c.lineTo(P[0][0], P[0][1]);
    for(let n=1;n<P.length;n++){ const p = P[n-1], q = P[n]; c.quadraticCurveTo(p[0], p[1], (p[0]+q[0])/2, (p[1]+q[1])/2); }
    const z = P[P.length-1]; c.lineTo(z[0], z[1]); };

  function drawFish(c, f, T){
    const tr = f.trail; if(tr.length < 2) return;
    const kd = f.kd, L = f.len*k, TOT = SEG + NT, step = L/SEG, raw = [tr[0]];
    let acc = 0, j = 1;
    for(let i=1;i<TOT && j<tr.length;){ const [ax,ay] = tr[j-1], [bx,by] = tr[j], d = Math.hypot(bx-ax, by-ay);
      if(acc + d >= step){ const u = (step-acc)/d, p = [ax+(bx-ax)*u, ay+(by-ay)*u]; raw.push(p); tr[j-1] = p; acc = 0; i++; } else { acc += d; j++; } }
    while(raw.length < TOT) raw.push(raw[raw.length-1]);
    // Schlängeln: Welle läuft vom Kopf zum Schwanz, Ausschlag wächst nach hinten, stärker bei hohem Tempo
    const amp = L*(.022 + .02*Math.min(1, f.v/40)), freq = 2.4 + f.v/14;
    const nOf = (P, i) => { const a = P[Math.max(0,i-1)], b = P[Math.min(TOT-1,i+1)], dx = b[0]-a[0], dy = b[1]-a[1], d = Math.hypot(dx,dy) || 1; return [-dy/d, dx/d, dx/d, dy/d]; };
    const pts = raw.map((p, i) => { const u = i/(SEG-1), [nx,ny] = nOf(raw, i), s = Math.sin(T*freq + f.ph - i*.38)*amp*Math.pow(Math.min(1.6, u), 1.5);
      return [p[0] + nx*s, p[1] + ny*s]; });
    const nrm = i => nOf(pts, i);
    // Körperform nach der Vorlage: stumpfer, runder Kopf, breite Schulter, lange kräftige Flanke, schmaler Schwanzstiel
    const PROF = [.6,.78,.9,.97,1,.99,.95,.88,.78,.66,.52,.38,.26,.19,.16];
    const width = i => { const q = i/(SEG-1)*(PROF.length-1), a = Math.floor(q), b = Math.min(PROF.length-1, a+1), t = q - a, s = t*t*(3-2*t);
      return L*.108*(PROF[a] + (PROF[b]-PROF[a])*s); };
    const side = (s, J) => { const P = []; for(let i=0;i<SEG;i++){ const [nx,ny] = nrm(i), w = width(i) + (J ? f.jit[i]*L*.0045 + L*.003 : 0); P.push([pts[i][0]+nx*w*s, pts[i][1]+ny*w*s]); } return P; };
    const left = side(1), right = side(-1);
    const hd = Math.atan2(pts[0][1]-pts[2][1], pts[0][0]-pts[2][0]);
    const hair = Math.max(.45, L*.0034), fine = Math.max(.35, L*.0024);
    c.lineCap = 'round'; c.lineJoin = 'round';

    // Schwanz wie in der Vorlage: zwei lange, schmale Lappen, die spitz auslaufen und versetzt nachwehen,
    // jeweils nur Kontur und feine Strahlen, die zur Spitze zusammenlaufen
    for(const sd of [-1,1]){ const n1 = Math.round((NT-1)*f.lobe[sd < 0 ? 0 : 1]), oL = [], iL = [], mid = [], hw = [];
      for(let n=0;n<=n1;n++){ const i = SEG-1+n, [nx,ny] = nrm(i), u = n/n1;
        const wave = Math.sin(T*freq*.8 - n*.5 + f.ph + sd*.7)*L*.04*Math.pow(u, 1.2);
        const off = sd*L*(.01 + .085*Math.pow(u, .85)) + wave, h = L*(.008 + .058*Math.pow(Math.sin(Math.PI*Math.min(1, u*1.05)), .8)*(1 - .45*u));
        mid.push([pts[i][0] + nx*off, pts[i][1] + ny*off, nx, ny]); hw.push(h);
        oL.push([pts[i][0] + nx*(off + sd*h), pts[i][1] + ny*(off + sd*h)]); iL.push([pts[i][0] + nx*(off - sd*h), pts[i][1] + ny*(off - sd*h)]); }
      const tip = mid[n1]; oL[n1] = iL[n1] = [tip[0], tip[1]];
      c.beginPath(); smooth(c, oL, true); smooth(c, iL.slice().reverse(), false); c.closePath();
      c.fillStyle = ink(.035); c.fill(); c.strokeStyle = ink(.5); c.lineWidth = fine; c.stroke();
      c.strokeStyle = ink(.2); c.lineWidth = fine*.8;
      for(let s=-.75;s<=.76;s+=.25){ c.beginPath(); const P = mid.map((m, n) => [m[0] + m[2]*hw[n]*s, m[1] + m[3]*hw[n]*s]); P[n1] = [tip[0], tip[1]]; smooth(c, P, true); c.stroke(); } }

    // Flossen als Schwingen: Vorderkante gewölbt, spitz zulaufend, Hinterkante gefiedert, darin ein Strahlenfächer
    const wingFin = (i, sd, len, ph, rays, a) => { const p = pts[i], [nx,ny,tx,ty] = nrm(i), w = width(i), bx = p[0] + nx*w*sd*.8, by = p[1] + ny*w*sd*.8;
      const flap = .3*Math.sin(T*1.6 + f.ph + ph + sd*.9), ox = nx*sd, oy = ny*sd;
      const dx = ox*(.85 + flap) + tx*1.05, dy = oy*(.85 + flap) + ty*1.05, dl = Math.hypot(dx, dy), ux = dx/dl, uy = dy/dl;
      const tipx = bx + ux*len, tipy = by + uy*len, rx = bx + tx*len*.32, ry = by + ty*len*.32;
      const edge = []; for(let z=1;z<=7;z++){ const q = z/8, bow = Math.sin(q*Math.PI)*len*.16, dent = (z%2 ? .045 : 0)*len*Math.sin(q*Math.PI);
        edge.push([tipx + (rx - tipx)*q - ox*(bow + dent) + ux*bow*.2, tipy + (ry - tipy)*q - oy*(bow + dent) + uy*bow*.2]); }
      c.beginPath(); c.moveTo(bx, by);
      c.bezierCurveTo(bx + ox*len*.5 - tx*len*.06, by + oy*len*.5 - ty*len*.06, tipx + ox*len*.2 - ux*len*.15, tipy + oy*len*.2 - uy*len*.15, tipx, tipy);
      for(const e of edge) c.lineTo(e[0], e[1]); c.lineTo(rx, ry); c.closePath();
      c.fillStyle = ink(.04); c.fill(); c.strokeStyle = ink(a); c.lineWidth = fine; c.stroke();
      c.strokeStyle = ink(a*.45); c.lineWidth = fine*.8;
      const ends = [[tipx, tipy], ...edge];
      for(let r=0;r<rays;r++){ const q = r/(rays-1)*(ends.length-1), e0 = ends[Math.floor(q)], e1 = ends[Math.min(ends.length-1, Math.floor(q)+1)], fr = q - Math.floor(q);
        const ex = e0[0] + (e1[0]-e0[0])*fr, ey = e0[1] + (e1[1]-e0[1])*fr;
        c.beginPath(); c.moveTo(bx, by); c.quadraticCurveTo(bx + ox*len*.3 + tx*len*.1, by + oy*len*.3 + ty*len*.1, ex, ey); c.stroke(); } };
    // Bauchflossen (klein, weiter hinten) und große Brustflossen direkt hinter dem Kopf
    for(const sd of [-1,1]) wingFin(Math.round(SEG*.5), sd, L*.17, 1.3, 7, .45);
    for(const sd of [-1,1]) wingFin(Math.round(SEG*.2), sd, L*.36, 0, 12, .58);

    // Körper: kaum sichtbare Fläche, damit sich überlagernde Koi lesbar bleiben
    body(c, left, right); c.fillStyle = 'rgba(14,34,74,.55)'; c.fill(); c.fillStyle = ink(.03); c.fill();
    c.save(); body(c, left, right); c.clip();
    // Muster als Schraffur: versetzte Teilflächen ergeben unregelmäßige Formen, darin parallele Haarlinien
    if(kd.patches.length){
      c.save(); c.beginPath();
      kd.patches.forEach((sp, pi) => { for(const bl of f.blobs[pi]){
        const fi = Math.max(0, Math.min(SEG-2, (sp.at + bl.du)*(SEG-1))), i = Math.floor(fi), fr = fi - i, p = pts[i], q = pts[i+1], [nx,ny,tx,ty] = nrm(i), w = width(i);
        const cx2 = p[0] + (q[0]-p[0])*fr + nx*w*(sp.off + bl.dt), cy2 = p[1] + (q[1]-p[1])*fr + ny*w*(sp.off + bl.dt), R = L*sp.r*bl.rs, an = Math.atan2(ty, tx);
        c.moveTo(cx2 + Math.cos(an)*R*1.25*bl.sq, cy2 + Math.sin(an)*R*1.25*bl.sq);
        c.ellipse(cx2, cy2, R*1.25*bl.sq, R*.85/bl.sq, an, 0, 6.2832); } });
      c.clip();
      const gap = L*.017, ext = L*.7, mid = pts[Math.round(SEG*.35)];
      c.strokeStyle = ink(.42*f.hatch); c.lineWidth = fine;
      for(const da of kd.cross ? [.75, -.75] : [.75]){ const an = hd + da, cs = Math.cos(an), sn = Math.sin(an), px = -sn, py = cs;
        c.beginPath();
        for(let o=-ext;o<=ext;o+=gap){ const x0 = mid[0] + px*o, y0 = mid[1] + py*o; c.moveTo(x0 - cs*ext, y0 - sn*ext); c.lineTo(x0 + cs*ext, y0 + sn*ext); }
        c.stroke(); }
      c.restore(); }
    // Punktierung wie mit der Federspitze
    if(f.specks.length){ c.fillStyle = ink(.5);
      for(const s of f.specks){ const fi = s.u*(SEG-1), i = Math.floor(fi), p = pts[i], q = pts[i+1], fr = fi - i, [nx,ny] = nrm(i), w = width(i);
        const x = p[0] + (q[0]-p[0])*fr + nx*w*s.t, y = p[1] + (q[1]-p[1])*fr + ny*w*s.t;
        if(kd.dash){ const tx = q[0]-p[0], ty = q[1]-p[1], tl = Math.hypot(tx, ty) || 1, dl = L*s.r*3.2;
          c.beginPath(); c.moveTo(x - tx/tl*dl, y - ty/tl*dl); c.lineTo(x + tx/tl*dl, y + ty/tl*dl); c.strokeStyle = ink(.55); c.lineWidth = Math.max(.6, L*s.r*.9); c.stroke(); }
        else { c.beginPath(); c.arc(x, y, Math.max(.45, L*s.r), 0, 7); c.fill(); } } }
    // Schuppen: zarte Bögen, beim Netz-Koi deutlicher
    c.strokeStyle = ink(kd.scale); c.lineWidth = fine*.85;
    c.beginPath();
    for(let i=3;i<SEG-3;i++){ const [nx,ny,tx,ty] = nrm(i), w = width(i), n = Math.max(1, Math.round(w/(L*.03))), off = (i%2) ? .5 : 0, rr = L*(kd.net ? .017 : .014), a = Math.atan2(ty, tx);
      for(let m=-n;m<=n;m++){ const t = (m + off)/(n + .6); if(Math.abs(t) > .86) continue;
        const x = pts[i][0] + nx*w*t, y = pts[i][1] + ny*w*t;
        c.moveTo(x + Math.cos(a + Math.PI*.62)*rr, y + Math.sin(a + Math.PI*.62)*rr); c.arc(x, y, rr, a + Math.PI*.62, a + Math.PI*1.38); } }
    c.stroke();
    // Seitenlinie: feine Punktreihe auf beiden Flanken
    c.fillStyle = ink(.35);
    for(const sd of [-1,1]) for(let i=4;i<SEG-3;i++){ const [nx,ny] = nrm(i), w = width(i)*.5*sd; c.beginPath(); c.arc(pts[i][0] + nx*w, pts[i][1] + ny*w, Math.max(.35, L*.0026), 0, 7); c.fill(); }
    c.restore();

    // Umriss: ein klarer Haarstrich und ein zweiter, leicht versetzter Skizzenstrich
    body(c, left, right); c.strokeStyle = ink(.85); c.lineWidth = hair; c.stroke();
    body(c, side(1, true), side(-1, true)); c.strokeStyle = ink(.22); c.lineWidth = fine; c.stroke();
    // Kiemenbogen
    { const i = 3, [nx,ny,tx,ty] = nrm(i), w = width(i)*.82, p = pts[i];
      c.beginPath(); c.moveTo(p[0] + nx*w, p[1] + ny*w); c.quadraticCurveTo(p[0] + tx*L*.035, p[1] + ty*L*.035, p[0] - nx*w, p[1] - ny*w);
      c.strokeStyle = ink(.5); c.lineWidth = fine; c.stroke(); }
    // Rückenflosse: gewellte Linie mit feinen Strahlen
    c.strokeStyle = ink(.55); c.lineWidth = fine; c.beginPath();
    const dors = []; for(let i=6;i<16;i++){ const [nx,ny] = nrm(i), wv = Math.sin(T*3.2 + i*.9 + f.ph)*L*.012; dors.push([pts[i][0] + nx*wv, pts[i][1] + ny*wv, nx, ny]); }
    dors.forEach((d, n) => n ? c.lineTo(d[0], d[1]) : c.moveTo(d[0], d[1])); c.stroke();
    c.strokeStyle = ink(.25); c.beginPath();
    for(let n=1;n<dors.length-1;n++){ const d = dors[n], ln = L*.012*Math.sin(n/(dors.length-1)*Math.PI); c.moveTo(d[0] - d[2]*ln, d[1] - d[3]*ln); c.lineTo(d[0] + d[2]*ln, d[1] + d[3]*ln); }
    c.stroke();
    // Barteln: zwei feine Fäden an der Nase, die leicht mitschwingen
    { const h = pts[0], w0 = width(0), [nx,ny,tx,ty] = nrm(0), nose = [h[0] + tx*w0*.55, h[1] + ty*w0*.55];
      c.strokeStyle = ink(.45); c.lineWidth = fine*.8;
      for(const sd of [-1,1]){ const sw = Math.sin(T*2.2 + f.ph + sd)*.25, bl = L*.05;
        c.beginPath(); c.moveTo(nose[0] + nx*sd*w0*.25, nose[1] + ny*sd*w0*.25);
        c.quadraticCurveTo(nose[0] + nx*sd*bl*.6 + tx*bl*.3, nose[1] + ny*sd*bl*.6 + ty*bl*.3,
          nose[0] + nx*sd*bl*(.9 + sw) - tx*bl*.25, nose[1] + ny*sd*bl*(.9 + sw) - ty*bl*.25); c.stroke(); } }
    // Augen: kleiner Ring mit Pupille
    for(const sd of [-1,1]){ const x = pts[1][0] + Math.cos(hd + sd*1.15)*width(1)*.62, y = pts[1][1] + Math.sin(hd + sd*1.15)*width(1)*.62, r = Math.max(1, L*.009);
      c.beginPath(); c.arc(x, y, r*1.5, 0, 7); c.strokeStyle = ink(.55); c.lineWidth = fine*.8; c.stroke();
      c.beginPath(); c.arc(x, y, r*.6, 0, 7); c.fillStyle = ink(.9); c.fill(); }
  }
  function body(c, left, right){
    c.beginPath(); c.moveTo(left[0][0], left[0][1]);
    for(let i=1;i<left.length;i++){ const p = left[i-1], q = left[i]; c.quadraticCurveTo(p[0], p[1], (p[0]+q[0])/2, (p[1]+q[1])/2); }
    c.lineTo(right[right.length-1][0], right[right.length-1][1]);
    for(let i=right.length-2;i>=0;i--){ const p = right[i+1], q = right[i]; c.quadraticCurveTo(p[0], p[1], (p[0]+q[0])/2, (p[1]+q[1])/2); }
    const h0 = left[0], h1 = right[0], mx = (h0[0]+h1[0])/2, my = (h0[1]+h1[1])/2, fx = mx - (left[1][0]+right[1][0])/2, fy = my - (left[1][1]+right[1][1])/2, fl = Math.hypot(fx,fy) || 1, w0 = Math.hypot(h0[0]-h1[0], h0[1]-h1[1]);
    const hx = mx + fx/fl*w0*.62, hy = my + fy/fl*w0*.62;
    c.bezierCurveTo(h1[0] + fx/fl*w0*.45, h1[1] + fy/fl*w0*.45, hx + (h1[0]-mx)*.55, hy + (h1[1]-my)*.55, hx, hy);
    c.bezierCurveTo(hx + (h0[0]-mx)*.55, hy + (h0[1]-my)*.55, h0[0] + fx/fl*w0*.45, h0[1] + fy/fl*w0*.45, h0[0], h0[1]); c.closePath();
  }

  return {
    layout(a){
      k = a.box.scale; const b = a.box;
      if(!fish.length) for(let i=0;i<4;i++){ const f = make(i), an = i*1.57 + rnd(0,.4), R = Math.min(b.w, b.h)*.34*f.rr;
        f.x = b.cx + Math.cos(an)*R; f.y = b.cy + Math.sin(an)*R*.75; f.a = an + Math.PI/2; f.trail = [[f.x,f.y]];
        for(let s=1;s<520;s++) f.trail.push([f.x - Math.cos(f.a)*s*.8, f.y - Math.sin(f.a)*s*.8]); fish.push(f); }
    },
    draw(a, T){
      const dt = lastT===null ? 0 : Math.min(.05, Math.max(0, T-lastT)); lastT = T;
      const c = a.ctx, b = a.box, cx = b.cx + a.px*.3, cy = b.cy + a.py*.3, R0 = Math.min(b.w, b.h)*.34;
      for(let i=ripples.length-1;i>=0;i--){ const r = ripples[i]; r.t += dt/1.8; if(r.t >= 1){ ripples.splice(i,1); continue; }
        for(let j=0;j<3;j++){ const q = Math.max(0, r.t - j*.14); if(!q) continue; const rr = (6 + q*46)*k;
          c.strokeStyle = ink(((1-q)*(1-q)*.32).toFixed(3)); c.lineWidth = .6; c.beginPath(); c.ellipse(r.x, r.y, rr, rr*.6, 0, 0, 7); c.stroke(); } }
      for(let i=food.length-1;i>=0;i--){ const p = food[i]; p.age += dt; if(p.age > 14){ food.splice(i,1); continue; }
        const al = Math.min(1, (14-p.age)/2), y = p.y + Math.sin(T*2 + i)*.6;
        c.beginPath(); c.arc(p.x, y, 2.2*k, 0, 7); c.strokeStyle = ink((.6*al).toFixed(3)); c.lineWidth = .6; c.stroke();
        c.beginPath(); c.arc(p.x, y, .8*k, 0, 7); c.fillStyle = ink((.8*al).toFixed(3)); c.fill(); }
      for(const f of fish){
        if(!a.RM){
          let target = null, best = 1e9;
          for(const p of food){ const d = Math.hypot(p.x - f.x, p.y - f.y); if(d < best){ best = d; target = p; } }
          let want;
          if(target){ want = Math.atan2(target.y - f.y, target.x - f.x); f.vt = 44;
            if(best < 12*k){ food.splice(food.indexOf(target), 1); ripples.push({ x:target.x, y:target.y, t:.35 }); } }
          else {
            const dx = f.x - cx, dy = (f.y - cy)/.75, r = Math.hypot(dx, dy) || 1, ang = Math.atan2(dy, dx);
            const tangent = ang + Math.PI/2, pull = Math.max(-1, Math.min(1, (r - R0*f.rr)/(R0*.6)));
            f.wander += (Math.random() - .5)*dt*2.2; f.wander *= Math.exp(-dt*.25); f.wander = Math.max(-1.3, Math.min(1.3, f.wander));
            want = tangent + pull*1.1 + f.wander;
            if(Math.random() < dt*.22) f.vt = rnd(15, 32);
          }
          // Abstand halten: andere Koi in der Nähe schieben die Wunschrichtung sanft weg
          let sx = 0, sy = 0; const near = f.len*k*.9;
          for(const g of fish){ if(g === f) continue;
            for(const q of [g.trail[0], g.trail[Math.min(g.trail.length-1, 60)]]){ const dx = f.x - q[0], dy = f.y - q[1], d = Math.hypot(dx, dy);
              if(d < near && d > .1){ const w = (1 - d/near)*(1 - d/near); sx += dx/d*w; sy += dy/d*w; } } }
          if(sx || sy){ const wx = Math.cos(want) + sx*(target ? 1.2 : 3), wy = Math.sin(want) + sy*(target ? 1.2 : 3); want = Math.atan2(wy, wx); }
          // sanfte Lenkung: Drehrate begrenzt und geglättet, damit Kurven weich wirken
          let da = want - f.a; da = Math.atan2(Math.sin(da), Math.cos(da));
          f.turn = (f.turn||0) + (Math.max(-1, Math.min(1, da))*(target ? 2 : .9) - (f.turn||0))*Math.min(1, dt*3);
          f.a += f.turn*dt;
          f.v += (f.vt - f.v)*Math.min(1, dt*.8);
          f.x += Math.cos(f.a)*f.v*k*dt; f.y += Math.sin(f.a)*f.v*k*dt;
          f.trail.unshift([f.x, f.y]); if(f.trail.length > 900) f.trail.length = 900;
        }
        drawFish(c, f, a.RM ? 0 : T);
      }
    }
  };
});
