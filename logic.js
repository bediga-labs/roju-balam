// Pure functions: no screen code here, so they can be tested with Node.
(function (root) {
  const pad = n => String(n).padStart(2, '0');
  const key = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  const shift = (k, n) => { const [y, m, d] = k.split('-').map(Number); return key(new Date(y, m - 1, d + n)); };
  const byId = foods => Object.assign(Object.create(null), Object.fromEntries(foods.map(f => [f.id, f])));

  function totals(day, map) {
    const t = { lo: 0, hi: 0, p: 0, fb: 0, unknown: 0 };
    for (const f of (day && day.foods) || []) {
      const x = map[f.id];
      if (!x) { t.unknown++; continue; }
      t.lo += x.lo * f.q; t.hi += x.hi * f.q; t.p += x.p * f.q; t.fb += x.fb * f.q;
    }
    for (const k of ['lo', 'hi', 'p', 'fb']) t[k] = Math.round(t[k]);
    return t;
  }
  const logged = d => !!(d && d.foods && d.foods.length && d.gut);

  function streak(days, today) {
    let k = logged(days[today]) ? today : shift(today, -1), n = 0;
    while (logged(days[k])) { n++; k = shift(k, -1); }
    return n;
  }

  // Compares average stomach score on days WITH a thing and days WITHOUT it.
  // Needs 7 full days, 3 on each side, and a gap of 0.8 or more. A pattern, never a cause.
  function patterns(days, map) {
    const full = Object.values(days).filter(logged);
    if (full.length < 7) return { ready: false, have: full.length, list: [] };
    const avg = a => a.reduce((s, d) => s + d.gut, 0) / a.length;
    const list = [];
    const test = (name, has, pool) => {
      const a = pool.filter(has), b = pool.filter(d => !has(d));
      if (a.length < 3 || b.length < 3) return;
      const w = avg(a), o = avg(b);
      if (Math.abs(w - o) >= 0.8) list.push({ name, withAvg: +w.toFixed(1), withoutAvg: +o.toFixed(1), nWith: a.length, nWithout: b.length });
    };
    const tags = new Set();
    full.forEach(d => d.foods.forEach(f => map[f.id] && map[f.id].t.forEach(t => tags.add(t))));
    tags.forEach(t => test(t, d => d.foods.some(f => map[f.id] && map[f.id].t.includes(t)), full));
    test('shortsleep', d => d.sleep < 6, full.filter(d => d.sleep != null));
    list.sort((x, y) => Math.abs(y.withAvg - y.withoutAvg) - Math.abs(x.withAvg - x.withoutAvg));
    return { ready: true, have: full.length, list: list.slice(0, 4) };
  }

  // Simple facts about the last 7 days. Useful even when there is no pattern.
  function week(days, map, today) {
    const ds = [0, 1, 2, 3, 4, 5, 6].map(i => days[shift(today, -i)]).filter(Boolean), n = {};
    const avg = k => { const a = ds.map(d => d[k]).filter(v => v != null); return a.length ? +(a.reduce((s, v) => s + v, 0) / a.length).toFixed(1) : null; };
    ds.forEach(d => new Set((d.foods || []).map(f => f.id).filter(id => map[id])).forEach(id => { n[id] = (n[id] || 0) + 1; }));
    return { full: ds.filter(logged).length, gut: avg('gut'), sleep: avg('sleep'), top: Object.keys(n).sort((a, b) => n[b] - n[a]).slice(0, 3).map(id => [id, n[id]]) };
  }

  // Accepts only data shaped like ours, so a wrong or damaged backup cannot break the app.
  function cleanBackup(o) {
    if (!o || typeof o !== 'object' || o.app !== 'kadupu-diary' || typeof o.days !== 'object' || !o.days) return null;
    const num = (v, a, b) => (typeof v === 'number' && v >= a && v <= b ? v : undefined), out = {};
    for (const [k, d] of Object.entries(o.days)) {
      if (!/^\d{4}-\d\d-\d\d$/.test(k) || !d || typeof d !== 'object') continue;
      const n = { foods: [] };
      for (const f of Array.isArray(d.foods) ? d.foods : []) {
        if (!f || typeof f !== 'object' || !num(f.q, 0.5, 20)) continue;
        if (typeof f.id === 'string') n.foods.push({ id: f.id.slice(0, 30), q: f.q });
        else if (typeof f.name === 'string') n.foods.push({ name: f.name.slice(0, 60), q: f.q });
      }
      for (const [f, a, b] of [['gut', 1, 5], ['sleep', 3, 10], ['motions', 0, 5], ['move', 0, 90]]) { const v = num(d[f], a, b); if (v !== undefined) n[f] = v; }
      if (['hard', 'normal', 'loose'].includes(d.type)) n.type = d.type;
      if (d.sign === true) n.sign = true;
      out[k] = n;
    }
    return out;
  }
  const api = { key, shift, byId, totals, logged, streak, patterns, week, cleanBackup };
  if (typeof module !== 'undefined') module.exports = api; else root.Logic = api;
})(this);
