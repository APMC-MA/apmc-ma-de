// Flüssig oder gar nicht: misst die Bildrate alle 24 Bilder. Unter 30/s wird erst die Auflösung gesenkt (lower()
// gibt true zurück, solange das noch geht); reicht das nicht und es sind weniger als 24/s, hält stop() ein Standbild fest.
window.APMC_PACE = function(lower, stop){
  let prev = 0, n = 0, sum = 0;
  const tick = now => {
    const ft = now - prev, skip = !prev || document.hidden || ft > 1000; prev = now;
    if(skip){ n = sum = 0; return true; }
    sum += ft; if(++n < 24) return true;
    const fps = 1000*n/sum; n = sum = 0;
    if(fps >= 30 || lower()) return true;
    if(fps < 24){ stop(); return false; }
    return true;
  };
  tick.reset = () => { prev = n = sum = 0; };
  return tick;
};
