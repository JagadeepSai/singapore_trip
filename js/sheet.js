/* Trip spreadsheet viewer: reads data/singapore-bts-trip.xlsx in the browser with SheetJS. */
(function () {
  'use strict';
  const FILE = 'data/singapore-bts-trip.xlsx';
  const ABS = new URL(FILE, location.href).href;
  const OFFICE_VIEW = 'https://view.officeapps.live.com/op/view.aspx?src=' + encodeURIComponent(ABS);
  const OFFICE_EMBED = 'https://view.officeapps.live.com/op/embed.aspx?src=' + encodeURIComponent(ABS);
  const LABELS = {
    'Not booked': 'orange', 'Booked': 'green', 'Maybe': 'blue', 'Skip': 'gray',
    'Your schedule': 'gray', 'Moved': 'orange', 'Added': 'purple', 'Option': 'blue'
  };
  const FILTER_COLS = ['Status', 'From', 'Type', 'Category'];
  const TITLE_COLS = ['What', 'Plan', 'Name', 'Google Maps list', 'Day'];
  const $ = (id) => document.getElementById(id);
  const store = {
    get(k) { try { return localStorage.getItem('sgsheet.' + k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem('sgsheet.' + k, v); } catch (e) { /* storage off */ } }
  };

  $('xlOnline').href = OFFICE_VIEW;
  $('xlOnline2').href = OFFICE_VIEW;

  let sheets = [];
  let cur = 0;
  let query = '';
  let filter = null; // {col, value}
  let view = store.get('view') === 'excel' ? 'excel' : 'clean';

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const linkify = (html) => html.replace(/(https?:\/\/[^\s<]+[^\s<.,;:)])/g, (u) => `<a href="${u}" target="_blank" rel="noopener">${u.replace(/^https?:\/\/(www\.)?/, '')}</a>`);
  function mark(html, terms) {
    if (!terms.length) return html;
    // only mark inside text, not inside tags
    return html.replace(/(^|>)([^<]+)/g, (m, a, text) => {
      let t = text;
      terms.forEach((q) => {
        const re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig');
        t = t.replace(re, '<mark>$1</mark>');
      });
      return a + t;
    });
  }

  function parseSheet(name, ws) {
    if (!ws['!ref']) return null;
    const rng = XLSX.utils.decode_range(ws['!ref']);
    const grid = [];
    for (let r = rng.s.r; r <= rng.e.r; r++) {
      const row = [];
      for (let c = rng.s.c; c <= rng.e.c; c++) {
        const cell = ws[XLSX.utils.encode_cell({ r, c })];
        if (!cell || cell.v === undefined || cell.v === null || cell.v === '') { row.push(null); continue; }
        row.push({ text: String(cell.w !== undefined ? cell.w : cell.v), link: cell.l && cell.l.Target ? cell.l.Target : null });
      }
      grid.push(row);
    }
    const filled = (row) => row.filter(Boolean).length;
    const h = grid.findIndex((row) => filled(row) >= 2);
    if (h < 0) return null;
    const intro = grid.slice(0, h).map((row) => row.find(Boolean)).filter(Boolean).map((c) => c.text);
    const rawHead = grid[h].map((c) => (c ? c.text : ''));
    // merge "Post", "Post 2", "Post 3"… into one column
    const groups = [];
    rawHead.forEach((t, i) => {
      const m = /^(.*?) \d+$/.exec(t);
      const base = m && rawHead.includes(m[1]) ? m[1] : null;
      if (base) groups[rawHead.indexOf(base)].push(i);
      else groups[i] = [i];
    });
    const cols = groups.map((g, i) => (g ? { name: rawHead[i], idx: g } : null)).filter(Boolean);
    const body = [];
    let prevBlank = false;
    for (let r = h + 1; r < grid.length; r++) {
      const row = grid[r];
      if (!filled(row)) { prevBlank = true; continue; }
      const cells = cols.map((col) => col.idx.map((i) => row[i]).filter(Boolean));
      body.push({ sub: prevBlank, cells });
      prevBlank = false;
    }
    // per-column width class from the data rows
    cols.forEach((col, ci) => {
      const lens = body.filter((r) => !r.sub).map((r) => r.cells[ci].map((c) => c.text).join(', ').length);
      const avg = lens.reduce((a, b) => a + b, 0) / Math.max(1, lens.length);
      const max = Math.max(0, ...lens);
      col.cls = avg > 55 ? 'wide' : avg > 20 ? 'mid' : max <= 16 ? 'narrow' : '';
      col.isLabel = body.some((r) => r.cells[ci].length && LABELS[r.cells[ci][0].text]);
    });
    const fi = cols.findIndex((c) => FILTER_COLS.includes(c.name));
    const ti = TITLE_COLS.map((t) => cols.findIndex((c) => c.name === t)).find((i) => i >= 0);
    return { name, intro, cols, body, filterCol: fi >= 0 ? fi : null, titleCol: ti === undefined ? 0 : ti };
  }

  function cellHtml(parts) {
    if (!parts.length) return '';
    if (parts.length === 1 && !parts[0].link && LABELS[parts[0].text]) {
      return `<span class="lab ${LABELS[parts[0].text]}">${esc(parts[0].text)}</span>`;
    }
    const html = parts.map((p) => (p.link
      ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.text)}</a>`
      : linkify(esc(p.text)).replace(/\n/g, '<br>'))).join(', ');
    return parts.length > 1 ? `<span class="links">${html}</span>` : html;
  }

  function renderTabs() {
    $('tabs').innerHTML = sheets.map((s, i) => {
      const n = s.body.filter((r) => !r.sub).length;
      return `<button type="button" class="day-tab sheet-tab" data-i="${i}" aria-current="${i === cur}">${esc(s.name)}<small>${n} rows</small></button>`;
    }).join('');
    const btn = $('tabs').querySelector('[aria-current=true]');
    if (btn && btn.scrollIntoView) btn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  function renderFilters(s) {
    const box = $('sfilters');
    if (s.filterCol === null) { box.innerHTML = ''; return; }
    const counts = new Map();
    s.body.forEach((r) => {
      if (r.sub) return;
      const v = r.cells[s.filterCol][0];
      if (v) counts.set(v.text, (counts.get(v.text) || 0) + 1);
    });
    const total = [...counts.values()].reduce((a, b) => a + b, 0);
    const chip = (val, n) => `<button type="button" class="chip-btn" data-v="${esc(val)}" aria-pressed="${(filter ? filter.value : '') === val}">${val === '' ? 'All' : esc(val)} <span class="n">${n}</span></button>`;
    box.innerHTML = chip('', total) + [...counts.entries()].map(([v, n]) => chip(v, n)).join('');
  }

  function renderTable() {
    const s = sheets[cur];
    $('intro').innerHTML = s.intro.map((t) => `<p>${linkify(esc(t))}</p>`).join('');
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    let total = 0;
    let pendingSub = null;
    let labels = s.cols.map((c) => c.name);
    const rows = [];
    s.body.forEach((r) => {
      if (r.sub) {
        pendingSub = r;
        labels = r.cells.map((cs, ci) => (cs.length ? cs.map((c) => c.text).join(', ') : s.cols[ci].name));
        return;
      }
      total++;
      if (filter && s.filterCol !== null) {
        const v = r.cells[s.filterCol][0];
        if (!v || v.text !== filter.value) return;
      }
      const hay = r.cells.map((cs) => cs.map((c) => c.text).join(' ')).join(' ').toLowerCase();
      if (terms.some((t) => !hay.includes(t))) return;
      if (pendingSub) {
        rows.push(`<tr class="sub">${pendingSub.cells.map((cs) => `<th scope="col">${esc(cs.map((c) => c.text).join(', '))}</th>`).join('')}</tr>`);
        pendingSub = null;
      }
      shown++;
      rows.push('<tr>' + r.cells.map((cs, ci) => {
        const col = s.cols[ci];
        const cls = [col.cls, ci === s.titleCol ? 'title' : '', col.isLabel ? 'lab-cell' : '', cs.length ? '' : 'empty'].filter(Boolean).join(' ');
        return `<td class="${cls}" data-label="${esc(labels[ci])}">${cs.length ? mark(cellHtml(cs), terms) : '<span aria-hidden="true">–</span>'}</td>`;
      }).join('') + '</tr>');
    });
    const head = '<thead><tr>' + s.cols.map((c) => `<th scope="col">${esc(c.name)}</th>`).join('') + '</tr></thead>';
    $('scroll').innerHTML = shown
      ? `<table class="xs">${head}<tbody>${rows.join('')}</tbody></table>`
      : '<div class="loading">Nothing matches. Clear the search or pick another filter.</div>';
    $('scroll').scrollTop = 0;
    $('count').textContent = shown === total ? `${total} rows` : `Showing ${shown} of ${total} rows`;
  }

  function select(i, keepHash) {
    cur = Math.max(0, Math.min(sheets.length - 1, i));
    filter = null;
    $('sq').value = query = '';
    renderTabs();
    renderFilters(sheets[cur]);
    renderTable();
    store.set('tab', sheets[cur].name);
    if (!keepHash) history.replaceState(null, '', '#' + encodeURIComponent(sheets[cur].name));
  }

  function setView(v) {
    view = v;
    store.set('view', v);
    document.querySelectorAll('.view-seg button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === v)));
    const excel = v === 'excel';
    $('excelBox').hidden = !excel;
    ['scroll', 'intro', 'count'].forEach((id) => { $(id).hidden = excel; });
    $('sq').closest('.search').hidden = excel;
    $('sfilters').hidden = excel;
    $('tabs').style.visibility = excel ? 'hidden' : '';
    if (excel && !$('excelFrame').src) $('excelFrame').src = OFFICE_EMBED;
  }

  $('tabs').addEventListener('click', (e) => {
    const b = e.target.closest('.sheet-tab');
    if (b) select(+b.dataset.i);
  });
  $('sfilters').addEventListener('click', (e) => {
    const b = e.target.closest('.chip-btn');
    if (!b) return;
    const s = sheets[cur];
    filter = b.dataset.v ? { col: s.filterCol, value: b.dataset.v } : null;
    renderFilters(s);
    renderTable();
  });
  let t;
  $('sq').addEventListener('input', (e) => {
    clearTimeout(t);
    t = setTimeout(() => { query = e.target.value.trim(); renderTable(); }, 120);
  });
  document.querySelector('.view-seg').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) setView(b.dataset.v);
  });
  window.addEventListener('hashchange', () => {
    const i = sheets.findIndex((s) => s.name === decodeURIComponent(location.hash.slice(1)));
    if (i >= 0 && i !== cur) select(i, true);
  });

  fetch(FILE, { cache: 'no-cache' })
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); })
    .then((buf) => {
      const wb = XLSX.read(buf, { type: 'array' });
      sheets = wb.SheetNames.map((n) => parseSheet(n, wb.Sheets[n])).filter(Boolean);
      if (!sheets.length) throw new Error('empty');
      const d = wb.Props && wb.Props.ModifiedDate;
      if (d) $('updated').textContent = 'updated ' + new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
      const want = decodeURIComponent(location.hash.slice(1)) || store.get('tab');
      const i = sheets.findIndex((s) => s.name === want);
      select(i >= 0 ? i : 0, !location.hash && i < 0);
      setView(view);
    })
    .catch(() => {
      $('scroll').innerHTML = `<div class="sheet-error">The spreadsheet couldn't load here. <a href="${FILE}" download>Download the .xlsx</a> or <a href="${OFFICE_VIEW}" target="_blank" rel="noopener">open it in Excel Online</a>.</div>`;
    });
})();
