// Seitenkopf „Konferenz“: Lichtspuren laufen aus allen Richtungen auf eine Bühne zu,
// von dort pulsieren Ringe wie Schallwellen; darunter ein angedeuteter Bühnenboden in Perspektive.
APMC_FX(api => {
  const N = 46, streaks = [];
  const spawn = (s, first) => {
    s.a = Math.random()*Math.PI*2; s.d = first ? .35 + Math.random()*.9 : 1.05 + Math.random()*.25;
    s.v = .10 + Math.random()*.12; s.len = .06 + Math.random()*.08; s.w = .6 + Math.random()*1.1; return s;
  };
  for(let i=0;i<N;i++) streaks.push(spawn({}, true));
  let last = null, R = 1, cx = 0, cy = 0;
  return {
    layout(a){ const b=a.box; R = Math.min(b.w*.55, b.h*.62); cx = b.cx; cy = b.top + b.h*.46; },
    draw(a, T){
      const c = a.ctx, b = a.box, x0 = cx + a.px*.5, y0 = cy + a.py*.5;
      const dt = last===null ? 0 : Math.min(.05, T - last); last = T;
      // Bühnenboden: Perspektivlinien und Querlinien unter der Bühne
      c.save(); c.globalAlpha = .55;
      for(let i=-6;i<=6;i++){ c.strokeStyle='rgba(160,198,240,.10)'; c.lineWidth=1; c.beginPath(); c.moveTo(x0 + i*8, y0 + 10); c.lineTo(x0 + i*R*.32, b.top + b.h); c.stroke(); }
      for(let j=1;j<=5;j++){ const t=j/5, y=y0+10+(b.top+b.h-y0-10)*t*t, w=8*6+(R*.32*6-8*6)*t*t; c.strokeStyle=`rgba(160,198,240,${(.04+.05*t).toFixed(3)})`; c.beginPath(); c.moveTo(x0-w,y); c.lineTo(x0+w,y); c.stroke(); }
      c.restore();
      // Licht der Bühne
      const g = c.createRadialGradient(x0,y0,0,x0,y0,R*.6); g.addColorStop(0,'rgba(160,205,250,.38)'); g.addColorStop(.4,'rgba(110,170,240,.12)'); g.addColorStop(1,'rgba(110,170,240,0)');
      c.fillStyle=g; c.beginPath(); c.arc(x0,y0,R*.6,0,7); c.fill();
      // Lichtspuren auf dem Weg zur Bühne
      c.lineCap='round';
      for(const s of streaks){
        if(!a.RM){ s.d -= s.v*dt*(.6 + (1.2-s.d)); if(s.d < .05) spawn(s,false); }
        const h = s.d, t = Math.min(1.25, s.d + s.len);
        const hx = x0 + Math.cos(s.a)*h*R, hy = y0 + Math.sin(s.a)*h*R*.62, tx = x0 + Math.cos(s.a)*t*R, ty = y0 + Math.sin(s.a)*t*R*.62;
        const near = 1 - Math.min(1, h);
        const lg = c.createLinearGradient(tx,ty,hx,hy); lg.addColorStop(0,'rgba(220,236,255,0)'); lg.addColorStop(1,`rgba(235,244,255,${(.25+.6*near).toFixed(3)})`);
        c.strokeStyle=lg; c.lineWidth=s.w; c.beginPath(); c.moveTo(tx,ty); c.lineTo(hx,hy); c.stroke();
      }
      // Schallwellen-Ringe und Bühnenpunkt
      if(!a.RM) for(let k=0;k<3;k++){ const w=((T+k*1.1)%3.3)/3.3; c.strokeStyle=`rgba(255,255,255,${(.45*(1-w)).toFixed(3)})`; c.lineWidth=1.2; c.beginPath(); c.ellipse(x0,y0,8+w*R*.55,(8+w*R*.55)*.62,0,0,7); c.stroke(); }
      c.fillStyle='#fff'; c.beginPath(); c.ellipse(x0,y0,5,3.4,0,0,7); c.fill();
    }
  };
});
