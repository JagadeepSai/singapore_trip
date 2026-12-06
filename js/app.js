/* Singapore BTS trip planner — plain JS, no build step. */
{
  'use strict';
  const D = window.TRIP;
  const KEY = 'sgbts.v1', RKEY = 'sgbts.routes.v1';
  const TYPES = ['BTS', 'Places', 'Food', 'Shop', 'Do', 'Stay', 'Other'];
  const TCOL = { BTS: '#5B2A9B', Places: '#0F7B6C', Food: '#B4530A', Shop: '#B8326B', Do: '#2F6FA3', Stay: '#1E1530', Other: '#5E5470' };
  const TBG = { BTS: '#EFE8FA', Places: '#E1F3EF', Food: '#FCEEE2', Shop: '#FBE7EF', Do: '#E6F0F8', Stay: '#ECE8F2', Other: '#EEEBF2' };
  const IC = {
    BTS: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
    Places: 'M4 10v7h3v-7H4zm6 0v7h3v-7h-3zM2 22h19v-3H2v3zm14-12v7h3v-7h-3zm-4.5-9L2 6v2h19V6l-9.5-5z',
    Food: 'M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z',
    Shop: 'M18 6h-2c0-2.21-1.79-4-4-4S8 3.79 8 6H6c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2zm-6-2c1.1 0 2 .9 2 2h-4c0-1.1.9-2 2-2zm6 16H6V8h2v2c0 .55.45 1 1 1s1-.45 1-1V8h4v2c0 .55.45 1 1 1s1-.45 1-1V8h2v12z',
    Do: 'M19 9l1.25-2.75L23 5l-2.75-1.25L19 1l-1.25 2.75L15 5l2.75 1.25L19 9zm-7.5.5L9 4 6.5 9.5 1 12l5.5 2.5L9 20l2.5-5.5L17 12l-5.5-2.5zM19 15l-1.25 2.75L15 19l2.75 1.25L19 23l1.25-2.75L23 19l-2.75-1.25L19 15z',
    Stay: 'M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z',
    Other: 'M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z',
    walk: 'M13.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM9.8 8.9L7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7',
    transit: 'M12 2c-4 0-8 .5-8 4v9.5C4 17.43 5.57 19 7.5 19L6 20.5v.5h2.23l2-2H14l2 2h2v-.5L16.5 19c1.93 0 3.5-1.57 3.5-3.5V6c0-3.5-3.58-4-8-4zM7.5 17c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm3.5-7H6V6h5v4zm2 0V6h5v4h-5zm3.5 7c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z',
    taxi: 'M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z',
    star: 'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z',
    plus: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z', minus: 'M19 13H5v-2h14v2z',
    more: 'M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z',
    warn: 'M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z', check: 'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
    lock: 'M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z',
    down: 'M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z', close: 'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
    map: 'M20.5 3l-.16.03L15 5.1 9 3 3.36 4.9c-.21.07-.36.25-.36.48V20.5c0 .28.22.5.5.5l.16-.03L9 18.9l6 2.1 5.64-1.9c.21-.07.36-.25.36-.48V3.5c0-.28-.22-.5-.5-.5zM15 19l-6-2.11V5l6 2.11V19z',
    open: 'M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z',
  };
  const svg = (k, cls = '', size = 0) => `<svg viewBox="0 0 24 24" ${size ? `width="${size}" height="${size}"` : ''} class="${cls}" aria-hidden="true"><path d="${IC[k]}"/></svg>`;
  const STAR = '<svg viewBox="0 0 24 24" class="star" role="img" aria-label="Weverse stamp rally site"><title>Weverse stamp rally site</title><path d="' + IC.star + '"/></svg>';
  const GRIP = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/></svg>';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const uid = () => Math.random().toString(36).slice(2, 9);
  const toMin = (s) => { if (!s) return null; const m = /^(\d{1,2}):(\d{2})/.exec(s); return m ? (+m[1]) * 60 + (+m[2]) : null; };
  const toHM = (m) => { m = Math.round(m); const h = Math.floor(m / 60) % 24, mm = ((m % 60) + 60) % 60; return String(h).padStart(2, '0') + ':' + String(mm).padStart(2, '0'); };
  const fmt = (m) => { if (m == null) return ''; m = Math.round(m); const h24 = Math.floor(m / 60) % 24, mm = ((m % 60) + 60) % 60; const ap = h24 < 12 ? 'am' : 'pm'; const h = h24 % 12 || 12; return h + (mm ? ':' + String(mm).padStart(2, '0') : '') + ap; };
  const dur = (m) => { m = Math.round(m); if (m < 60) return m + ' min'; const h = Math.floor(m / 60), r = m % 60; return h + 'h' + (r ? ' ' + String(r).padStart(2, '0') + 'm' : ''); };
  const dayLabel = (id) => (D.days.find((d) => d.id === id) || {}).short || id;
  const niceDate = (iso) => { if (!iso) return ''; const [y, mo, d] = iso.split('-').map(Number); return d + ' ' + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][mo - 1] + (y !== 2026 ? ' ' + y : ''); };

  /* ---------------- state ---------------- */
  const fresh = () => {
    const plan = clone(D.plan);
    Object.values(plan).forEach((d) => d.stops.forEach((s) => (s.id = uid())));
    return { v: 1, plan, custom: { places: [], things: [] }, edits: {}, ui: { day: D.days[0].id, filter: 'All', only: true, q: '', view: 'google', travel: 'walking', open: {}, gpart: 0 } };
  };
  let st;
  try { st = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { st = null; }
  if (!st || st.v !== 1 || !st.plan) st = fresh();
  st.ui = Object.assign(fresh().ui, st.ui || {});
  st.custom = st.custom || { places: [], things: [] };
  st.edits = st.edits || {};
  let routes = {};
  try { routes = JSON.parse(localStorage.getItem(RKEY) || '{}'); } catch (e) { routes = {}; }
  const hist = [];

  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(st)); flashSaved(); } catch (e) { /* private mode */ }
  };
  const commit = (fn, opts = {}) => {
    hist.push(JSON.stringify({ plan: st.plan, custom: st.custom, edits: st.edits }));
    if (hist.length > 40) hist.shift();
    fn();
    save();
    render(opts);
  };
  const undo = () => {
    const h = hist.pop();
    if (!h) return toast('Nothing to undo');
    Object.assign(st, JSON.parse(h));
    save(); render(); toast('Undone');
  };
  let savedT;
  const flashSaved = () => { const s = $('#saved'); s.innerHTML = svg('check', '', 15) + 'Saved'; clearTimeout(savedT); savedT = setTimeout(() => (s.textContent = ''), 2200); };

  /* ---------------- data access ---------------- */
  const places = () => D.places.concat(st.custom.places);
  const placeById = (id) => places().find((p) => p.id === id);
  const things = () => D.things.map((t) => (st.edits[t.id] ? Object.assign({}, t, st.edits[t.id]) : t)).concat(st.custom.things);
  const thingById = (id) => things().find((t) => t.id === id);
  const hasXY = (p) => p && p.lat != null && p.lng != null;
  const isCustom = (t) => st.custom.things.some((x) => x.id === t.id);

  const avail = (t, day) => {
    if (t.dates && t.dates.length) return t.dates.includes(day) ? { ok: true } : { ok: false, why: 'Only on ' + t.dates.map(niceDate).join(', ') };
    if (t.from && day < t.from) return { ok: false, why: 'Starts ' + niceDate(t.from) };
    if (t.to && day > t.to) return { ok: false, why: 'Ended ' + niceDate(t.to) };
    return { ok: true };
  };
  const whenText = (t) => {
    const bits = [];
    if (t.fx) bits.push(fmt(toMin(t.fx)) + (t.alt ? ' (also ' + t.alt.split(',').map((x) => fmt(toMin(x.trim()))).join(', ') + ')' : ''));
    else if (t.op || t.cl) bits.push((t.op ? fmt(toMin(t.op)) : '') + '–' + (t.cl ? fmt(toMin(t.cl)) : ''));
    if (t.dates && t.dates.length) bits.push(t.dates.length > 3 ? niceDate(t.dates[0]) + ' – ' + niceDate(t.dates[t.dates.length - 1]) + ' (some days)' : t.dates.map(niceDate).join(', '));
    else if (t.from || t.to) bits.push((t.from ? niceDate(t.from) : '') + ' – ' + (t.to ? niceDate(t.to) : ''));
    return bits.join(' · ');
  };

  /* ---------------- travel ---------------- */
  const km = (a, b) => {
    const R = 6371, r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
    const x = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) ** 2;
    return 2 * R * Math.asin(Math.sqrt(x));
  };
  const rkey = (a, b) => a.lat.toFixed(5) + ',' + a.lng.toFixed(5) + ';' + b.lat.toFixed(5) + ',' + b.lng.toFixed(5);
  const legInfo = (pa, pb, mode) => {
    if (!hasXY(pa) || !hasXY(pb)) return { mode: 'none', min: 0, km: 0 };
    const d = km(pa, pb);
    if (d < 0.03) return { mode: 'same', min: 0, km: 0 };
    const m = mode || (d <= 1.3 ? 'walk' : 'transit');
    if (m === 'walk') {
      const r = routes[rkey(pa, pb)];
      if (r) return { mode: 'walk', min: Math.max(2, Math.round(r.s / 60)), km: r.m / 1000, geo: r.g, routed: true };
      return { mode: 'walk', min: Math.max(2, Math.round((d * 1.3) / 4.8 * 60)), km: d * 1.3 };
    }
    if (m === 'taxi') return { mode: 'taxi', min: Math.round(6 + (d * 1.3) / 45 * 60), km: d * 1.3 };
    return { mode: 'transit', min: Math.round(12 + (d * 1.3) / 32 * 60), km: d * 1.3 };
  };
  const pending = new Set();
  let routeTimer;
  const refineWalks = (rows) => {
    const todo = rows.filter((r) => r.leg && r.leg.mode === 'walk' && !r.leg.routed).map((r) => [r.prevPlace, r.place]);
    todo.forEach(([a, b]) => {
      const k = rkey(a, b);
      if (pending.has(k) || routes[k]) return;
      pending.add(k);
      const ctl = new AbortController();
      const to = setTimeout(() => ctl.abort(), 7000);
      fetch(`https://routing.openstreetmap.de/routed-foot/route/v1/driving/${a.lng},${a.lat};${b.lng},${b.lat}?overview=simplified&geometries=geojson`, { signal: ctl.signal })
        .then((r) => r.json())
        .then((j) => {
          const rt = j && j.routes && j.routes[0];
          if (rt) {
            routes[k] = { s: rt.duration, m: rt.distance, g: rt.geometry.coordinates.map((c) => [+c[1].toFixed(5), +c[0].toFixed(5)]) };
            try { localStorage.setItem(RKEY, JSON.stringify(routes)); } catch (e) { /* full */ }
            clearTimeout(routeTimer);
            routeTimer = setTimeout(() => { renderPlan(); renderMap(false); }, 400);
          }
        })
        .catch(() => {})
        .finally(() => clearTimeout(to));
    });
  };

  /* ---------------- day computation ---------------- */
  const isHome = (s) => s.p === D.hotel;
  const compute = (dayId) => {
    const day = st.plan[dayId];
    let t = toMin(day.start) ?? 540;
    const rows = [];
    let n = 0, travel = 0, at = 0, warnCount = 0;
    day.stops.forEach((s, i) => {
      const place = placeById(s.p) || { name: 'Unknown place', area: '' };
      const ths = s.th.map(thingById).filter(Boolean);
      let leg = null, prevPlace = null;
      if (i > 0) {
        prevPlace = placeById(day.stops[i - 1].p);
        leg = legInfo(prevPlace, place, s.go);
        t += leg.min; travel += leg.min;
      }
      const arrive = t;
      const anchorStr = s.fx || (ths[0] && ths[0].fx);
      const anchor = toMin(anchorStr);
      const warns = [], notes = [];
      let start = arrive;
      if (anchor != null) {
        if (arrive > anchor + 2) warns.push(`You'd get here at ${fmt(arrive)}, ${dur(arrive - anchor)} after the ${fmt(anchor)} start.`);
        else if (anchor - arrive >= 20 && i > 0) notes.push(`${dur(anchor - arrive)} spare before ${fmt(anchor)}`);
        start = Math.max(arrive, anchor);
      }
      const end = start + (s.d || 0);
      ths.forEach((th, j) => {
        const a = avail(th, dayId);
        if (!a.ok) warns.push(`${th.n}: ${a.why}.`);
        if (th.book === 'Skip') notes.push(`${th.n} is marked Skip`);
        const f = toMin(th.fx);
        if (f != null && !(j === 0 && anchor === f)) {
          if (f < start - 1 || f + (th.d || 0) > end + 1) warns.push(`${th.n} is at ${fmt(f)}, outside your time here (${fmt(start)}–${fmt(end)}).`);
        } else if (f == null) {
          const op = toMin(th.op), cl = toMin(th.cl);
          const one = ths.length === 1;
          if (op != null && (one ? start < op - 1 : end <= op)) warns.push(`${th.n} opens at ${fmt(op)}.`);
          if (cl != null && (one ? end > cl + 1 : start >= cl)) warns.push(`${th.n} closes at ${fmt(cl)}.`);
        }
      });
      if (!isHome(s)) n++;
      at += s.d || 0;
      warnCount += warns.length;
      rows.push({ s, i, place, prevPlace, ths, leg, arrive, start, end, anchor, warns, notes, label: isHome(s) ? 'H' : String(n) });
      t = end;
    });
    return { rows, n, travel, at, end: t, warnCount };
  };

  /* ---------------- rendering: header ---------------- */
  const renderDays = () => {
    $('#days').innerHTML = D.days.map((d) => {
      const c = st.plan[d.id].stops.filter((s) => !isHome(s)).length;
      return `<button class="day-tab" type="button" data-day="${d.id}" aria-current="${d.id === st.ui.day}">${esc(d.short)}<small>${c} stop${c === 1 ? '' : 's'}</small><span class="tabdrop" data-day="${d.id}"></span></button>`;
    }).join('');
    $$('#days .tabdrop').forEach((zone) => {
      Sortable.create(zone, {
        group: { name: 'plan', pull: false, put: true },
        onAdd: (evt) => {
          const item = evt.item, day = zone.dataset.day;
          const sid = item.dataset.stop, tid = item.dataset.thing, pid = item.dataset.place;
          item.remove();
          if (sid) moveStop(sid, day);
          else if (tid) addThings([tid], day);
          else if (pid) addPlace(pid, day);
        },
      });
      const tab = zone.parentElement;
      tab.addEventListener('dragenter', () => tab.classList.add('drop-hover'));
      tab.addEventListener('dragleave', () => tab.classList.remove('drop-hover'));
      tab.addEventListener('drop', () => tab.classList.remove('drop-hover'));
    });
  };

  /* ---------------- rendering: library ---------------- */
  const plannedOn = () => {
    const m = {};
    Object.entries(st.plan).forEach(([day, d]) => d.stops.forEach((s) => s.th.forEach((id) => ((m[id] = m[id] || []).push(day)))));
    return m;
  };
  const matchQ = (t, p, q) => !q || [t.n, p.name, p.area, t.note, t.where, t.tags, t.t].join(' ').toLowerCase().includes(q);
  let libSortable = null;
  const renderLib = () => {
    const q = st.ui.q.trim().toLowerCase(), day = st.ui.day, f = st.ui.filter;
    const all = things();
    const planned = plannedOn();
    const visible = all.filter((t) => {
      const p = placeById(t.p);
      if (!p) return false;
      if (st.ui.only && !avail(t, day).ok) return false;
      return matchQ(t, p, q);
    });
    const counts = { All: visible.length };
    TYPES.forEach((ty) => (counts[ty] = visible.filter((t) => t.t === ty).length));
    $('#filters').innerHTML = ['All'].concat(TYPES).filter((ty) => ty === 'All' || counts[ty]).map((ty) =>
      `<button type="button" class="chip-btn" data-f="${ty}" aria-pressed="${f === ty}">${ty === 'All' ? '' : `<span class="dot" style="background:${TCOL[ty]}"></span>`}${ty} <span class="n">${counts[ty]}</span></button>`).join('');
    const list = visible.filter((t) => f === 'All' || t.t === f);
    const byPlace = new Map();
    list.forEach((t) => { if (!byPlace.has(t.p)) byPlace.set(t.p, []); byPlace.get(t.p).push(t); });
    const order = (p) => (p.id === 'anywhere' ? 9 : TYPES.indexOf(p.list) < 0 ? 8 : TYPES.indexOf(p.list));
    const groups = [...byPlace.entries()].map(([pid, ts]) => [placeById(pid), ts]).sort((a, b) => {
      const sa = a[1].some((t) => t.stamp) ? 0 : 1, sb = b[1].some((t) => t.stamp) ? 0 : 1;
      return order(a[0]) - order(b[0]) || sa - sb || a[0].name.localeCompare(b[0].name);
    });
    $('#libCount').textContent = `${list.length} thing${list.length === 1 ? '' : 's'} at ${groups.length} place${groups.length === 1 ? '' : 's'} · grouped by place`;
    $('#onlyLabel').innerHTML = `Only what's on <b>${esc(dayLabel(day))}</b>`;
    $('#onlyOpen').checked = !!st.ui.only;
    if (!groups.length) { $('#libList').innerHTML = '<div class="empty">Nothing matches. Try another filter, or add a custom event.</div>'; return; }
    const chipFor = (t) => {
      const days = planned[t.id];
      if (days && days.includes(day)) return `<span class="tag acc">${svg('check')}On ${esc(dayLabel(day))}</span>`;
      if (days) return `<span class="tag plain">On ${esc(dayLabel(days[0]))}</span>`;
      return '';
    };
    const addBtn = (t) => `<button type="button" class="addbtn" data-add="${t.id}" aria-label="Add ${esc(t.n)} to ${esc(dayLabel(day))}">${svg('plus', '', 20)}</button>`;
    const meta = (t, p, showPlace) => {
      const bits = [];
      if (showPlace) bits.push(esc(p.area || p.name));
      if (t.d) bits.push(`<b>${t.fx ? '' : '~'}${dur(t.d)}</b>`);
      const w = whenText(t); if (w) bits.push(esc(w));
      if (t.cost) bits.push(esc(t.cost));
      return bits.join(' · ');
    };
    const bookTag = (t) => (t.book && t.book !== 'Skip' ? `<span class="tag ${t.book === 'Booked' ? 'ok' : 'warn'}">${t.book === 'Booked' ? 'Booked' : 'Book: ' + esc(t.book.toLowerCase())}</span>` : t.book === 'Skip' ? '<span class="tag plain">Skip</span>' : '');
    $('#libList').innerHTML = groups.map(([p, ts]) => {
      const ty = ts[0].t, multi = ts.length > 1;
      const icon = `<div class="cicon" style="background:${TBG[p.list] || TBG[ty]}">${svg(TYPES.includes(p.list) ? p.list : ty).replace('<svg', `<svg fill="${TCOL[p.list] || TCOL[ty]}"`)}${multi ? `<span class="cnt">${ts.length}</span>` : ''}</div>`;
      if (!multi) {
        const t = ts[0];
        const title = t.n === p.name ? esc(t.n) : esc(t.n);
        return `<div class="pcard dragit" data-thing="${t.id}"><div class="prow"><span class="grip" aria-hidden="true">${GRIP}</span>${icon}
          <div class="pmain"><div class="pname"><button type="button" class="linklike" data-info="${t.id}">${title}</button>${t.stamp ? STAR : ''}</div>
          <div class="pmeta">${t.n === p.name ? '' : esc(p.name) + ' · '}${meta(t, p, t.n === p.name)}</div>
          ${chipFor(t) || bookTag(t) ? `<div style="display:flex;gap:5px;flex-wrap:wrap">${chipFor(t)}${bookTag(t)}</div>` : ''}</div>${addBtn(t)}</div></div>`;
      }
      const open = !!st.ui.open[p.id] || !!q;
      const plannedHere = ts.filter((t) => (planned[t.id] || []).includes(day)).length;
      const stars = ts.filter((t) => t.stamp).length;
      return `<div class="pcard multi dragit" data-place="${p.id}"><div class="prow"><span class="grip" aria-hidden="true">${GRIP}</span>${icon}
        <div class="pmain"><div class="pname">${esc(p.name)}${stars ? STAR : ''}</div>
        <div class="pmeta">${esc(p.area)} · ${ts.length} things${plannedHere ? ` · ${plannedHere} on ${esc(dayLabel(day))}` : ''}</div>
        ${open ? '' : `<div class="pmeta">${ts.slice(0, 3).map((t) => esc(t.n)).join(' · ')}${ts.length > 3 ? ' …' : ''}</div>`}</div>
        <button type="button" class="expbtn" data-exp="${p.id}" aria-expanded="${open}" aria-label="${open ? 'Hide' : 'Show'} things at ${esc(p.name)}">${svg('down', '', 22)}</button></div>
        ${open ? `<div class="subs" data-place="${p.id}">${ts.map((t) => `<div class="sub dragit" data-thing="${t.id}"><span class="grip" aria-hidden="true">${GRIP}</span>
          <div class="pmain"><div class="pname" style="font-size:13.5px"><button type="button" class="linklike" data-info="${t.id}">${esc(t.n)}</button>${t.stamp ? STAR : ''}</div>
          <div class="pmeta">${meta(t, p, false)}</div>${chipFor(t) || bookTag(t) ? `<div style="display:flex;gap:5px;flex-wrap:wrap">${chipFor(t)}${bookTag(t)}</div>` : ''}</div>${addBtn(t)}</div>`).join('')}
          <button type="button" class="whole" data-addplace="${p.id}">Add ${esc(p.name)} as one stop</button></div>` : ''}</div>`;
    }).join('');
    const sortOpts = { group: { name: 'plan', pull: 'clone', put: false }, sort: false, handle: '.grip', draggable: '.dragit', delay: 120, delayOnTouchOnly: true, fallbackOnBody: true };
    if (libSortable) libSortable.destroy();
    libSortable = Sortable.create($('#libList'), sortOpts);
    $$('#libList .subs').forEach((el) => Sortable.create(el, sortOpts));
  };

  /* ---------------- rendering: plan ---------------- */
  let lastRows = [];
  const renderPlan = () => {
    const day = st.ui.day, info = D.days.find((d) => d.id === day);
    const c = compute(day);
    lastRows = c.rows;
    $('#dayTitle').textContent = info.long;
    $('#dayTheme').textContent = info.theme;
    $('#startTime').value = st.plan[day].start || '09:00';
    const sum = [`<span class="tag plain">${c.n} stop${c.n === 1 ? '' : 's'}</span>`, `<span class="tag plain">${dur(c.at)} at stops</span>`, `<span class="tag plain">${dur(c.travel)} getting around</span>`, `<span class="tag plain">Ends about ${fmt(c.end)}</span>`,
      c.warnCount ? `<span class="tag warn">${svg('warn')}${c.warnCount} heads-up${c.warnCount === 1 ? '' : 's'}</span>` : `<span class="tag ok">${svg('check')}Dates and hours look fine</span>`];
    $('#sumChips').innerHTML = c.rows.length ? sum.join('') : '';
    $('#mapSum').innerHTML = `<b>${esc(info.long)}</b><span>${c.n} stops · ends about ${fmt(c.end)}</span>`;
    if (!c.rows.length) {
      $('#stops').innerHTML = '<li class="empty-day">No stops yet. Drag things here from the list, or tap Add things to do.</li>';
    } else {
      $('#stops').innerHTML = c.rows.map((r) => {
        const { s, place, ths } = r;
        const multi = ths.length > 1;
        const single = ths[0];
        const title = multi || !single ? esc(place.name) : esc(single.n);
        const metaBits = [];
        if (multi) metaBits.push(esc(place.area) + ` · ${ths.length} things here`);
        else if (single) { if (single.n !== place.name) metaBits.push(esc(place.name)); metaBits.push(esc(place.area)); if (single.where) metaBits.push(esc(single.where)); if (single.cost) metaBits.push(esc(single.cost)); }
        const stars = ths.some((t) => t.stamp) ? STAR : '';
        const books = ths.filter((t) => t.book && t.book !== 'Booked' && t.book !== 'Skip');
        const legHtml = r.leg && r.leg.mode !== 'none' ? legRow(r) : '';
        const thingsHtml = multi ? `<div class="things">${ths.map((t) => {
          const f = toMin(t.fx);
          return `<div class="thing"><span class="t">${f != null ? fmt(f) : ''}</span><span class="nm"><button type="button" data-info="${t.id}">${esc(t.n)}</button>${t.stamp ? STAR : ''}${f != null ? `<span class="tag red">${svg('lock')}Fixed</span>` : `<span class="muted small">~${dur(t.d || 0)}</span>`}</span>
            <button type="button" class="rm" data-rmthing="${s.id}:${t.id}" aria-label="Remove ${esc(t.n)} from this stop">${svg('close')}</button></div>`;
        }).join('')}</div>` : '';
        const tags = [];
        if (r.anchor != null) tags.push(`<span class="tag red">${svg('lock')}Fixed ${fmt(r.anchor)}</span>`);
        books.forEach((t) => tags.push(`<span class="tag warn">Book${multi ? ' ' + esc(t.n) : ''}: ${esc(t.book.toLowerCase())}</span>`));
        r.notes.forEach((nt) => tags.push(`<span class="tag ok">${esc(nt)}</span>`));
        return `<li class="stopwrap" data-stop="${s.id}">${legHtml}
          <div class="stop" data-place="${s.p}">
            <span class="grip" aria-label="Drag to reorder ${esc(place.name)}" role="img">${GRIP}</span>
            <div class="stime"><b>${fmt(r.start)}</b><span>to ${fmt(r.end)}</span></div>
            <div class="badge ${r.label === 'H' ? 'home' : ''} ${r.anchor != null ? 'fixed' : ''}">${r.label}</div>
            <div class="sbody">
              <div class="stitle"><button type="button" data-info="${single && !multi ? single.id : ''}" data-pinfo="${multi ? s.p : ''}">${title}</button>${stars}</div>
              ${metaBits.length ? `<div class="smeta">${metaBits.join(' · ')}</div>` : ''}
              ${thingsHtml}
              ${tags.length ? `<div style="display:flex;gap:6px;flex-wrap:wrap">${tags.join('')}</div>` : ''}
              ${r.warns.length ? `<div class="warns">${r.warns.map((w) => `<div class="warn">${svg('warn')}<span>${esc(w)}</span></div>`).join('')}</div>` : ''}
            </div>
            <div class="sright">
              <div class="stepper"><button type="button" data-step="${s.id}:-15" aria-label="Shorten by 15 minutes">${svg('minus')}</button><span>${dur(s.d || 0)}</span><button type="button" data-step="${s.id}:15" aria-label="Lengthen by 15 minutes">${svg('plus')}</button></div>
              <button type="button" class="more" data-menu="${s.id}" aria-label="More for ${esc(place.name)}">${svg('more')}</button>
            </div>
          </div></li>`;
      }).join('');
    }
    if (!stopsSortable) {
      stopsSortable = Sortable.create($('#stops'), {
        group: { name: 'plan', pull: true, put: true }, handle: '.grip', draggable: '.stopwrap', animation: 150, ghostClass: 'sortable-ghost', chosenClass: 'sortable-chosen',
        delay: 80, delayOnTouchOnly: true,
        onEnd: (evt) => {
          if (evt.to !== evt.from) return; // moved to a day tab: handled there
          if (evt.oldIndex === evt.newIndex) return;
          const day = st.ui.day;
          commit(() => { const a = st.plan[day].stops; const [m] = a.splice(evt.oldIndex, 1); a.splice(evt.newIndex, 0, m); });
        },
        onAdd: (evt) => {
          const item = evt.item, idx = evt.newIndex;
          const tid = item.dataset.thing, pid = item.dataset.place;
          item.remove();
          if (tid) addThings([tid], st.ui.day, idx);
          else if (pid) addPlace(pid, st.ui.day, idx);
        },
      });
    }
    refineWalks(c.rows);
    return c;
  };
  let stopsSortable = null;

  const legRow = (r) => {
    const L = r.leg;
    if (L.mode === 'same') return `<div class="leg"><span></span><span></span><span class="line"><i></i></span><div class="leg-info">Same place</div></div>`;
    const name = { walk: 'Walk', transit: 'MRT or bus', taxi: 'Taxi' }[L.mode];
    const kmTxt = L.km < 1 ? Math.round(L.km * 100) * 10 + ' m' : L.km.toFixed(1) + ' km';
    const gm = { walk: 'walking', transit: 'transit', taxi: 'driving' }[L.mode];
    const url = `https://www.google.com/maps/dir/?api=1&origin=${r.prevPlace.lat},${r.prevPlace.lng}&destination=${r.place.lat},${r.place.lng}&travelmode=${gm}`;
    return `<div class="leg ${L.mode}"><span></span><span></span><span class="line"><i></i></span>
      <div class="leg-info">${svg(L.mode === 'taxi' ? 'taxi' : L.mode)}<span>${name} · ${L.routed ? '' : '~'}${dur(L.min)} · ${kmTxt}</span>
      <button type="button" data-mode="${r.s.id}" aria-label="Change how you get to ${esc(r.place.name)}">Change</button>
      <a href="${url}" target="_blank" rel="noopener">Directions</a></div></div>`;
  };

  /* ---------------- rendering: map ---------------- */
  let map, layer, markers = {};
  const initMap = () => {
    map = L.map('map', { zoomControl: false, attributionControl: true }).setView([1.29, 103.85], 13);
    L.control.zoom({ position: 'topright' }).addTo(map);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      maxZoom: 19, subdomains: 'abcd', attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
    }).addTo(map);
    layer = L.layerGroup().addTo(map);
  };
  const renderMap = (fit = true) => {
    if (!map) return;
    layer.clearLayers(); markers = {};
    const rows = lastRows;
    const byPlace = {};
    rows.forEach((r) => { if (hasXY(r.place)) (byPlace[r.s.p] = byPlace[r.s.p] || []).push(r); });
    const pts = [];
    Object.values(byPlace).forEach((rs) => {
      const p = rs[0].place;
      const labels = [...new Set(rs.map((r) => r.label))];
      const lab = labels.join('·');
      const home = labels.length === 1 && labels[0] === 'H';
      const icon = L.divIcon({ className: '', html: `<div class="pin ${home ? 'home' : ''} ${lab.length > 2 ? 'wide' : ''}">${esc(lab)}</div>`, iconSize: [28, 28], iconAnchor: [14, 14] });
      const mk = L.marker([p.lat, p.lng], { icon, title: p.name, keyboard: true }).addTo(layer);
      mk.bindTooltip(esc(p.name), { direction: 'top', offset: [0, -14] });
      mk.on('click', () => { const li = $(`.stopwrap[data-stop="${rs[0].s.id}"]`); if (li) { li.scrollIntoView({ behavior: 'smooth', block: 'center' }); li.querySelector('.stop').animate([{ background: '#F1E9FB' }, { background: '#fff' }], { duration: 1200 }); } });
      markers[p.id] = mk;
      pts.push([p.lat, p.lng]);
    });
    rows.forEach((r) => {
      if (!r.leg || !hasXY(r.prevPlace) || !hasXY(r.place) || r.leg.mode === 'same') return;
      const line = r.leg.geo || [[r.prevPlace.lat, r.prevPlace.lng], [r.place.lat, r.place.lng]];
      const style = r.leg.mode === 'walk' ? { dashArray: null, weight: 5 } : r.leg.mode === 'taxi' ? { dashArray: '10 8', weight: 4 } : { dashArray: '2 9', weight: 5 };
      L.polyline(line, { color: '#fff', weight: style.weight + 4, opacity: 0.9, lineCap: 'round' }).addTo(layer);
      L.polyline(line, { color: '#5B2A9B', weight: style.weight, opacity: 0.95, dashArray: style.dashArray, lineCap: 'round', lineJoin: 'round' }).addTo(layer);
    });
    if (fit && pts.length) {
      const b = L.latLngBounds(pts);
      map.fitBounds(b, { paddingTopLeft: [30, 80], paddingBottomRight: [30, 80], maxZoom: 16 });
    }
  };
  const gq = (p) => (p.gq || `${p.lat},${p.lng}`);
  const routePoints = () => {
    const out = [];
    lastRows.forEach((r) => { if (hasXY(r.place)) { const last = out[out.length - 1]; if (!last || last.id !== r.place.id) out.push(r.place); } });
    return out;
  };
  const gmUrl = (pts) => {
    const code = { walking: '3e2', transit: '3e3', driving: '3e0' }[st.ui.travel];
    return 'https://www.google.com/maps/dir/' + pts.map((p) => encodeURIComponent(gq(p)).replace(/%20/g, '+')).join('/') + '/data=!4m2!4m1!' + code;
  };
  const renderGLinks = () => {
    const pts = routePoints();
    $$('#travelSeg button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === st.ui.travel)));
    if (pts.length < 2) { $('#gmLinks').innerHTML = ''; $('#gParts').hidden = true; $('#gNote').hidden = true; if (st.ui.view === 'google' && pts.length === 1) $('#gframe').setAttribute('src', `https://maps.google.com/maps?q=${encodeURIComponent(pts[0].gq || pts[0].lat + ',' + pts[0].lng)}&hl=en&z=15&output=embed`); return; }
    const chunks = [];
    for (let i = 0; i < pts.length - 1; i += 9) chunks.push(pts.slice(i, i + 10));
    $('#gmLinks').innerHTML = chunks.map((c, i) => `<a class="gm-btn" href="${esc(gmUrl(c))}" target="_blank" rel="noopener">${svg('map', '', 18)}${chunks.length > 1 ? `<span class="long">Google Maps, part ${i + 1}</span><span class="short">Part ${i + 1}</span>` : '<span class="long">Open route in Google Maps</span><span class="short">Google Maps</span>'}${svg('open', '', 14)}</a>`).join('');
    const gp = $('#gParts'), note = $('#gNote');
    if (st.ui.view === 'google') {
      const parts = [];
      for (let i = 0; i < pts.length - 1; i += 9) parts.push(pts.slice(i, i + 10));
      const k = Math.min(st.ui.gpart || 0, parts.length - 1);
      gp.hidden = parts.length < 2;
      gp.innerHTML = parts.map((c, i) => `<button type="button" data-gpart="${i}" aria-pressed="${i === k}">Stops ${i * 9 + 1}–${i * 9 + c.length}</button>`).join('');
      const c = parts[k];
      const multiTransit = st.ui.travel === 'transit' && c.length > 2;
      note.hidden = !multiTransit;
      const flg = multiTransit ? 'w' : { walking: 'w', transit: 'r', driving: 'd' }[st.ui.travel];
      const q = (p) => encodeURIComponent(p.gq || p.lat + ',' + p.lng);
      const src = `https://maps.google.com/maps?saddr=${q(c[0])}&daddr=${c.slice(1).map(q).join('+to:')}&dirflg=${flg}&hl=en&output=embed`;
      const fr = $('#gframe');
      if (fr.getAttribute('src') !== src) fr.setAttribute('src', src);
    } else { gp.hidden = true; note.hidden = true; }
  };
  const setView = (v) => {
    st.ui.view = v; save();
    $$('.map-top .seg button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === v)));
    $('#gframe').hidden = v !== 'google';
    $('.map-card').classList.toggle('gview', v === 'google');
    $('#map').style.visibility = v === 'google' ? 'hidden' : 'visible';
    renderGLinks();
    if (v === 'map' && map) setTimeout(() => map.invalidateSize(), 50);
  };

  /* ---------------- render all ---------------- */
  const render = (opts = {}) => {
    renderDays();
    renderLib();
    renderPlan();
    renderMap(opts.fit !== false);
    renderGLinks();
    $('#undo').disabled = !hist.length;
  };

  /* ---------------- mutations ---------------- */
  const tailIndex = (stops) => {
    let i = stops.length;
    while (i > 0) {
      const s = stops[i - 1];
      if (s.th.some((id) => ['back', 'flight', 'checkin'].includes(id))) i--; else break;
    }
    return i;
  };
  const bestIndex = (dayId, place, fixedMin) => {
    const stops = st.plan[dayId].stops;
    if (!stops.length) return 0;
    const tail = tailIndex(stops);
    if (fixedMin != null) {
      const rows = compute(dayId).rows;
      const i = rows.findIndex((r) => r.start > fixedMin);
      return i < 0 ? tail : Math.max(1, Math.min(i, tail));
    }
    if (!hasXY(place)) return tail;
    let best = tail, bestCost = Infinity;
    for (let i = 1; i <= tail; i++) {
      const a = placeById(stops[i - 1].p), b = i < stops.length ? placeById(stops[i].p) : null;
      const da = hasXY(a) ? km(a, place) : 0, db = b && hasXY(b) ? km(place, b) : 0, dab = b && hasXY(a) && hasXY(b) ? km(a, b) : 0;
      const cost = da + db - dab;
      if (cost < bestCost - 0.01) { bestCost = cost; best = i; }
    }
    return best;
  };
  const addThings = (ids, dayId, index) => {
    const ts = ids.map(thingById).filter(Boolean);
    if (!ts.length) return;
    const pid = ts[0].p;
    const place = placeById(pid);
    const stops = st.plan[dayId].stops;
    const fresh = ts.filter((t) => !stops.some((s) => s.th.includes(t.id)));
    if (!fresh.length) { toast(`${ts[0].n} is already on ${dayLabel(dayId)}`); return; }
    const existing = index == null ? stops.find((s) => s.p === pid && !isHome(s)) : null;
    commit(() => {
      if (existing) {
        existing.th.push(...fresh.map((t) => t.id));
        existing.d = (existing.d || 0) + fresh.reduce((a, t) => a + (t.fx ? 0 : t.d || 0), 0);
      } else {
        const fx = toMin(fresh[0].fx);
        const i = index ?? bestIndex(dayId, place, fx);
        const d = Math.max(15, fresh.reduce((a, t) => a + (t.d || 0), 0));
        stops.splice(i, 0, { id: uid(), p: pid, th: fresh.map((t) => t.id), d });
      }
    }, { fit: true });
    const where = existing ? `with the other things at ${place.name}` : `to ${dayLabel(dayId)}`;
    toast(`Added ${fresh.length > 1 ? fresh.length + ' things' : fresh[0].n} ${where}`, true);
  };
  const addPlace = (pid, dayId, index) => {
    const ts = things().filter((t) => t.p === pid && avail(t, dayId).ok && t.book !== 'Skip');
    if (!ts.length) return toast('Nothing at this place is on that day');
    const fixedFirst = ts.slice().sort((a, b) => (a.fx ? 1 : 0) - (b.fx ? 1 : 0));
    addThings(fixedFirst.map((t) => t.id), dayId, index);
  };
  const findStop = (sid) => {
    for (const [day, d] of Object.entries(st.plan)) { const i = d.stops.findIndex((s) => s.id === sid); if (i >= 0) return { day, i, s: d.stops[i] }; }
    return null;
  };
  const moveStop = (sid, toDay) => {
    const f = findStop(sid); if (!f || f.day === toDay) { render(); return; }
    commit(() => {
      st.plan[f.day].stops.splice(f.i, 1);
      const place = placeById(f.s.p);
      const ths = f.s.th.map(thingById).filter(Boolean);
      const i = bestIndex(toDay, place, toMin(f.s.fx || (ths[0] && ths[0].fx)));
      st.plan[toDay].stops.splice(i, 0, f.s);
    });
    toast(`Moved to ${dayLabel(toDay)}`, true);
  };

  /* ---------------- toast ---------------- */
  let toastT;
  const toast = (msg, canUndo = false) => {
    const t = $('#toast');
    t.innerHTML = `<span>${esc(msg)}</span>${canUndo ? '<button type="button" id="toastUndo">Undo</button>' : ''}`;
    t.hidden = false;
    clearTimeout(toastT);
    toastT = setTimeout(() => (t.hidden = true), 4200);
    const u = $('#toastUndo'); if (u) u.onclick = () => { t.hidden = true; undo(); };
  };

  /* ---------------- popover menu ---------------- */
  let pop;
  const closePop = () => { if (pop) { pop.remove(); pop = null; } };
  const openPop = (anchor, html) => {
    closePop();
    pop = document.createElement('div');
    pop.className = 'popmenu'; pop.setAttribute('role', 'menu'); pop.innerHTML = html;
    document.body.appendChild(pop);
    const r = anchor.getBoundingClientRect();
    const w = pop.offsetWidth, h = pop.offsetHeight;
    pop.style.left = Math.max(8, Math.min(window.innerWidth - w - 8, r.right - w)) + 'px';
    pop.style.top = (r.bottom + h + 8 > window.innerHeight ? Math.max(8, r.top - h - 6) : r.bottom + 6) + 'px';
    const first = pop.querySelector('button,a'); if (first) first.focus();
  };
  const calUrl = (r) => {
    const stamp = (m) => { const d = new Date(Date.UTC(+st.ui.day.slice(0, 4), +st.ui.day.slice(5, 7) - 1, +st.ui.day.slice(8, 10), 0, Math.round(m))); return d.toISOString().slice(0, 16).replace(/[-:]/g, '') + '00'; };
    const title = r.ths.length === 1 ? r.ths[0].n : r.place.name;
    const details = r.ths.map((t) => t.n + (t.note ? ' — ' + t.note : '')).join('\n');
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${stamp(r.start)}/${stamp(r.end)}&ctz=Asia/Singapore&location=${encodeURIComponent(r.place.gq || r.place.name)}&details=${encodeURIComponent(details)}`;
  };
  const stopMenu = (btn, sid) => {
    const r = lastRows.find((x) => x.s.id === sid); if (!r) return;
    const days = D.days.filter((d) => d.id !== st.ui.day).map((d) => `<button type="button" role="menuitem" data-pm="move:${d.id}">Move to ${esc(d.short)}</button>`).join('');
    const dir = hasXY(r.place) ? `<a role="menuitem" href="https://www.google.com/maps/dir/?api=1&destination=${r.place.lat},${r.place.lng}" target="_blank" rel="noopener">Directions to here</a>` : '';
    openPop(btn, `<button type="button" role="menuitem" data-pm="info">Details</button>
      <button type="button" role="menuitem" data-pm="fixed">${r.s.fx ? 'Change or clear fixed start' : 'Set a fixed start time'}</button>
      <a role="menuitem" href="${esc(calUrl(r))}" target="_blank" rel="noopener">Add to Google Calendar</a>${dir}
      <div class="sep"></div>${days}<div class="sep"></div>
      <button type="button" role="menuitem" class="danger" data-pm="remove">Remove stop</button>`);
    pop.onclick = (e) => {
      const b = e.target.closest('[data-pm]'); if (!b) { closePop(); return; }
      const a = b.dataset.pm; closePop();
      if (a === 'remove') { commit(() => st.plan[st.ui.day].stops.splice(r.i, 1)); toast('Stop removed', true); }
      else if (a.startsWith('move:')) moveStop(sid, a.slice(5));
      else if (a === 'info') { if (r.ths.length === 1) showInfo(r.ths[0].id); else showPlace(r.s.p); }
      else if (a === 'fixed') fixedDialog(r);
    };
  };

  /* ---------------- dialogs ---------------- */
  const dlg = $('#dlg');
  const openDlg = (html) => { dlg.innerHTML = html; if (!dlg.open) dlg.showModal(); };
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); if (e.target.closest('[data-close]')) dlg.close(); });
  const closeBtn = `<button type="button" class="btn icon" data-close aria-label="Close">${svg('close', '', 20)}</button>`;

  const fixedDialog = (r) => {
    openDlg(`<form method="dialog" id="fxForm"><header><h2>Fixed start time</h2>${closeBtn}</header><div class="body">
      <p class="muted" style="margin:0">Pin ${esc(r.place.name)} to a time. Stops before it stay as they are; if you'd arrive late you'll see a warning.</p>
      <div class="f"><label for="fxIn">Starts at</label><input type="time" id="fxIn" value="${esc(r.s.fx || toHM(r.start))}"></div></div>
      <footer><div class="btns"><button type="button" class="btn" id="fxClear">Clear fixed time</button><button type="submit" class="btn primary">Save</button></div></footer></form>`);
    $('#fxForm').onsubmit = (e) => { e.preventDefault(); const v = $('#fxIn').value; commit(() => (r.s.fx = v || undefined)); dlg.close(); };
    $('#fxClear').onclick = () => { commit(() => delete r.s.fx); dlg.close(); };
  };

  const FIELDS = [
    ['where', 'Where inside'], ['cost', 'Price'], ['tiers', 'Ticket types'], ['book', 'Booking'], ['bookLink', 'Booking link'], ['bookOpens', 'Booking opens'], ['ref', 'Booking reference'],
    ['addr', 'Address'], ['mrt', 'Nearest MRT'], ['mode', 'Getting there'], ['dirNote', 'Directions'], ['hours', 'Hours note'], ['last', 'Last entry'],
    ['priority', 'Priority'], ['who', "Who's going"], ['io', 'Indoor or outdoor'], ['crowd', 'Crowds'], ['bring', 'What to bring'], ['tags', 'Tags'], ['web', 'Website'], ['ig', 'Instagram'], ['phone', 'Phone'],
  ];
  const linkify = (k, v) => (['bookLink', 'web', 'ig'].includes(k) && /^https?:\/\//.test(v) ? `<a href="${esc(v)}" target="_blank" rel="noopener">${esc(v.replace(/^https?:\/\//, '').slice(0, 48))}</a>` : esc(v));
  const showInfo = (tid) => {
    const t = thingById(tid); if (!t) return;
    const p = placeById(t.p) || {};
    const planned = plannedOn()[t.id] || [];
    const rows = [['Place', esc(p.name) + (p.area ? ' · ' + esc(p.area) : '')], ['Type', esc(t.t)], ['Time needed', t.d ? (t.fx ? '' : 'About ') + dur(t.d) : ''], ['When', esc(whenText(t))]]
      .concat(FIELDS.map(([k, l]) => [l, t[k] ? linkify(k, t[k]) : '']))
      .concat([['Weverse stamp', t.stamp ? 'Yes, a stamp rally site' : ''], ['In your plan', planned.map(dayLabel).join(', ')]])
      .filter((x) => x[1]);
    const src = (t.src || []).map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join(', ');
    openDlg(`<form method="dialog"><header><h2>${esc(t.n)}${t.stamp ? ' ' + STAR : ''}</h2>${closeBtn}</header><div class="body">
      ${t.note ? `<p style="margin:0">${esc(t.note)}</p>` : ''}
      <dl class="kv">${rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${v}</dd>`).join('')}${src ? `<dt>From posts</dt><dd>${src}</dd>` : ''}</dl>
      ${hasXY(p) ? `<a class="btn" style="align-self:flex-start" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.gq || p.lat + ',' + p.lng)}" target="_blank" rel="noopener">${svg('map', '', 18)}Open in Google Maps</a>` : ''}
      </div><footer>${isCustom(t) ? `<button type="button" class="btn" id="delThing" style="color:var(--red)">Delete</button>` : ''}<div class="btns"><button type="button" class="btn" id="editThing">Edit details</button><button type="button" class="btn primary" id="addThing">Add to ${esc(dayLabel(st.ui.day))}</button></div></footer></form>`);
    $('#editThing').onclick = () => eventForm(t.id);
    $('#addThing').onclick = () => { dlg.close(); addThings([t.id], st.ui.day); };
    const del = $('#delThing');
    if (del) del.onclick = () => {
      commit(() => {
        st.custom.things = st.custom.things.filter((x) => x.id !== t.id);
        Object.values(st.plan).forEach((d) => { d.stops.forEach((s) => (s.th = s.th.filter((id) => id !== t.id))); d.stops = d.stops.filter((s) => s.th.length); });
        const used = new Set(things().map((x) => x.p));
        st.custom.places = st.custom.places.filter((pl) => used.has(pl.id));
      });
      dlg.close(); toast('Custom event deleted', true);
    };
  };
  const showPlace = (pid) => {
    const p = placeById(pid); if (!p) return;
    const ts = things().filter((t) => t.p === pid);
    openDlg(`<form method="dialog"><header><h2>${esc(p.name)}</h2>${closeBtn}</header><div class="body">
      <div class="muted">${esc(p.area)} · ${ts.length} things here</div>
      <div class="lib-list">${ts.map((t) => `<div class="sub" style="background:#FBF9FD"><div class="pmain"><div class="pname"><button type="button" class="linklike" data-info="${t.id}">${esc(t.n)}</button>${t.stamp ? STAR : ''}</div><div class="pmeta">${t.d ? '~' + dur(t.d) + ' · ' : ''}${esc(whenText(t))}${t.cost ? ' · ' + esc(t.cost) : ''}</div></div></div>`).join('')}</div>
      ${hasXY(p) ? `<a class="btn" style="align-self:flex-start" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(p.gq || p.lat + ',' + p.lng)}" target="_blank" rel="noopener">${svg('map', '', 18)}Open in Google Maps</a>` : ''}
      </div></form>`);
  };

  /* ---------------- custom event form ---------------- */
  let pickMap = null;
  const opt = (v, cur, label) => `<option value="${esc(v)}" ${v === cur ? 'selected' : ''}>${esc(label ?? v)}</option>`;
  const pills = (name, list, cur) => `<div class="pills" role="radiogroup">${list.map((v) => `<label><input type="radio" name="${name}" value="${esc(v)}" ${v === cur ? 'checked' : ''}><span>${TCOL[v] ? `<span class="dot" style="background:${TCOL[v]}"></span>` : ''}${esc(v)}</span></label>`).join('')}</div>`;
  const inp = (name, label, val, attrs = '', help = '') => `<div class="f"><label for="ev-${name}">${label}</label><input id="ev-${name}" name="${name}" ${attrs || 'type="text"'} value="${esc(val ?? '')}">${help ? `<div class="help">${help}</div>` : ''}</div>`;
  const eventForm = (tid) => {
    const t = tid ? thingById(tid) : null;
    const base = t && !isCustom(t);
    const v = t || { t: 'Do', d: 60 };
    const p = t ? placeById(t.p) : null;
    const plist = places().filter((x) => x.id !== 'anywhere').slice().sort((a, b) => a.name.localeCompare(b.name));
    const dayOpts = [opt('', '', 'Keep in Things to do for now')].concat(D.days.map((d) => opt(d.id, t ? '' : st.ui.day, d.long))).join('');
    const timing = v.fx ? 'Fixed time' : 'Flexible time';
    openDlg(`<form id="evForm" novalidate><header><div><h2>${t ? 'Edit details' : 'Add a custom event'}</h2><div class="muted small">${t ? esc(t.n) : 'It joins Things to do, grouped with anything else at the same place.'}</div></div>${closeBtn}</header>
      <div class="body">
        <div class="f"><label for="ev-n">Name <span class="req">*</span></label><input id="ev-n" name="n" type="text" required value="${esc(v.n || '')}" placeholder="e.g. Cupsleeve event, dinner with friends"></div>
        <div class="f"><span class="lbl">Type</span>${pills('t', TYPES, v.t)}</div>
        ${base ? `<div class="f"><span class="lbl">Place</span><div class="muted">${esc(p.name)} · ${esc(p.area)}</div></div>` : `
        <div class="f"><span class="lbl">Place <span class="req">*</span></span>
          <div class="placebox">
            ${pills('pmode', ['New place', 'Same place as one in my list'], t ? 'Same place as one in my list' : 'New place')}
            <div id="pExisting" ${t ? '' : 'hidden'}><select name="pid" id="ev-pid" aria-label="Place in my list">${plist.map((x) => opt(x.id, t ? t.p : '', x.name + ' · ' + x.area)).join('')}</select><div class="help">Things at the same place are grouped together in your list and in the day.</div></div>
            <div id="pNew" ${t ? 'hidden' : ''} class="placebox">
              <div class="grid2"><div class="f"><label for="ev-pname">Place name</label><input id="ev-pname" name="pname" type="text" placeholder="e.g. Riverside Point"></div>
              <div class="f"><label for="ev-parea">Area</label><input id="ev-parea" name="parea" type="text" placeholder="e.g. Clarke Quay"></div></div>
              <div class="f"><label for="ev-psearch">Find it</label><div style="display:flex;gap:8px"><input id="ev-psearch" type="text" placeholder="Search a name or address, or paste a Google Maps link"><button type="button" class="btn" id="pSearchBtn">Search</button></div>
                <div class="help">Search uses OpenStreetMap. Pasting a full Google Maps link reads its pin. You can also tap the map below to drop the pin.</div></div>
              <div class="results" id="pResults" hidden></div>
              <div class="pickmap" id="pickMap" aria-label="Map to place the pin"></div>
              <div class="grid2"><div class="f"><label for="ev-lat">Latitude</label><input id="ev-lat" name="lat" type="text" inputmode="decimal"></div><div class="f"><label for="ev-lng">Longitude</label><input id="ev-lng" name="lng" type="text" inputmode="decimal"></div></div>
            </div>
          </div></div>`}
        ${t ? '' : `<div class="grid2"><div class="f"><label for="ev-day">Day</label><select id="ev-day" name="day">${dayOpts}</select><div class="help">It goes where it fits best; drag it after.</div></div><div></div></div>`}
        <div class="f"><span class="lbl">Timing</span>${pills('timing', ['Flexible time', 'Fixed time'], timing)}</div>
        <div class="grid3">
          ${inp('fx', 'Starts at', v.fx || '', 'type="time"', 'For fixed-time events')}
          ${inp('d', 'Time needed (min)', v.d ?? 60, 'type="number" min="0" step="5"', 'e.g. 90 = 1h 30m')}
          ${inp('early', 'Arrive early (min)', v.early || '', 'type="number" min="0" step="5"')}
        </div>
        <div class="grid2">
          <label class="tog">Free<input type="checkbox" name="free" ${v.free || /^free/i.test(v.cost || '') ? 'checked' : ''}></label>
          <label class="tog">Weverse stamp rally site<input type="checkbox" name="stamp" ${v.stamp ? 'checked' : ''}></label>
          <label class="tog">Needs booking<input type="checkbox" name="needbook" ${v.book && v.book !== 'Skip' ? 'checked' : ''}></label>
          <div class="f"><label for="ev-book">Booking status</label><select id="ev-book" name="book">${['Not booked', 'Booked', 'Maybe', 'Skip'].map((s) => opt(s, v.book || 'Not booked')).join('')}</select></div>
        </div>
        ${inp('bookLink', 'Booking link', v.bookLink, 'type="url" placeholder="https://"')}
        <div class="f"><label for="ev-note">Notes</label><textarea id="ev-note" name="note" rows="3">${esc(v.note || '')}</textarea></div>
        <details class="more-d" ${t ? 'open' : ''}><summary>More details <span class="muted">Dates, hours, address, tickets, links, planning <span class="chev" style="display:inline-block">${svg('down', '', 18)}</span></span></summary>
          <div class="more-body">
            <div class="f"><span class="sec-t">Dates and hours</span></div>
            <div class="grid2">${inp('from', 'Available from', v.from, 'type="date" min="2026-11-01" max="2027-03-01"')}${inp('to', 'Available until', v.to, 'type="date" min="2026-11-01" max="2027-03-01"')}</div>
            ${inp('dates', 'Only on these days', (v.dates || []).join(', '), 'type="text" placeholder="e.g. 2026-12-19, 2026-12-20"', 'Leave empty if it runs every day in the date range.')}
            <div class="grid3">${inp('op', 'Opens', v.op && toMin(v.op) < 1440 ? v.op : '', 'type="time"')}${inp('cl', 'Closes', v.cl && toMin(v.cl) < 1440 ? v.cl : '', 'type="time"')}${inp('last', 'Last entry or order', v.last, 'type="text" placeholder="e.g. 9:30pm"')}</div>
            ${inp('hours', 'Different hours on some days', v.hours, 'type="text" placeholder="e.g. Weekends 11am–9pm"')}
            <div class="f"><span class="sec-t">Getting there</span></div>
            ${inp('addr', 'Full address', v.addr || (p && !base ? '' : ''), 'type="text"')}
            ${inp('where', 'Where inside', v.where, 'type="text" placeholder="e.g. Level 5, Cloud9 Piazza"')}
            <div class="grid2">${inp('mrt', 'Nearest MRT and exit', v.mrt, 'type="text" placeholder="e.g. Clarke Quay, Exit E"')}<div class="f"><label for="ev-mode">How you'll get there</label><select id="ev-mode" name="mode">${['', 'Walk', 'MRT or bus', 'Taxi or Grab'].map((s) => opt(s, v.mode || '', s || 'Decide later')).join('')}</select></div></div>
            ${inp('dirNote', 'Directions note', v.dirNote, 'type="text" placeholder="e.g. Use the river-side entrance"')}
            <div class="f"><span class="sec-t">Tickets and money</span></div>
            <div class="grid2">${inp('cost', 'Price', v.cost, 'type="text" placeholder="e.g. S$30 per person"')}${inp('tiers', 'Ticket types or tiers', v.tiers, 'type="text" placeholder="e.g. Standard S$30, lounge S$45"')}</div>
            <div class="grid2">${inp('ref', 'Booking reference', v.ref, 'type="text"', 'Saved in this browser. Share links include it, so leave it out if you share.')}${inp('bookOpens', 'Booking opens', v.bookOpens, 'type="text" placeholder="e.g. 10 Dec, 10am on Weverse"')}</div>
            <div class="f"><span class="sec-t">Links</span></div>
            <div class="grid2">${inp('web', 'Website', v.web, 'type="url" placeholder="https://"')}${inp('ig', 'Instagram or source post', v.ig, 'type="url" placeholder="https://www.instagram.com/p/…"')}</div>
            ${inp('phone', 'Phone', v.phone, 'type="tel" placeholder="+65"')}
            <div class="f"><span class="sec-t">Planning</span></div>
            <div class="f"><span class="lbl">Priority</span>${pills('priority', ['Must do', 'Nice to have', 'Backup'], v.priority || 'Nice to have')}</div>
            <div class="f"><span class="lbl">Who's going</span>${pills('who', ['Everyone', 'Just me', 'Some of us'], v.who || 'Everyone')}</div>
            <div class="grid2"><div class="f"><label for="ev-io">Indoor or outdoor</label><select id="ev-io" name="io">${['', 'Indoor (good rain plan)', 'Outdoor', 'Both'].map((s) => opt(s, v.io || '', s || 'Not sure')).join('')}</select></div>${inp('crowd', 'Crowd level', v.crowd, 'type="text" placeholder="e.g. Busy after 7pm"')}</div>
            ${inp('bring', 'What to bring or wear', v.bring, 'type="text" placeholder="e.g. Lightstick, power bank, cash"')}
            ${inp('tags', 'Tags', v.tags, 'type="text" placeholder="e.g. birthday, merch"', 'Comma separated. Search uses them.')}
          </div></details>
        <div class="warn" id="evErr" hidden>${svg('warn')}<span></span></div>
      </div>
      <footer><span class="muted small">Fields with <span class="req" style="color:var(--red)">*</span> are needed.</span><div class="btns">
        <button type="button" class="btn" data-close>Cancel</button>
        ${t ? `${base && st.edits[t.id] ? '<button type="button" class="btn" id="evRevert">Undo my edits</button>' : ''}<button type="submit" class="btn primary">Save</button>` : `<button type="submit" class="btn" value="lib">Save to Things to do</button><button type="submit" class="btn primary" value="day">Save and add to the day</button>`}
      </div></footer></form>`);
    const form = $('#evForm');
    const err = (m) => { const e = $('#evErr'); e.hidden = !m; if (m) { e.querySelector('span').textContent = m; e.scrollIntoView({ block: 'center' }); } };
    $$('input[name=pmode]', form).forEach((r) => (r.onchange = () => {
      const ex = form.pmode.value !== 'New place';
      $('#pExisting').hidden = !ex; $('#pNew').hidden = ex;
      if (!ex) setTimeout(() => pickMap && pickMap.invalidateSize(), 50);
    }));
    let pin = null;
    const setPin = (lat, lng, name, addr) => {
      $('#ev-lat').value = (+lat).toFixed(5); $('#ev-lng').value = (+lng).toFixed(5);
      if (name && !$('#ev-pname').value) $('#ev-pname').value = name;
      if (addr && !$('#ev-addr').value) $('#ev-addr').value = addr;
      if (pickMap) { if (pin) pin.setLatLng([lat, lng]); else pin = L.marker([lat, lng], { icon: L.divIcon({ className: '', html: '<div class="pin">+</div>', iconSize: [28, 28], iconAnchor: [14, 14] }) }).addTo(pickMap); pickMap.setView([lat, lng], 16); }
    };
    if (!base && $('#pickMap')) {
      if (pickMap) { pickMap.remove(); pickMap = null; }
      setTimeout(() => {
        pickMap = L.map('pickMap', { zoomControl: true, attributionControl: true }).setView([1.29, 103.85], 12);
        L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', { subdomains: 'abcd', maxZoom: 19, attribution: '&copy; OpenStreetMap &copy; CARTO' }).addTo(pickMap);
        pickMap.on('click', (e) => setPin(e.latlng.lat, e.latlng.lng));
      }, 60);
      const parseLink = (s) => {
        let m = /!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/.exec(s) || /@(-?\d+\.\d+),(-?\d+\.\d+)/.exec(s) || /[?&](?:q|query|ll|destination|center)=(-?\d+\.\d+)(?:,|%2C)\s*(-?\d+\.\d+)/.exec(s);
        if (!m) return null;
        const nm = /\/place\/([^/@]+)/.exec(s);
        return { lat: +m[1], lng: +m[2], name: nm ? decodeURIComponent(nm[1].replace(/\+/g, ' ')) : '' };
      };
      const search = () => {
        const q = $('#ev-psearch').value.trim(); if (!q) return;
        const res = $('#pResults');
        if (/^https?:\/\//.test(q)) {
          if (/goo\.gl|maps\.app/.test(q)) { res.hidden = false; res.innerHTML = '<div class="help" style="padding:10px 12px">Short links can\'t be read here. Open it, then copy the full link from the address bar, or search by name.</div>'; return; }
          const r = parseLink(q);
          if (r) { setPin(r.lat, r.lng, r.name); res.hidden = true; } else { res.hidden = false; res.innerHTML = '<div class="help" style="padding:10px 12px">No pin found in that link. Try searching by name.</div>'; }
          return;
        }
        res.hidden = false; res.innerHTML = '<div class="help" style="padding:10px 12px">Searching…</div>';
        fetch('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&countrycodes=sg&accept-language=en&q=' + encodeURIComponent(q))
          .then((r) => r.json()).then((list) => {
            if (!list.length) { res.innerHTML = '<div class="help" style="padding:10px 12px">No matches. Try a shorter name, paste a Google Maps link, or tap the map.</div>'; return; }
            res.innerHTML = list.map((x, i) => `<button type="button" data-i="${i}"><b>${esc(x.name || x.display_name.split(',')[0])}</b><br><span class="muted small">${esc(x.display_name)}</span></button>`).join('');
            $$('button', res).forEach((b) => (b.onclick = () => { const x = list[+b.dataset.i]; setPin(x.lat, x.lon, x.name || x.display_name.split(',')[0], x.display_name); res.hidden = true; }));
          }).catch(() => { res.innerHTML = '<div class="help" style="padding:10px 12px">Search is unavailable right now. Paste a Google Maps link or tap the map.</div>'; });
      };
      $('#pSearchBtn').onclick = search;
      $('#ev-psearch').onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); search(); } };
    }
    const rv = $('#evRevert');
    if (rv) rv.onclick = () => { commit(() => delete st.edits[t.id]); dlg.close(); toast('Back to the original details', true); };
    form.onsubmit = (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const g = (k) => (fd.get(k) || '').toString().trim();
      const name = g('n'); if (!name) return err('Give it a name.');
      const fixed = g('timing') === 'Fixed time';
      if (fixed && !g('fx')) return err('Add the start time, or switch to Flexible time.');
      const thing = {
        n: name, t: g('t') || 'Other', d: Math.max(0, parseInt(g('d') || '0', 10) || 0), fx: fixed ? g('fx') : undefined, early: g('early') || undefined,
        stamp: !!fd.get('stamp'), book: fd.get('needbook') ? g('book') : undefined, bookLink: g('bookLink') || undefined, note: g('note') || undefined,
        from: g('from') || undefined, to: g('to') || undefined, dates: g('dates') ? g('dates').split(/[,\s]+/).filter((x) => /^\d{4}-\d{2}-\d{2}$/.test(x)) : undefined,
        op: g('op') || undefined, cl: g('cl') || undefined, last: g('last') || undefined, hours: g('hours') || undefined, addr: g('addr') || undefined, where: g('where') || undefined,
        mrt: g('mrt') || undefined, mode: g('mode') || undefined, dirNote: g('dirNote') || undefined, cost: g('cost') || (fd.get('free') ? 'Free' : undefined), tiers: g('tiers') || undefined,
        ref: g('ref') || undefined, bookOpens: g('bookOpens') || undefined, web: g('web') || undefined, ig: g('ig') || undefined, phone: g('phone') || undefined,
        priority: g('priority') || undefined, who: g('who') || undefined, io: g('io') || undefined, crowd: g('crowd') || undefined, bring: g('bring') || undefined, tags: g('tags') || undefined,
      };
      if (thing.dates && !thing.dates.length) thing.dates = undefined;
      if (base) {
        commit(() => (st.edits[t.id] = Object.assign({}, st.edits[t.id] || {}, thing)));
        dlg.close(); toast('Details saved', true); return;
      }
      let pid;
      let newPlace = null;
      if (g('pmode') !== 'New place') pid = g('pid');
      else {
        const lat = parseFloat(g('lat')), lng = parseFloat(g('lng'));
        if (!isFinite(lat) || !isFinite(lng)) return err('Set the place: search for it, paste a Google Maps link, or tap the map.');
        if (lat < 1.1 || lat > 1.5 || lng < 103.5 || lng > 104.1) return err('That pin is outside Singapore. Check the place.');
        const pname = g('pname') || name;
        const near = places().find((x) => hasXY(x) && km(x, { lat, lng }) < 0.04);
        if (near) pid = near.id;
        else newPlace = { id: 'c_' + uid(), name: pname, area: g('parea') || '', lat, lng, list: thing.t, gq: g('addr') || `${lat},${lng}` };
      }
      const submitter = e.submitter ? e.submitter.value : 'lib';
      if (t) {
        commit(() => {
          const i = st.custom.things.findIndex((x) => x.id === t.id);
          if (newPlace) { st.custom.places.push(newPlace); pid = newPlace.id; }
          st.custom.things[i] = Object.assign({ id: t.id, p: pid || t.p, custom: true }, thing);
        });
        dlg.close(); toast('Saved', true); return;
      }
      const id = 'c_' + uid();
      const dayId = g('day');
      commit(() => {
        if (newPlace) { st.custom.places.push(newPlace); pid = newPlace.id; }
        st.custom.things.push(Object.assign({ id, p: pid, custom: true }, thing));
      });
      dlg.close();
      if (submitter === 'day' || dayId) addThings([id], dayId || st.ui.day);
      else toast('Added to Things to do', true);
    };
  };

  /* ---------------- share / export ---------------- */
  const b64u = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const unb64u = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
  const pack = async (obj) => {
    const txt = new TextEncoder().encode(JSON.stringify(obj));
    if (window.CompressionStream) {
      const cs = new Blob([txt]).stream().pipeThrough(new CompressionStream('deflate-raw'));
      const buf = new Uint8Array(await new Response(cs).arrayBuffer());
      let s = ''; for (let i = 0; i < buf.length; i += 8192) s += String.fromCharCode(...buf.subarray(i, i + 8192));
      return 'z' + btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    }
    return 'j' + b64u(txt);
  };
  const unpack = async (s) => {
    const kind = s[0], bytes = unb64u(s.slice(1));
    if (kind === 'z') { const ds = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw')); return JSON.parse(await new Response(ds).text()); }
    return JSON.parse(new TextDecoder().decode(bytes));
  };
  const planText = () => D.days.map((d) => {
    const c = compute(d.id);
    return `${d.long} — ${d.theme}\n` + c.rows.map((r) => `  ${fmt(r.start)}–${fmt(r.end)}  ${r.ths.length === 1 ? r.ths[0].n : r.place.name + ': ' + r.ths.map((t) => t.n).join(', ')}${r.ths.length === 1 && r.ths[0].n !== r.place.name ? ' (' + r.place.name + ')' : ''}`).join('\n');
  }).join('\n\n');
  const copy = async (text, ok) => { try { await navigator.clipboard.writeText(text); toast(ok); } catch (e) { openDlg(`<form method="dialog"><header><h2>Copy this</h2>${closeBtn}</header><div class="body"><textarea rows="10" style="width:100%" readonly>${esc(text)}</textarea></div></form>`); } };
  const menuAct = async (a) => {
    $('#menu').hidden = true; $('#menuBtn').setAttribute('aria-expanded', 'false');
    if (a === 'share') {
      const code = await pack({ plan: st.plan, custom: st.custom, edits: st.edits });
      copy(location.origin + location.pathname + '#s=' + code, 'Share link copied. Anyone who opens it gets a copy of this plan.');
    } else if (a === 'text') copy(planText(), 'Plan copied as text');
    else if (a === 'json') {
      const blob = new Blob([JSON.stringify({ app: 'sgbts', v: 1, plan: st.plan, custom: st.custom, edits: st.edits }, null, 2)], { type: 'application/json' });
      const a2 = document.createElement('a'); a2.href = URL.createObjectURL(blob); a2.download = 'singapore-bts-trip-plan.json'; document.body.appendChild(a2); a2.click(); a2.remove();
      setTimeout(() => URL.revokeObjectURL(a2.href), 2000);
    } else if (a === 'reset') {
      openDlg(`<form method="dialog" id="rsForm"><header><h2>Reset the plan?</h2>${closeBtn}</header><div class="body"><p style="margin:0">This puts all five days back to the original plan. Your custom events stay in Things to do, and Undo can bring your plan back.</p></div>
        <footer><div class="btns"><button type="button" class="btn" data-close>Cancel</button><button type="submit" class="btn primary" style="background:var(--red);border-color:var(--red)">Reset plan</button></div></footer></form>`);
      $('#rsForm').onsubmit = (e) => { e.preventDefault(); commit(() => { st.plan = fresh().plan; st.edits = {}; }); dlg.close(); toast('Plan reset', true); };
    }
  };
  const loadShared = async () => {
    const m = /#s=([A-Za-z0-9_-]+)/.exec(location.hash);
    if (!m) return;
    let data;
    try { data = await unpack(m[1]); } catch (e) { toast("That share link couldn't be read"); history.replaceState(null, '', location.pathname); return; }
    history.replaceState(null, '', location.pathname);
    if (!data || !data.plan) return;
    openDlg(`<form method="dialog" id="shForm"><header><h2>Open the shared plan?</h2>${closeBtn}</header><div class="body"><p style="margin:0">Someone shared their version of this trip plan. Opening it replaces the plan saved in this browser. Undo can bring yours back.</p></div>
      <footer><div class="btns"><button type="button" class="btn" data-close>Keep mine</button><button type="submit" class="btn primary">Open shared plan</button></div></footer></form>`);
    $('#shForm').onsubmit = (e) => { e.preventDefault(); commit(() => { st.plan = data.plan; st.custom = data.custom || { places: [], things: [] }; st.edits = data.edits || {}; }); dlg.close(); toast('Shared plan opened', true); };
  };

  /* ---------------- events ---------------- */
  const sheet = (open) => {
    $('#lib').classList.toggle('open', open);
    $('#scrim').hidden = !open;
    if (open) setTimeout(() => $('#q').focus({ preventScroll: true }), 250);
  };
  document.addEventListener('click', (e) => {
    const tg = e.target;
    const dayBtn = tg.closest('.day-tab');
    if (dayBtn) { st.ui.day = dayBtn.dataset.day; st.ui.gpart = 0; save(); render(); return; }
    const gpb = tg.closest('[data-gpart]'); if (gpb) { st.ui.gpart = +gpb.dataset.gpart; save(); renderGLinks(); return; }
    const f = tg.closest('[data-f]'); if (f) { st.ui.filter = f.dataset.f; save(); renderLib(); return; }
    const ex = tg.closest('[data-exp]'); if (ex) { st.ui.open[ex.dataset.exp] = !st.ui.open[ex.dataset.exp]; save(); renderLib(); return; }
    const ad = tg.closest('[data-add]'); if (ad) { addThings([ad.dataset.add], st.ui.day); return; }
    const ap = tg.closest('[data-addplace]'); if (ap) { addPlace(ap.dataset.addplace, st.ui.day); return; }
    const inf = tg.closest('[data-info]'); if (inf && inf.dataset.info) { showInfo(inf.dataset.info); return; }
    const pinf = tg.closest('[data-pinfo]'); if (pinf && pinf.dataset.pinfo) { showPlace(pinf.dataset.pinfo); return; }
    const stp = tg.closest('[data-step]');
    if (stp) { const [sid, dlt] = stp.dataset.step.split(':'); const f2 = findStop(sid); if (f2) commit(() => (f2.s.d = Math.max(0, (f2.s.d || 0) + +dlt)), { fit: false }); return; }
    const mn = tg.closest('[data-menu]'); if (mn) { stopMenu(mn, mn.dataset.menu); return; }
    const md = tg.closest('[data-mode]');
    if (md && md.closest('.leg-info')) {
      const f2 = findStop(md.dataset.mode); if (!f2) return;
      const r = lastRows.find((x) => x.s.id === f2.s.id);
      const cur = r && r.leg ? r.leg.mode : 'walk';
      const next = { walk: 'transit', transit: 'taxi', taxi: 'walk' }[cur] || 'walk';
      commit(() => (f2.s.go = next), { fit: false });
      return;
    }
    const rm = tg.closest('[data-rmthing]');
    if (rm) {
      const [sid, tid] = rm.dataset.rmthing.split(':'); const f2 = findStop(sid); if (!f2) return;
      const th = thingById(tid);
      commit(() => {
        f2.s.th = f2.s.th.filter((x) => x !== tid);
        if (th && !th.fx) f2.s.d = Math.max(15, (f2.s.d || 0) - (th.d || 0));
        if (!f2.s.th.length) st.plan[f2.day].stops.splice(f2.i, 1);
      }, { fit: false });
      toast('Removed from the stop', true); return;
    }
    if (pop && !tg.closest('.popmenu')) closePop();
    if (!tg.closest('#menu') && !tg.closest('#menuBtn')) { $('#menu').hidden = true; $('#menuBtn').setAttribute('aria-expanded', 'false'); }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closePop(); $('#menu').hidden = true; if ($('#lib').classList.contains('open')) sheet(false); } });
  $('#menuBtn').onclick = (e) => { e.stopPropagation(); const m = $('#menu'); m.hidden = !m.hidden; $('#menuBtn').setAttribute('aria-expanded', String(!m.hidden)); };
  $('#menu').onclick = (e) => { const b = e.target.closest('[data-act]'); if (b) menuAct(b.dataset.act); };
  $('#importFile').onchange = async (e) => {
    const file = e.target.files[0]; if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!data.plan) throw new Error('no plan');
      commit(() => { st.plan = data.plan; st.custom = data.custom || { places: [], things: [] }; st.edits = data.edits || {}; });
      toast('Backup restored', true);
    } catch (err) { toast("That file isn't a planner backup"); }
    e.target.value = ''; $('#menu').hidden = true;
  };
  $('#undo').onclick = undo;
  $('#q').addEventListener('input', (e) => { st.ui.q = e.target.value; renderLib(); });
  $('#onlyOpen').addEventListener('change', (e) => { st.ui.only = e.target.checked; save(); renderLib(); });
  $('#startTime').addEventListener('change', (e) => { const v = e.target.value; if (v) commit(() => (st.plan[st.ui.day].start = v), { fit: false }); });
  $('#addCustom').onclick = () => eventForm();
  $('#addStop').onclick = () => { if (window.matchMedia('(max-width: 980px)').matches) sheet(true); else { $('#q').focus(); $('#lib').scrollTo({ top: 0, behavior: 'smooth' }); } };
  $('#fab').onclick = () => sheet(true);
  $('#libClose').onclick = () => sheet(false);
  $('#scrim').onclick = () => sheet(false);
  $$('.map-top .seg button').forEach((b) => (b.onclick = () => setView(b.dataset.view)));
  $$('#travelSeg button').forEach((b) => (b.onclick = () => { st.ui.travel = b.dataset.mode; save(); renderGLinks(); }));
  $('#stops').addEventListener('mouseover', (e) => {
    const li = e.target.closest('.stop'); $$('.pin.hot').forEach((x) => x.classList.remove('hot'));
    if (li && markers[li.dataset.place]) { const el = markers[li.dataset.place].getElement(); if (el) el.querySelector('.pin').classList.add('hot'); }
  });
  $('#stops').addEventListener('mouseleave', () => $$('.pin.hot').forEach((x) => x.classList.remove('hot')));

  /* ---------------- start ---------------- */
  initMap();
  $('#q').value = st.ui.q || '';
  render();
  setView(st.ui.view || 'google');
  loadShared();
}
