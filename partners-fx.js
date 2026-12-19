// Seitenkopf „Partner“: Partnerlogos kreisen auf zwei geneigten Umlaufbahnen um APMC, wie ein kleines Sonnensystem.
// Hinten liegende Logos sind kleiner und gedämpft und ziehen hinter der APMC-Plakette vorbei, vorne werden sie groß und klar.
// Ab und zu läuft ein Lichtimpuls von einem Partner zu APMC. Mit der Maus über einem Logo bremst die Bewegung und der Name erscheint.
APMC_FX(api => {
  const PICK = ['lbbw','sap','basf','deloitte','pwc','wuerth','samsung','henkel','commerzbank','huawei','nio','bank-of-china'];
  const P = (window.APMC_PARTNERS||[]).filter(p=>PICK.includes(p.logo)).sort((a,b)=>PICK.indexOf(a.logo)-PICK.indexOf(b.logo));
  // Dunkle und farbige Flächen werden weiß, helle Flächen durchsichtig (so bleibt z. B. Samsungs Schriftzug lesbar)
  const toWhite = img => { const c=document.createElement('canvas'); c.width=img.naturalWidth; c.height=img.naturalHeight;
    const x=c.getContext('2d'); x.drawImage(img,0,0); const d=x.getImageData(0,0,c.width,c.height), p=d.data;
    for(let i=0;i<p.length;i+=4){ const L=(.2126*p[i]+.7152*p[i+1]+.0722*p[i+2])/255; p[i+3]=p[i+3]*Math.max(0,Math.min(1,(1-L)*1.7)); p[i]=p[i+1]=p[i+2]=255; }
    x.putImageData(d,0,0); return c; };
  let hub = null, nodes = [], spin = 1, lastT = null, pulses = [], nextPulse = 1.2, born = 0;
  let cx = 0, cy = 0, rx = [1,1], ry = [1,1], k = 1;

  const ready = Promise.all([APMC_FX.load('img/logo-badge.png'), ...P.map(p=>APMC_FX.load(`img/partners/${p.logo}.png?v=5`))]).then(([h,...imgs])=>{
    hub = h;
    const ok = imgs.map((im,i)=> im ? { img:toWhite(im), ar:im.naturalWidth/im.naturalHeight, name:P[i].n } : null).filter(Boolean);
    const inner = Math.min(5, Math.ceil(ok.length*.42));
    nodes = ok.map((n,i)=>{ const ring = i < inner ? 0 : 1, idx = ring ? i-inner : i, cnt = ring ? ok.length-inner : inner;
      return { ...n, ring, a0: idx/cnt*Math.PI*2 + (ring ? .35 : 0), hl:0, x:0, y:0, z:0, s:1 }; });
  });

  return {
    ready,
    layout(a){
      const b = a.box; k = b.scale;
      cx = b.cx; cy = b.cy + b.h*.02;
      rx = [b.w*.26, b.w*.41]; ry = [rx[0]*.38, rx[1]*.38];
    },
    draw(a, T){
      const dt = lastT===null ? 0 : Math.min(.05, Math.max(0, T-lastT)); lastT = T;
      const c = a.ctx, ox = cx + a.px*.4, oy = cy + a.py*.4;
      born = a.RM ? 1 : Math.min(1, born + dt/1.6); const be = 1 - Math.pow(1-born, 3);

      // Mausnähe: über einem Logo bremst die ganze Bewegung weich ab
      let any = 0; for(const n of nodes){ const near = Math.hypot(a.mx-n.x, a.my-n.y) < Math.max(n.w||40, 44)*.75*n.s; n.hl += ((near?1:0) - n.hl)*(1-Math.exp(-dt*10)); any = Math.max(any, n.hl); }
      spin += ((any > .5 ? .12 : 1) - spin)*(1-Math.exp(-dt*3));
      const t = a.RM ? 0 : T;

      // Position auf der Bahn: z > 0 = vorne (unten im Bild), z < 0 = hinten
      for(const n of nodes){
        if(n.ang === undefined) n.ang = n.a0;
        if(!a.RM) n.ang += dt*spin*(n.ring ? .085 : -.13);
        const R = n.ring, rr = (.35 + .65*be);
        n.z = Math.sin(n.ang); n.x = ox + Math.cos(n.ang)*rx[R]*rr; n.y = oy + n.z*ry[R]*rr - (R ? 4 : 0)*k;
        n.s = (.74 + .3*(n.z+1)/2) * (1 + .1*n.hl);
        n.h = (R ? 26 : 30)*k; n.w = Math.min(n.h*n.ar, 100*k); n.h = n.w/n.ar;
      }

      // Bahnen: hinterer Teil zarter als der vordere
      c.lineWidth = 1;
      for(let R=0;R<2;R++){ const rr = (.35+.65*be);
        c.strokeStyle = 'rgba(205,228,252,.07)'; c.beginPath(); c.ellipse(ox, oy - (R?4:0)*k, rx[R]*rr, ry[R]*rr, 0, Math.PI, Math.PI*2); c.stroke();
        c.strokeStyle = 'rgba(205,228,252,.16)'; c.beginPath(); c.ellipse(ox, oy - (R?4:0)*k, rx[R]*rr, ry[R]*rr, 0, 0, Math.PI); c.stroke(); }

      // Lichtimpulse: von einem Partner auf geschwungener Bahn zu APMC
      if(!a.RM && born >= 1){ nextPulse -= dt; if(nextPulse <= 0 && nodes.length){ const n = nodes[(Math.random()*nodes.length)|0]; pulses.push({ n, p:0, back: Math.random()<.35 }); nextPulse = .7 + Math.random()*.9; } }
      const tile = n => {
        const al = Math.min(1, be*1.3) * (.42 + .58*(n.z+1)/2), padX = 14*k, padY = 10*k, bw = n.w+padX*2, bh = n.h+padY*2;
        c.save(); c.translate(n.x, n.y); c.scale(n.s, n.s); c.globalAlpha = al;
        c.fillStyle = `rgba(255,255,255,${(.07+.07*n.hl).toFixed(3)})`; c.strokeStyle = `rgba(215,232,252,${(.2+.35*n.hl).toFixed(3)})`;
        const r = bh/2; c.beginPath(); c.roundRect ? c.roundRect(-bw/2,-bh/2,bw,bh,r) : c.rect(-bw/2,-bh/2,bw,bh); c.fill(); c.stroke();
        c.globalAlpha = al*(.74+.26*n.hl); c.drawImage(n.img, -n.w/2, -n.h/2, n.w, n.h);
        if(n.hl > .05){ c.globalAlpha = n.hl; c.fillStyle = '#fff'; c.font = `600 ${Math.round(10.5*k+1)}px "Hanken Grotesk", sans-serif`; c.textAlign = 'center'; c.textBaseline = 'top'; c.fillText(n.name, 0, bh/2+7); }
        c.restore();
      };
      // hintere Logos zuerst, dann APMC, dann die vorderen
      const sorted = nodes.slice().sort((p,q)=>p.z-q.z);
      sorted.filter(n=>n.z<0).forEach(tile);

      for(let i=pulses.length-1;i>=0;i--){ const u = pulses[i]; u.p += dt/1.25; if(u.p >= 1){ pulses.splice(i,1); continue; }
        const q = 1 - Math.pow(1-u.p, 2), f = u.back ? 1-q : q, sx = u.n.x, sy = u.n.y, mx2 = (sx+ox)/2, my2 = Math.min(sy,oy) - 40*k;
        const x = (1-f)*(1-f)*sx + 2*(1-f)*f*mx2 + f*f*ox, y = (1-f)*(1-f)*sy + 2*(1-f)*f*my2 + f*f*oy, al = Math.sin(u.p*Math.PI);
        const g = c.createRadialGradient(x,y,0,x,y,9*k); g.addColorStop(0,`rgba(255,255,255,${(.9*al).toFixed(3)})`); g.addColorStop(1,'rgba(200,225,255,0)');
        c.fillStyle = g; c.beginPath(); c.arc(x,y,9*k,0,7); c.fill(); }

      // APMC in der Mitte: Plakette mit ruhigem Schein und Puls
      const R = 44*k*(.6+.4*be);
      let g = c.createRadialGradient(ox,oy,R*.5,ox,oy,R*2.8); g.addColorStop(0,'rgba(110,170,240,.3)'); g.addColorStop(1,'rgba(110,170,240,0)');
      c.fillStyle = g; c.beginPath(); c.arc(ox,oy,R*2.8,0,7); c.fill();
      if(!a.RM){ const pl = (T%3.2)/3.2; c.strokeStyle = `rgba(255,255,255,${(.45*(1-pl)*(1-pl)).toFixed(3)})`; c.lineWidth = 1.2; c.beginPath(); c.arc(ox,oy,R*(1.04+pl*.8),0,7); c.stroke(); }
      if(hub){ c.globalAlpha = be; c.drawImage(hub, ox-R, oy-R, R*2, R*2); c.globalAlpha = 1; }

      sorted.filter(n=>n.z>=0).forEach(tile);
      c.globalAlpha = 1;
    }
  };
});
