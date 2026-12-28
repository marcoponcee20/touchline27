/* Modelo deportivo puro, independiente de la interfaz y del guardado. */
const SportModel = (() => {
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  function form(t) {
    const played = (t?.w || 0) + (t?.d || 0) + (t?.l || 0);
    return clamp(((t?.p || 0) + 6) / (played + 4) / 1.5, .65, 1.45);
  }
  function rival(t, minute, own, opponent) {
    const quality = form(t);
    const chasing = minute >= 60 && own > opponent;
    const protecting = minute >= 60 && own < opponent;
    return { attack: quality * (chasing ? 1.25 : protecting ? .8 : 1),
      defence: quality * (protecting ? 1.15 : 1), space: chasing ? 1.18 : protecting ? .85 : 1,
      conversion: clamp(.23 * quality, .12, .36) };
  }
  function otherMatch(home, away, random = Math.random) {
    const goals = rate => { let n = 0; for(let i=0;i<12;i++) if(random()<rate) n++; return n; };
    return [goals(.12 * form(home)), goals(.10 * form(away))];
  }
  return {form, rival, otherMatch};
})();
