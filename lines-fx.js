// Seitenkopf: feines, verdrilltes Linienbündel nach dem LinkedIn-Banner (Stand 17.12.2026).
// Ein Band aus Haarlinien steigt von links unten nach rechts oben, ist links weit gefächert,
// zieht sich in der Mitte zusammen und fächert sich rechts wieder auf. Kein Text, nur Fläche.
// Bewegung: kaum merklich, die Linien atmen langsam. „Bewegung reduzieren“: Standbild (macht fx-core).
// Wiederverwendbar für jeden Seitenkopf: <script src="lines-fx.js"> statt einer Seitenanimation.
APMC_FX(api => {
  const N = 46;                                            // Anzahl der Haarlinien
  const sm = (u, a, b) => { const t = Math.min(1, Math.max(0, (u - a) / (b - a))); return t * t * (3 - 2 * t); };
  const lines = Array.from({ length: N }, (_, i) => {
    const s = i / (N - 1) - .5;
    return { s: Math.sign(s) * Math.pow(Math.abs(s) * 2, 1.15) / 2, k: 1 - Math.abs(s) * .9, p: i * .37 };   // außen etwas weiter, innen dichter
  });
  return {
    layout() {},
    draw(a, T) {
      const c = a.ctx, W = a.W, H = Math.min(a.H, (a.box && a.box.dark) || a.H), step = Math.max(5, W / 260);   // nur den sichtbaren dunklen Bereich nutzen
      c.lineWidth = 1; c.lineJoin = 'round';
      for (const L of lines) {
        c.beginPath();
        let started = false;
        for (let x = -step; x <= W + step; x += step) {
          const u = x / W;
          const mid = .84 - .36 * sm(u, .05, .70) - .30 * sm(u, .62, 1.05);          // Mittellinie des Bandes
          const wid = .26 * Math.cos(Math.PI * sm(u, .04, 1.0));                      // Breite; wechselt in der Mitte das Vorzeichen (Verdrillung)
          const breathe = .010 * Math.sin(T * .55 + u * 3.2 + L.p) * (1 - sm(u, .35, .7) * .6);
          const y = (mid + L.s * wid * 1.7 + breathe) * H;
          if (!started) { c.moveTo(x, y); started = true; } else c.lineTo(x, y);
        }
        // Linien werden nach rechts kräftiger, außen am Band zarter
        const alpha = Math.min(.9, (.14 + .44 * L.k) * .95);
        const g = c.createLinearGradient(0, 0, W, 0);
        g.addColorStop(0, `rgba(165,198,240,${(alpha * .22).toFixed(3)})`);
        g.addColorStop(.45, `rgba(165,198,240,${(alpha * .70).toFixed(3)})`);
        g.addColorStop(1, `rgba(190,215,248,${alpha.toFixed(3)})`);
        c.strokeStyle = g; c.stroke();
      }
    }
  };
});
