// AUTOMATISCH ERZEUGT von tools/luma_sync.py aus dem APMC-Luma-Kalender. Nicht von Hand bearbeiten:
// Änderungen in Luma machen. Eigene Events weiter in events-data.js (APMC_UPCOMING); die haben Vorrang.
window.APMC_LUMA = [
];
(function(){
  var up = window.APMC_UPCOMING = window.APMC_UPCOMING || [];
  var seen = {}; up.forEach(function(e){ if(e.signup) seen[e.signup] = 1; seen[e.date + "|" + (e.title && e.title.en || "").toLowerCase()] = 1; });
  window.APMC_LUMA.forEach(function(e){ if(!seen[e.signup] && !seen[e.date + "|" + e.title.en.toLowerCase()]) up.push(e); });
})();
