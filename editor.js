/* Block editor: the owner builds the page where it stands. Text is typed in place, blocks are added with + or "/",
   each block has a small toolbar (모양, 나란히, 위·아래, 복제, 삭제, 설정). Everything saves by itself; 되돌리기 undoes. */
(() => {
'use strict';
const PF = window.PF; if (!PF || !window.RSForm || !window.RB) return;
const {ic, esc} = RS, F = RSForm, h = F.h, CAT = RB.CAT;
const $ = s => document.querySelector(s);
const arr = v => Array.isArray(v) ? v : [];
const clone = v => v == null ? v : JSON.parse(JSON.stringify(v));
const mobile = () => innerWidth <= 700;
const EN = RS.EN;

/* ---------- document access ---------- */
const D = () => { const f = PF.full; return EN ? f.en : f.ko; };
const page = () => RB.pageById(D(), PF.view) || D().pages[0];
const find = id => { const bl = page().blocks; const i = bl.findIndex(b => b.id === id); return i < 0 ? null : {b: bl[i], i, list: bl}; };
const getP = (o, path) => String(path).split('.').reduce((a, k) => (a == null ? a : a[k]), o);
const setP = (o, path, v) => { const ks = String(path).split('.'); const last = ks.pop(); const t = ks.reduce((a, k, n) => (a[k] == null ? (a[k] = /^\d+$/.test(ks[n + 1] || last) ? [] : {}) : a[k]), o); t[last] = v; };
const parentOf = path => { const ks = String(path).split('.'); const i = +ks.pop(); return {key: ks.join('.'), i}; };

/* ---------- undo / redo ---------- */
let hist = [], fut = [], textSnapT = null;
const snap = () => { hist.push(JSON.stringify(PF.full)); if (hist.length > 80) hist.shift(); fut = []; drawBar(); };
const textSnap = () => { if (!textSnapT) snap(); clearTimeout(textSnapT); textSnapT = setTimeout(() => { textSnapT = null; }, 900); };
const undo = () => { if (!hist.length) return; fut.push(JSON.stringify(PF.full)); PF.full = JSON.parse(hist.pop()); textSnapT = null; PF.redraw(); queueSave(); drawBar(); };
const redo = () => { if (!fut.length) return; hist.push(JSON.stringify(PF.full)); PF.full = JSON.parse(fut.pop()); PF.redraw(); queueSave(); drawBar(); };

/* ---------- saving by itself ---------- */
let saveT = null, saving = Promise.resolve(), status = 'saved';
const terms = () => [...new Set(['ko', 'en'].flatMap(l => RB.allBlocks(PF.full[l] || {}).filter(b => b.t === 'tags').flatMap(b => arr(b.items))).filter(Boolean))];
const doSave = async () => {
  saveT = null; status = 'saving'; drawBar();
  const doc = {ko: PF.full.ko, en: PF.full.en || {}};
  saving = saving.then(async () => {
    await RS.saveResume(PF.me, doc);
    const t = terms(); if (t.length) { try { await RS.sb.rpc('add_terms', {terms: t}); F.addTermsLocal(t); } catch {} }
  });
  try { await saving; PF.updated = new Date().toISOString(); status = saveT ? 'dirty' : 'saved'; }
  catch (x) { status = 'error'; saving = Promise.resolve(); RS.toast('저장하지 못했어요: ' + RS.errMsg(x)); }
  drawBar();
};
const queueSave = () => { status = 'dirty'; drawBar(); clearTimeout(saveT); saveT = setTimeout(doSave, 900); };
const flush = async () => { if (saveT) { clearTimeout(saveT); await doSave(); } else await saving.catch(() => {}); };
addEventListener('beforeunload', e => { if (PF.editing && (saveT || status === 'saving')) { e.preventDefault(); e.returnValue = ''; } });
const changed = (redraw = true) => { if (redraw) PF.redraw(); queueSave(); };

/* ---------- top bar: status, undo, redo (inside the normal bar, no extra bar) ---------- */
const barBox = h('span', {class: 'ed-bar', hidden: true});
const drawBar = () => {
  if (!PF.editing) { barBox.hidden = true; return; }
  barBox.hidden = false;
  const st = {saved: '저장됨', saving: '저장 중…', dirty: '고치는 중', error: '저장 안 됨 · 다시 시도'}[status];
  barBox.innerHTML = `<span class="ed-st ${status}">${esc(st)}</span><button type="button" class="ib" data-undo title="되돌리기 (Ctrl+Z)" aria-label="되돌리기"${hist.length ? '' : ' disabled'}>${ic('undo')}</button><button type="button" class="ib" data-redo title="다시 하기 (Ctrl+Shift+Z)" aria-label="다시 하기"${fut.length ? '' : ' disabled'}>${ic('redo')}</button>`;
};
barBox.addEventListener('click', e => { if (e.target.closest('[data-undo]')) undo(); else if (e.target.closest('[data-redo]')) redo(); else if (e.target.closest('.ed-st.error')) doSave(); });

/* ---------- text typed in place ---------- */
const toText = el => {
  let out = '';
  const walk = n => n.childNodes.forEach(c => {
    if (c.nodeType === 3) { out += c.nodeValue; return; }
    if (c.nodeType !== 1) return;
    const t = c.tagName;
    if (t === 'BR') { out += '\n'; return; }
    if (t === 'B' || t === 'STRONG') { const s = out; out = ''; walk(c); const inner = out; out = s + (inner.trim() ? `**${inner}**` : inner); return; }
    if ((t === 'DIV' || t === 'P') && out && !out.endsWith('\n')) out += '\n';
    walk(c);
  });
  walk(el);
  return out.replace(/\u00a0/g, ' ').replace(/\*\*\*\*/g, '').replace(/\n+$/, '');
};
const MULTI = /(^|\.)(text|intro|body|lead|cap|sub|fine)$/;
const caretToEnd = el => { el.focus(); const r = document.createRange(); r.selectNodeContents(el); r.collapse(false); const s = getSelection(); s.removeAllRanges(); s.addRange(r); };
const textAfterCaret = el => { const s = getSelection(); if (!s.rangeCount) return ''; const r = s.getRangeAt(0).cloneRange(); const all = document.createRange(); all.selectNodeContents(el); all.setStart(r.endContainer, r.endOffset); const frag = all.cloneContents(); const d = document.createElement('div'); d.append(frag); return toText(d); };
const focusK = (bid, path, end = true) => requestAnimationFrame(() => { const el = document.querySelector(`#doc [data-b="${bid}"] [data-k="${CSS.escape(path)}"]`); if (el) { if (end) caretToEnd(el); else el.focus(); } });
const focusFirst = bid => requestAnimationFrame(() => { const el = document.querySelector(`#doc [data-b="${bid}"] [data-k]`); if (el) caretToEnd(el); });

/* ---------- blocks: add, move, copy, delete ---------- */
const newBlock = t => ({id: RB.uid(), t, ...clone(CAT[t].make())});
const insertAt = (idx, t, opts = {}) => {
  snap(); const b = newBlock(t); Object.assign(b, opts); page().blocks.splice(idx, 0, b);
  sel = b.id; changed(); focusFirst(b.id);
  if (t === 'image') setTimeout(() => pickInto(b.id, 'src'), 50);
  if (t === 'gallery') setTimeout(() => addImage(b.id, 'imgs'), 50);
  if (t === 'projects') setTimeout(() => openSettings(b.id), 50);
  if (t === 'contact' || t === 'link') setTimeout(() => openSettings(b.id), 50);
  return b;
};
const move = (id, dir) => { const f = find(id); if (!f) return; const j = f.i + dir; if (j < 0 || j >= f.list.length) return; snap(); const [b] = f.list.splice(f.i, 1); f.list.splice(j, 0, b); if (f.i === 0 || j === 0) f.list[0].side = false; changed(); scrollToSel(); };
const dup = id => { const f = find(id); if (!f) return; snap(); const c = clone(f.b); c.id = RB.uid(); c.side = false; f.list.splice(f.i + 1, 0, c); sel = c.id; changed(); RS.toast('복제했어요'); };
const del = id => { const f = find(id); if (!f) return; snap(); f.list.splice(f.i, 1); if (f.list[f.i] && f.i === 0) f.list[0].side = false; sel = null; changed(); RS.toast('지웠어요 · 되돌리기로 살릴 수 있어요'); };
const toggleSide = id => { const f = find(id); if (!f) return; if (!f.i && !f.b.side) { RS.toast('맨 위 블록은 나란히 놓을 블록이 없어요'); return; } snap(); f.b.side = !f.b.side; changed(); RS.toast(f.b.side ? '앞 블록 옆에 나란히 놓았어요' : '한 줄을 다 쓰게 했어요'); };

/* items inside a block */
const emptyLike = v => Array.isArray(v) ? [] : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, typeof x === 'string' ? '' : typeof x === 'boolean' ? false : Array.isArray(x) ? [] : x])) : '';
const addItem = (bid, key) => {
  const f = find(bid); if (!f) return; snap();
  let list = getP(f.b, key); if (!Array.isArray(list)) { list = []; setP(f.b, key, list); }
  let item;
  if (f.b.t === 'table' && key === 'rows') item = Array.from({length: Math.max(1, ...f.b.rows.map(r => arr(r).length))}, () => '');
  else if (key === 'tabs') item = {name: '', items: [{title: '', body: ''}]};
  else if (list.length) item = emptyLike(list[list.length - 1]);
  else item = /lines$|^items$/.test(key) && ['list', 'tags'].includes(f.b.t) || /lines$/.test(key) ? '' : {title: '', body: ''};
  if (f.b.t === 'timeline' && key === 'items') item = {when: '', title: '', sub: '', lines: []};
  if (f.b.t === 'stats' && !list.length) item = {v: '', l: ''};
  list.push(item);
  if (key === 'tabs') PF.tab[bid] = list.length - 1;
  changed();
  const n = list.length - 1;
  requestAnimationFrame(() => {
    const el = typeof item === 'string' ? document.querySelector(`#doc [data-b="${bid}"] [data-k="${CSS.escape(key + '.' + n)}"]`)
      : document.querySelector(`#doc [data-b="${bid}"] [data-k^="${CSS.escape(key === 'tabs' ? `tabs.${n}` : key + '.' + n)}."]`);
    if (el) caretToEnd(el);
  });
};
const delItem = (bid, path) => { const f = find(bid); if (!f) return; const {key, i} = parentOf(path); const list = getP(f.b, key); if (!Array.isArray(list)) return; snap(); list.splice(i, 1); if (key === 'tabs') PF.tab[bid] = 0; changed(); };
const pickInto = (bid, path) => {
  if (!PF.me) return;
  F.setContext({me: PF.me});
  F.pickImage(url => { const f = find(bid); if (!f) return; snap(); setP(f.b, path, url); changed(); RS.toast('이미지를 넣었어요'); }, 1600);
};
const addImage = (bid, key) => {
  F.setContext({me: PF.me});
  F.pickImage(url => { const f = find(bid); if (!f) return; snap(); const l = getP(f.b, key) || []; l.push({src: url, cap: ''}); setP(f.b, key, l); changed(); }, 1600);
};

/* ---------- block picker (+ line, "/" in an empty line) ---------- */
const picker = h('div', {class: 'ed-picker', hidden: true, role: 'dialog', 'aria-label': '블록 고르기'});
document.body.append(picker);
const MINI = {heading: '<i class="m-h"></i>', text: '<i class="m-l"></i><i class="m-l"></i><i class="m-l s"></i>', list: '<i class="m-l d"></i><i class="m-l d"></i><i class="m-l d"></i>', quote: '<i class="m-q"></i><i class="m-l"></i>',
  cards: '<i class="m-c"></i><i class="m-c"></i><i class="m-c"></i>', stats: '<b class="m-n">12 · 18%</b>', bars: '<i class="m-b" style="width:80%"></i><i class="m-b" style="width:55%"></i><i class="m-b" style="width:35%"></i>',
  steps: '<i class="m-c"></i>›<i class="m-c"></i>›<i class="m-c"></i>', table: '<i class="m-t"></i>', timeline: '<i class="m-l s"></i><i class="m-l"></i>', callout: '<i class="m-dk"></i>', divider: '<i class="m-hr"></i>', tabs: '<i class="m-tab"></i><i class="m-l"></i>',
  image: '<i class="m-img"></i>', gallery: '<i class="m-img s"></i><i class="m-img s"></i><i class="m-img s"></i>', link: '<b class="m-btn">▶</b>', projects: '<i class="m-img s"></i><i class="m-l"></i>',
  profile: '<i class="m-img p"></i><i class="m-l"></i>', cover: '<i class="m-dk big"></i>', tags: '<i class="m-tag"></i><i class="m-tag"></i><i class="m-tag"></i>', contact: '<b class="m-n">☎ @</b>'};
let pickCb = null;
const openPicker = (anchor, onPick, q = '') => {
  pickCb = onPick;
  picker.innerHTML = `<input class="ed-pq" placeholder="블록 찾기 (예: 표, 이미지, 단계)" autocomplete="off"><div class="ed-pl"></div>`;
  const inp = picker.querySelector('input'), list = picker.querySelector('.ed-pl');
  const drawList = () => {
    const s = inp.value.trim().toLowerCase();
    const hit = Object.entries(CAT).filter(([k, c]) => !s || c.name.toLowerCase().includes(s) || c.kw.toLowerCase().includes(s) || k.includes(s));
    list.innerHTML = RB.GROUPS.map(g => { const its = hit.filter(([, c]) => c.grp === g); return its.length ? `<p class="ed-pg">${esc(g)}</p><div class="ed-pgr">${its.map(([k, c]) => `<button type="button" data-pick="${k}"><span class="mini">${MINI[k] || ''}</span><span>${esc(c.name)}</span></button>`).join('')}</div>` : ''; }).join('') || '<p class="ed-hint">찾는 블록이 없어요</p>';
    const score = ([k, c]) => (c.name.toLowerCase() === s ? 0 : c.name.toLowerCase().startsWith(s) ? 1 : c.name.toLowerCase().includes(s) ? 2 : 3);
    const best = s && hit.length ? hit.slice().sort((a, b) => score(a) - score(b))[0][0] : null;
    const f = best ? list.querySelector(`[data-pick="${best}"]`) : list.querySelector('[data-pick]'); if (f) f.classList.add('on');
  };
  inp.value = q; drawList();
  inp.addEventListener('input', drawList);
  inp.addEventListener('keydown', e => {
    const bs = [...list.querySelectorAll('[data-pick]')]; let i = bs.findIndex(b => b.classList.contains('on'));
    if (e.key === 'Enter') { e.preventDefault(); if (bs[i]) pick(bs[i].dataset.pick); }
    else if (e.key === 'Escape') closePicker();
    else if (['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'].includes(e.key)) { e.preventDefault(); i = Math.max(0, Math.min(bs.length - 1, i + (/Down|Right/.test(e.key) ? 1 : -1))); bs.forEach((b, n) => b.classList.toggle('on', n === i)); bs[i] && bs[i].scrollIntoView({block: 'nearest'}); }
  });
  picker.hidden = false;
  if (mobile()) { picker.classList.add('sheetish'); picker.style.cssText = ''; }
  else {
    picker.classList.remove('sheetish');
    const r = anchor.getBoundingClientRect(); const w = Math.min(560, innerWidth - 24);
    let top = r.bottom + scrollY + 6; const left = Math.max(12, Math.min(innerWidth - w - 12, r.left + r.width / 2 - w / 2));
    picker.style.cssText = `left:${left}px;top:${top}px;width:${w}px`;
    const ph = picker.offsetHeight; if (r.bottom + ph + 12 > innerHeight && r.top - ph - 6 > 0) picker.style.top = `${r.top + scrollY - ph - 6}px`;
  }
  inp.focus();
};
const pick = t => { const cb = pickCb; closePicker(); if (cb) cb(t); };
const closePicker = () => { picker.hidden = true; pickCb = null; };
picker.addEventListener('click', e => { const b = e.target.closest('[data-pick]'); if (b) pick(b.dataset.pick); });
document.addEventListener('mousedown', e => { if (!picker.hidden && !picker.contains(e.target) && !e.target.closest('[data-ins],.ed-tail,[data-tbadd]')) closePicker(); if (!pop.hidden && !pop.contains(e.target) && !e.target.closest('[data-tb="shape"]')) pop.hidden = true; }, true);

/* ---------- block toolbar ---------- */
let sel = null;
const tb = h('div', {class: 'ed-tb', role: 'toolbar', 'aria-label': '블록 도구'});
const SETTINGS = {profile: 1, image: 1, link: 1, projects: 1, contact: 1, timeline: 1, bars: 1, heading: 1, table: 1, gallery: 0};
const drawTb = () => {
  tb.remove(); document.querySelectorAll('#doc .blk.sel').forEach(e => e.classList.remove('sel'));
  if (!sel) { document.body.classList.remove('ed-hassel'); return; }
  const el = document.querySelector(`#doc .blk[data-b="${sel}"]`); const f = find(sel);
  if (!el || !f) { sel = null; document.body.classList.remove('ed-hassel'); return; }
  el.classList.add('sel'); document.body.classList.add('ed-hassel');
  const c = CAT[f.b.t]; const hasShape = !!c.looks;
  /* the layout is fixed (same as the owner's resume): only settings, and removing an extra 내용 묶음 on a project page */
  const set = SETTINGS[f.b.t] && f.b.t !== 'heading' && f.b.t !== 'projects' || (f.b.t === 'projects');
  const grp = secOf(f);
  if (!set && !grp) { tb.remove(); return; }
  tb.innerHTML = `<span class="ed-tbn">${esc(grp ? '내용 묶음' : c.name)}</span>`
    + (set ? `<button type="button" data-tb="set" title="설정">${ic('gear')}<span>설정</span></button>` : '')
    + (grp ? `<button type="button" data-tb="delsec" class="red" title="이 묶음 지우기">${ic('trash')}<span>묶음 지우기</span></button>` : '');
  if (mobile()) document.body.append(tb); else el.append(tb);
};
const scrollToSel = () => requestAnimationFrame(() => { const el = document.querySelector(`#doc .blk[data-b="${sel}"]`); if (el) el.scrollIntoView({block: 'nearest', behavior: 'smooth'}); });
tb.addEventListener('mousedown', e => e.preventDefault());
tb.addEventListener('click', e => {
  const b = e.target.closest('[data-tb]'); if (!b || !sel) return; const id = sel; const a = b.dataset.tb;
  if (a === 'add') { const f = find(id); openPicker(b, t => insertAt(f.i + 1, t)); }
  else if (a === 'shape') openShape(id, b);
  else if (a === 'set') openSettings(id);
  else if (a === 'side') toggleSide(id);
  else if (a === 'up') move(id, -1);
  else if (a === 'down') move(id, 1);
  else if (a === 'dup') dup(id);
  else if (a === 'del') del(id);
  else if (a === 'delsec') delSec(id);
});
/* 내용 묶음 on a project page = a small heading + its list */
const secOf = f => { if (page().id === 'home') return null; const L = f.list; let i = f.i;
  if (f.b.t === 'list') i--; const hd = L[i]; if (!hd || hd.t !== 'heading' || hd.fixed || (hd.size || 'big') !== 'small') return null;
  return L[i + 1] && L[i + 1].t === 'list' ? {i, n: 2} : {i, n: 1}; };
const delSec = id => { const f = find(id); const g = f && secOf(f); if (!g) return; snap(); f.list.splice(g.i, g.n); sel = null; changed(); RS.toast('묶음을 지웠어요 · 되돌리기로 살릴 수 있어요'); };
const addSec = () => { const L = page().blocks; snap(); let at = L.findIndex(b => b.t === 'heading' && b.fixed); if (at < 0) at = L.findIndex(b => b.t === 'tags' || b.t === 'callout'); if (at < 0) at = L.length;
  const hd = {...newBlock('heading'), text: '', size: 'small'}; L.splice(at, 0, hd, {...newBlock('list'), items: ['']}); sel = hd.id; changed(); focusK(hd.id, 'text'); };

/* ---------- shape popover: 배치 · 배경 · 번호 ---------- */
const pop = h('div', {class: 'ed-pop', hidden: true});
document.body.append(pop);
const LOOKNAME = {lay: '배치', bg: '배경', num: '번호', size: '크기', style: '보이는 방식'};
const ICONS = ['brief', 'star', 'folder', 'target', 'code', 'user', 'home', 'play', 'mail', 'img', 'file', 'right'];
const lookOf = (b, k) => k === 'size' ? (b.size || 'big') : ((b.look && b.look[k]) || (k === 'lay' && b.lay) || (k === 'style' && b.style) || '');
const openShape = (id, anchor) => {
  const f = find(id); if (!f) return; const c = CAT[f.b.t];
  const defs = {lay: c.looks.lay && c.looks.lay[0][0], bg: f.b.t === 'callout' || f.b.t === 'cover' ? 'dark' : 'white', num: f.b.t === 'cards' && lookOf(f.b, 'lay') === 'list' ? 'none' : 'num', size: 'big', style: 'button'};
  pop.innerHTML = Object.entries(c.looks).map(([k, opts]) => `<p class="ed-pg">${esc(LOOKNAME[k] || k)}</p><div class="ed-chips">${opts.map(([v, n]) => `<button type="button" data-look="${k}" data-v="${esc(v)}" class="${(lookOf(f.b, k) || defs[k]) === v ? 'on' : ''}">${esc(n)}</button>`).join('')}</div>`).join('')
    + (f.b.t === 'heading' && (f.b.size || 'big') === 'big' ? `<p class="ed-pg">메뉴 아이콘</p><div class="ed-chips ic">${ICONS.map(n => `<button type="button" data-icon="${n}" class="${(f.b.icon || 'right') === n ? 'on' : ''}" aria-label="${n}">${ic(n)}</button>`).join('')}</div>` : '')
    + '<p class="ed-hint">내용은 그대로 두고 모양만 바뀌어요.</p>';
  pop.dataset.id = id; pop.hidden = false;
  if (mobile()) { pop.classList.add('sheetish'); pop.style.cssText = ''; }
  else { pop.classList.remove('sheetish'); const r = anchor.getBoundingClientRect(); pop.style.cssText = `left:${Math.max(12, Math.min(innerWidth - 372, r.left))}px;top:${r.bottom + scrollY + 6}px`; }
};
pop.addEventListener('click', e => {
  const f = find(pop.dataset.id); if (!f) return;
  const lk = e.target.closest('[data-look]'); const icn = e.target.closest('[data-icon]');
  if (lk) { snap(); const k = lk.dataset.look, v = lk.dataset.v; if (k === 'size') f.b.size = v; else { f.b.look = {...(f.b.look || {}), [k]: v}; if (k === 'lay') delete f.b.lay; if (k === 'style') delete f.b.style; } changed(); }
  else if (icn) { snap(); f.b.icon = icn.dataset.icon; changed(); }
  else return;
  const anchor = document.querySelector('.ed-tb [data-tb="shape"]'); if (anchor) openShape(f.b.id, anchor); else pop.hidden = true;
});

/* ---------- settings panel (only what cannot be typed on the page) ---------- */
const panel = h('aside', {class: 'ed-panel', hidden: true, 'aria-label': '설정'});
document.body.append(panel);
const closePanel = () => { panel.hidden = true; document.body.classList.remove('ed-panel-open'); };
const pageOpts = () => [['', '없음'], ...D().pages.filter(p => p.id !== 'home').map(p => [p.id, p.title || '(이름 없는 페이지)'])];
let panelT = null;
const panelChanged = () => { clearTimeout(panelT); panelT = setTimeout(() => changed(), 250); };
const openPanel = (title, build) => {
  snap();
  panel.innerHTML = '';
  F.setContext({me: PF.me, onDirty: panelChanged, projects: () => []});
  const body = h('div', {class: 'ed-body'});
  panel.append(h('div', {class: 'ed-head'}, h('b', {}, title), h('button', {type: 'button', class: 'ib sheet-x2', 'aria-label': '닫기', html: ic('x'), onclick: closePanel})), body,
    h('div', {class: 'ed-foot'}, h('span', {class: 'ed-hint'}, '고치는 대로 저장돼요'), h('span', {class: 'sp'}), h('button', {type: 'button', class: 'btn pri', onclick: closePanel}, '완료')));
  build(body);
  panel.hidden = false; document.body.classList.add('ed-panel-open');
};
const fields = (body, obj, list) => { const g = h('div', {class: 'grid2'}); list.forEach(fs => g.append(F.build(fs, () => obj[fs.k], v => { obj[fs.k] = v; }))); body.append(g); };
const demoBox = body => {
  const st = h('span', {class: 'hint'}); const live = PF.demo;
  body.append(h('div', {class: 'demo-box'}, h('b', {}, '내 데모 (선택)'),
    h('p', {class: 'hint'}, live ? `지금 공개된 데모: ${live.title || live.url}` : '직접 만든 데모가 있으면 파일을 올려 주세요. 관리자가 확인한 뒤 공개해요.'),
    h('div', {class: 'row2'}, h('button', {type: 'button', class: 'btn sm', onclick: () => uploadDemo(st)}, live ? '새 데모 파일 올리기' : '데모 파일 올리기'), st)));
  (async () => { try { const {data} = await RS.sb.from('demo_requests').select('file_name,status,created_at').eq('user_id', PF.me.id).eq('status', 'pending').order('created_at', {ascending: false}).limit(1); if (data && data[0]) st.textContent = `관리자 확인 중 · ${data[0].file_name || ''}`; } catch {} })();
};
const openSettings = (id, focus) => {
  const f = find(id); if (!f) return; const b = f.b; const name = CAT[b.t].name;
  if (b.t === 'profile') return openPanel(`${name} 설정`, body => { fields(body, b, [
    {k: 'photo', label: '사진', type: 'image', hint: '세로 사진 추천'}, {k: 'mark', label: '아이콘 글자', hint: '비우면 이름 첫 글자', max: 2},
    {k: 'title', label: '사이드바 직함', ph: 'Product Designer'}, {k: 'location', label: '지역', ph: '서울'},
    {k: 'sum', label: '이름 아래 요약 한 줄', full: true, hint: '비우면 타임라인 기간으로 자동 계산', ph: RB.autoSum(D(), EN) || '경력 3년 · ○○ 재직'}]);
    fields(body, D(), [{k: 'footer', label: '맨 아래 문구', full: true, hint: '모든 페이지 맨 아래'}]); });
  if (b.t === 'image') return openPanel(`${name} 설정`, body => {
    fields(body, b, [{k: 'src', label: '이미지', type: 'image', wide: true, full: true}, {k: 'alt', label: '이미지 설명 (화면 읽기용)', full: true}]);
    if (!Array.isArray(b.btns)) b.btns = [];
    /* old buttons ({to}) become {kind, url, page} once, so the list edits the block's own array */
    b.btns = b.btns.map(x => (x.to && !x.kind ? {label: x.label, kind: x.to === 'demo' ? 'demo' : x.to.startsWith('page:') ? 'page' : 'url', url: x.to.startsWith('page:') || x.to === 'demo' ? '' : x.to, page: x.to.startsWith('page:') ? x.to.slice(5) : ''} : x));
    body.append(F.build({k: 'btns', label: '버튼', type: 'list', full: true, add: '버튼 추가', head: v => [v && v.label, v && ({demo: '데모 써보기', page: '페이지 열기', url: '주소'}[v.kind || (v.to === 'demo' ? 'demo' : 'url')])],
      item: {type: 'obj', fields: [{k: 'label', label: '버튼 글자', ph: '데모 써보기'}, {k: 'kind', label: '누르면', type: 'select', options: [['url', '주소로 이동'], ['page', '내 페이지 열기'], ['demo', '내 데모 열기']]}, {k: 'url', label: '주소 (주소로 이동일 때)', full: true, ph: 'https://'}, {k: 'page', label: '열 페이지', type: 'select', options: pageOpts()}]}},
    () => b.btns, v => { b.btns = v; }));
    demoBox(body);
  });
  if (b.t === 'link') return openPanel(`${name} 설정`, body => { fields(body, b, [{k: 'label', label: '글자', ph: '포트폴리오 영상 보기'}, {k: 'url', label: '주소', full: true, ph: 'https://youtu.be/…', hint: 'YouTube·Vimeo 주소는 "모양 > 영상"으로 바로 재생돼요'}, {k: 'sub', label: '작은 설명 (링크 카드일 때)', full: true}, {k: 'useDemo', label: '주소 대신 관리자가 올려 준 내 데모 열기', type: 'bool', full: true}]); demoBox(body); });
  if (b.t === 'contact') return openPanel(`${name} 설정`, body => { fields(body, b, [{k: 'phone', label: '전화번호', hint: '비우면 안 보여요'}, {k: 'email', label: '이메일', hint: '비우면 안 보여요'}]); if (!Array.isArray(b.links)) b.links = [];
    body.append(F.build({k: 'links', label: '링크', type: 'list', full: true, add: '링크 추가', head: v => [v && v.label, v && v.url], item: {type: 'obj', fields: [{k: 'label', label: '이름', ph: 'GitHub · 블로그 · 인스타그램'}, {k: 'url', label: '주소', ph: 'https://'}]}}, () => b.links, v => { b.links = v; })); });
  if (b.t === 'projects') return openPanel(`${name} 설정`, body => {
    const ps = D().pages.filter(p => p.id !== 'home');
    body.append(h('p', {class: 'hint'}, '이 목록에 보일 프로젝트를 고르세요. 순서는 목록에서 바꿀 수 있어요.'));
    const box = h('div', {class: 'ed-checks'});
    ps.forEach(p => { const c = h('input', {type: 'checkbox', onchange: e => { b.ids = arr(b.ids).filter(x => x !== p.id); if (e.target.checked) b.ids.push(p.id); panelChanged(); }}); c.checked = arr(b.ids).includes(p.id); box.append(h('label', {class: 'f chk'}, c, h('span', {class: 'lb'}, p.title || '(이름 없는 페이지)'))); });
    if (!ps.length) box.append(h('p', {class: 'hint'}, '아직 프로젝트 페이지가 없어요.'));
    body.append(box, h('button', {type: 'button', class: 'btn sm', onclick: () => { closePanel(); newPage(id); }}, '+ 새 프로젝트 페이지 만들기'));
    if (arr(b.ids).length > 1) { const ord = h('div', {class: 'list'}); const drawOrd = () => { ord.innerHTML = ''; arr(b.ids).forEach((pid, i) => { const p = RB.pageById(D(), pid); if (!p) return; ord.append(h('div', {class: 'it-row'}, h('span', {class: 'nm'}, p.title || '(이름 없음)'), h('span', {class: 'tools'}, h('button', {type: 'button', html: ic('up'), 'aria-label': '위로', onclick: () => { if (i) { [b.ids[i - 1], b.ids[i]] = [b.ids[i], b.ids[i - 1]]; drawOrd(); panelChanged(); } }}), h('button', {type: 'button', html: ic('down'), 'aria-label': '아래로', onclick: () => { if (i < b.ids.length - 1) { [b.ids[i + 1], b.ids[i]] = [b.ids[i], b.ids[i + 1]]; drawOrd(); panelChanged(); } }})))); }); }; drawOrd(); body.append(h('p', {class: 'lb'}, '순서'), ord); }
  });
  if (b.t === 'timeline') return openPanel(`${name} 설정`, body => {
    fields(body, b, [{k: 'fold', label: '줄이 많으면 접어 두기 (첫 항목 4줄, 나머지 3줄)', type: 'bool', full: true}]);
    body.append(h('p', {class: 'hint'}, '항목마다 대표 프로젝트 버튼을 달 수 있어요.'));
    arr(b.items).forEach(it => { const box = h('div', {class: 'demo-box'}, h('b', {}, it.title || '(이름 없음)')); fields(box, it, [{k: 'rep', label: '대표 프로젝트 이름', ph: '선택'}, {k: 'repPage', label: '자세히 버튼으로 열 페이지', type: 'select', options: pageOpts()}, {k: 'repDemo', label: '데모 써보기 버튼 보이기', type: 'bool'}]); body.append(box); });
  });
  if (b.t === 'bars') return openPanel(`${name} 설정`, body => { body.append(F.build({k: 'items', label: '막대', type: 'list', full: true, head: v => [v && v.l, v && v.t], item: {type: 'obj', fields: [{k: 'l', label: '이름'}, {k: 't', label: '보일 값', ph: '40%'}, {k: 'v', label: '막대 길이 (0~100)', hint: '비우면 보일 값의 숫자'}]}}, () => b.items, v => { b.items = v; })); });
  if (b.t === 'heading') return openPanel(`${name} 설정`, body => fields(body, b, [{k: 'size', label: '크기', type: 'select', options: CAT.heading.looks.size}, {k: 'icon', label: '메뉴 아이콘 (큰 제목)', type: 'select', options: ICONS.map(n => [n, n])}]));
  if (b.t === 'table') return openPanel(`${name} 설정`, body => fields(body, b, [{k: 'head', label: '첫 줄을 머리글로', type: 'bool', full: true}]));
  if (focus) RS.toast('이 칸은 화면에서 바로 고쳐요');
};

/* ---------- pages (프로젝트 페이지) ---------- */
const newPage = projBlockId => {
  snap();
  const p = {id: 'p' + RB.uid(), title: '', short: '', cat: '', when: '', st: '', lead: '', cover: '', blocks: RB.pageSkeleton(EN ? 'en' : 'ko')};
  if (!projBlockId) { const pb = RB.allBlocks(D()).find(b => b.t === 'projects'); if (pb) projBlockId = pb.id; }
  D().pages.push(p);
  if (projBlockId) { const f = find(projBlockId); if (f) f.b.ids = [...arr(f.b.ids), p.id]; }
  /* the other language gets the same empty page so the lists match */
  const other = EN ? PF.full.ko : PF.full.en; if (other && RB.isV2(other) && !RB.pageById(other, p.id)) { other.pages.push(clone(p)); if (projBlockId) { const ob = RB.allBlocks(other).find(x => x.id === projBlockId); if (ob) ob.ids = [...arr(ob.ids), p.id]; } }
  PF.view = p.id; sel = null; changed(); scrollTo(0, 0);
  requestAnimationFrame(() => { const t = document.querySelector('#doc [data-pk="title"]'); if (t) t.focus(); });
  RS.toast('새 프로젝트 페이지예요 · 이름부터 써 주세요');
};
const openPageSettings = () => {
  const p = page(); if (p.id === 'home') return;
  openPanel('목록 정보 · 대표 이미지', body => {
    fields(body, p, [{k: 'title', label: '프로젝트 이름', full: true}, {k: 'short', label: '목록에 보일 한 줄', full: true, ph: '무엇을 해서 무엇이 좋아졌는지 한 줄로'},
      {k: 'cat', label: '분야', ph: '브랜드 마케팅'}, {k: 'when', label: '기간', ph: '2025.03 – 2025.06'}, {k: 'st', label: '상태', ph: '완료 / 운영 중 / 진행 중'},
      {k: 'cover', label: '대표 이미지 (카드 목록에 보여요)', type: 'image', wide: true, full: true}]);
    body.append(h('button', {type: 'button', class: 'btn red', onclick: () => { if (!confirm('이 페이지를 지울까요? 되돌리기로 살릴 수 있어요.')) return; delPage(p.id); }}, '이 페이지 지우기'));
  });
};
const delPage = id => {
  snap(); closePanel();
  ['ko', 'en'].forEach(l => { const d = PF.full[l]; if (!d || !RB.isV2(d)) return; d.pages = d.pages.filter(p => p.id !== id); RB.allBlocks(d).forEach(b => { if (b.t === 'projects') b.ids = arr(b.ids).filter(x => x !== id); if (b.t === 'timeline') arr(b.items).forEach(it => { if (it.repPage === id) it.repPage = ''; }); }); });
  PF.view = 'home'; changed(); RS.toast('페이지를 지웠어요 · 되돌리기로 살릴 수 있어요');
};
const drawPages = () => {
  const box = $('#navPages'); if (!PF.editing) { box.hidden = true; box.innerHTML = ''; return; }
  box.hidden = false;
  box.innerHTML = `<p class="grp">페이지</p>` + D().pages.map(p => `<a href="#" data-view="${esc(p.id)}" class="${p.id === page().id ? 'on' : ''}">${ic(p.id === 'home' ? 'home' : 'file')}<span>${esc(p.id === 'home' ? '홈' : (p.title || '(이름 없는 페이지)'))}</span></a>`).join('')
    + `<a href="#" data-newpage-nav class="ed-navadd">${ic('plus')}<span>페이지 추가</span></a>`;
};
$('#navPages').addEventListener('click', e => {
  const v = e.target.closest('[data-view]'); if (v) { e.preventDefault(); go(v.dataset.view); $('#shell').classList.remove('open'); return; }
  if (e.target.closest('[data-newpage-nav]')) { e.preventDefault(); newPage(null); $('#shell').classList.remove('open'); }
});
const go = id => { PF.view = id; sel = null; closePanel(); PF.redraw(); scrollTo(0, 0); };

/* ---------- start templates for an empty home page ---------- */
const H = (text, size = 'big', icon) => ({...newBlock('heading'), text, size, ...(icon ? {icon} : {})});
const TEMPLATES = {
  profile: () => [newBlock('profile'), newBlock('stats'), H(EN ? 'Experience' : '경력', 'big', 'brief'), newBlock('timeline'), H(EN ? 'Projects' : '프로젝트', 'big', 'folder'), newBlock('projects'), H(EN ? 'Skills' : '기술', 'mid'), newBlock('tags'), H(EN ? 'Contact' : '연락', 'mid'), newBlock('contact')],
  cover: () => [newBlock('cover'), newBlock('stats'), H(EN ? 'How I work' : '일하는 방식', 'big', 'target'), {...newBlock('cards'), look: {lay: 'c3', num: 'num'}}, H(EN ? 'Projects' : '프로젝트', 'big', 'folder'), {...newBlock('projects'), look: {lay: 'cards'}}, H(EN ? 'Contact' : '연락', 'mid'), newBlock('contact')],
  gallery: () => [newBlock('profile'), H(EN ? 'Work' : '작업물', 'big', 'img'), newBlock('gallery'), H(EN ? 'Projects' : '프로젝트', 'big', 'folder'), {...newBlock('projects'), look: {lay: 'cards'}}, H(EN ? 'Contact' : '연락', 'mid'), newBlock('contact')],
  blank: () => [newBlock('profile')]
};
const startCards = () => `<div class="ed-start"><h2>어떻게 시작할까요?</h2><p class="sub">고른 뒤에도 모든 블록을 지우고, 바꾸고, 더할 수 있어요. 시작점일 뿐이에요.</p><div class="ed-tpls">
  <button type="button" data-tpl="profile"><span class="tp tp-a"><i></i><i></i><i></i><i></i><i></i></span><b>사진 + 소개로 시작</b><small>사진, 한 줄 소개, 숫자, 경력, 프로젝트</small></button>
  <button type="button" data-tpl="cover"><span class="tp tp-b"><i></i><i></i><i></i><i></i></span><b>큰 표지로 시작</b><small>큰 제목, 대표 숫자, 카드</small></button>
  <button type="button" data-tpl="gallery"><span class="tp tp-c"><i></i><i></i><i></i><i></i></span><b>작업물 갤러리로 시작</b><small>이미지 위주, 프로젝트 카드</small></button>
  <button type="button" data-tpl="blank"><span class="tp tp-d">빈 페이지</span><b>빈 페이지</b><small>블록을 하나씩 직접 쌓기</small></button>
  <div class="tp-soon"><span>갖고 있는 이력서·포트폴리오 PDF를 올리면 블록으로 초안을 만들어 주는 기능은 준비 중이에요.</span><b>파일에서 가져오기</b><small>PDF · Word · PPT (곧)</small></div></div></div>`;

/* ---------- after every draw: make the page editable ---------- */
let chipT = null;
PF.onDraw = (d, pg) => {
  document.body.classList.toggle('editing', PF.editing);
  if (!barBox.isConnected) { const eb = $('#editBtn'); if (eb) eb.before(barBox); else $('.bar-r').prepend(barBox); }
  drawBar(); drawPages();
  if (!PF.editing) { tb.remove(); closePicker(); pop.hidden = true; closePanel(); return; }
  $('#barTitle').textContent = pg.id === 'home' ? '홈 편집' : `${pg.title || '새 페이지'} 편집`;
  const doc = $('#doc');
  if (pg.id === 'home' && !pg.blocks.length) { pg.blocks = RB.skeleton(EN ? 'en' : 'ko'); d.started = true; queueSave(); PF.redraw(); return; }
  doc.querySelectorAll('[data-k],[data-pk]').forEach(el => { el.contentEditable = 'true'; el.spellcheck = false; });
  /* tags: type + Enter, with suggestions from everyone's words */
  doc.querySelectorAll('[data-chips]').forEach(m => {
    const bid = m.closest('[data-b]').dataset.b; const f = find(bid); if (!f) return;
    m.replaceWith(F.chips(() => f.b.items, v => { if (!chipT) snap(); f.b.items = v; }, {ph: '입력하고 Enter (예: Figma, Python)', onChange: () => { clearTimeout(chipT); chipT = setTimeout(() => { chipT = null; }, 800); queueSave(); }}));
  });
  F.setContext({me: PF.me, onDirty: () => {}});
  /* drag handles on items and blocks */
  doc.querySelectorAll('[data-item]').forEach(it => { it.insertAdjacentHTML('afterbegin', `<span class="ed-ih" draggable="true" title="끌어서 순서 바꾸기">${ic('grip')}</span>`); });
  if (pg.id !== 'home') { const fx = pg.blocks.find(b => b.t === 'heading' && b.fixed); const at = fx && doc.querySelector(`.blk[data-b="${fx.id}"]`);
    const btn = `<div class="ed-row ed-secadd"><button type="button" class="ed-add" data-addsec>${ic('plus')}<span>내용 묶음 추가 (제목 + 내용)</span></button></div>`;
    if (at) at.insertAdjacentHTML('beforebegin', btn); else doc.insertAdjacentHTML('beforeend', btn); }
  drawTb();
};

/* ---------- typing ---------- */
const doc = $('#doc');
doc.addEventListener('input', e => {
  if (!PF.editing) return;
  const el = e.target.closest('[data-k],[data-pk]');
  if (el) {
    textSnap();
    if (el.dataset.pk) { page()[el.dataset.pk] = toText(el).replace(/\n/g, el.dataset.pk === 'title' ? ' ' : '\n'); if (el.dataset.pk === 'title') drawPages(); }
    else { const f = find(el.closest('[data-b]').dataset.b); if (!f) return; setP(f.b, el.dataset.k, toText(el)); if (f.b.t === 'heading' && (f.b.size || 'big') === 'big') { /* menu updates on the next draw */ } }
    el.classList.toggle('empty', !el.textContent.trim());
    queueSave(); return;
  }
  const tail = e.target.closest('.ed-tail');
  if (tail) {
    const t = tail.textContent;
    if (t.startsWith('/')) openPicker(tail, ty => { tail.textContent = ''; insertAt(page().blocks.length, ty); }, t.slice(1));
    else if (!picker.hidden) closePicker();
  }
});
doc.addEventListener('keydown', e => {
  if (!PF.editing || e.isComposing) return;
  const tail = e.target.closest('.ed-tail');
  if (tail) {
    if (e.key === 'Enter') { e.preventDefault(); const t = tail.textContent.trim(); if (!picker.hidden) return; if (t) { tail.textContent = ''; const b = insertAt(page().blocks.length, 'text'); b.text = t; PF.redraw(); focusK(b.id, 'text'); } }
    return;
  }
  const el = e.target.closest('[data-k],[data-pk]'); if (!el) return;
  if (el.dataset.pk) { if (e.key === 'Enter' && el.dataset.pk === 'title') { e.preventDefault(); const n = doc.querySelector('[data-pk="lead"]'); if (n) caretToEnd(n); } return; }
  const bel = el.closest('[data-b]'); const f = find(bel.dataset.b); if (!f) return;
  const k = el.dataset.k;
  const inLines = !!el.closest('[data-lines]') && /\.\d+$/.test(k);
  /* "/" in an empty text block turns it into another block */
  if (false) { e.preventDefault(); openPicker(el, ty => { snap(); const nb = newBlock(ty); f.list.splice(f.i, 1, nb); sel = nb.id; changed(); focusFirst(nb.id); if (ty === 'image') pickInto(nb.id, 'src'); if (['projects', 'contact', 'link'].includes(ty)) openSettings(nb.id); }); return; }
  if (e.key === 'Enter' && !e.shiftKey) {
    if (inLines) {
      e.preventDefault(); const rest = textAfterCaret(el); const {key, i} = parentOf(k);
      snap(); const list = getP(f.b, key); list[i] = toText(el).slice(0, Math.max(0, toText(el).length - rest.length)); list.splice(i + 1, 0, rest);
      changed(); focusK(f.b.id, `${key}.${i + 1}`, false); return;
    }
    if (false) { e.preventDefault(); const rest = textAfterCaret(el); snap(); const full = toText(el); f.b.text = full.slice(0, full.length - rest.length).replace(/\n$/, ''); const nb = newBlock('text'); nb.text = rest; if (f.b.look) nb.look = clone(f.b.look); f.list.splice(f.i + 1, 0, nb); sel = nb.id; changed(); focusK(nb.id, 'text', false); return; }
    if (!MULTI.test(k)) { e.preventDefault(); return; }
    e.preventDefault(); document.execCommand('insertLineBreak'); return;
  }
  if (e.key === 'Backspace' && !el.textContent.length) {
    if (inLines) { e.preventDefault(); const {key, i} = parentOf(k); const list = getP(f.b, key); if (list.length > 1) { snap(); list.splice(i, 1); changed(); if (i) focusK(f.b.id, `${key}.${i - 1}`); } return; }
    if (false) { e.preventDefault(); const prev = f.list[f.i - 1]; del(f.b.id); if (prev) { sel = prev.id; drawTb(); const els = document.querySelectorAll(`#doc [data-b="${prev.id}"] [data-k]`); if (els.length) caretToEnd(els[els.length - 1]); } }
  }
});
doc.addEventListener('paste', e => { if (!PF.editing || !e.target.closest('[data-k],[data-pk],.ed-tail')) return; e.preventDefault(); const t = (e.clipboardData || window.clipboardData).getData('text/plain'); document.execCommand('insertText', false, t); });

/* ---------- clicks on the page while editing ---------- */
doc.addEventListener('click', e => {
  if (!PF.editing) return;
  const T = e.target;
  if (T.closest('.ed-tb,.chipin')) return;
  const tab = T.closest('[data-tab]'); if (tab && !T.closest('[data-k]')) { const [tbid, ti] = tab.dataset.tab.split(':'); if (PF.tab[tbid] !== +ti) { PF.tab[tbid] = +ti; PF.redraw(); } return; }
  const tpl = T.closest('[data-tpl]'); if (tpl) { snap(); const pg = page(); pg.blocks = TEMPLATES[tpl.dataset.tpl](); D().started = true; sel = null; changed(); focusFirst(pg.blocks[0].id); RS.toast('시작했어요 · 회색 글자 자리를 눌러 채워 주세요'); return; }
  if (T.closest('[data-addsec]')) { addSec(); return; }
  const ins = T.closest('[data-ins]'); if (ins) { const at = +ins.dataset.ins; openPicker(ins.querySelector('button') || ins, t => insertAt(at, t)); return; }
  if (T.closest('.ed-tail')) return;
  const bel = T.closest('.blk[data-b]'); const bid = bel && bel.dataset.b;
  if (T.closest('[data-view]')) { e.preventDefault(); go(T.closest('[data-view]').dataset.view); return; }
  if (T.closest('[data-pageset]')) { openPageSettings(); return; }
  if (T.closest('.ed-ih')) return;
  const a = T.closest('[data-add]'); if (a && bid) { e.preventDefault(); addItem(bid, a.dataset.add); return; }
  const dl = T.closest('[data-del]'); if (dl && bid) { e.preventDefault(); delItem(bid, dl.dataset.del); return; }
  const im = T.closest('[data-img]'); if (im && bid) { e.preventDefault(); pickInto(bid, im.dataset.img); return; }
  const ai = T.closest('[data-addimg]'); if (ai && bid) { addImage(bid, ai.dataset.addimg); return; }
  const st = T.closest('[data-set]'); if (st && bid) { openSettings(bid, st.dataset.set); return; }
  if (T.closest('[data-newpage]') && bid) { newPage(bid); return; }
  if (T.closest('[data-addcol]') && bid) { const f = find(bid); snap(); f.b.rows.forEach(r => r.push('')); changed(); return; }
  if (T.closest('[data-delcol]') && bid) { const f = find(bid); snap(); f.b.rows.forEach(r => r.pop()); changed(); return; }
  const pg = T.closest('[data-pg]'); if (pg && !T.closest('[data-k]')) { e.preventDefault(); go(pg.dataset.pg); RS.toast('프로젝트 페이지를 고치고 있어요'); return; }
  if (T.closest('a[href]') && !T.closest('[data-k]')) e.preventDefault();
  if (T.closest('[data-fold],[data-demo]')) e.preventDefault();
  if (bid && sel !== bid) { sel = bid; drawTb(); }
  else if (!bid && !T.closest('.pg-head')) { sel = null; drawTb(); }
}, true);
doc.addEventListener('focusin', e => { if (!PF.editing) return; const bel = e.target.closest('.blk[data-b]'); if (bel && sel !== bel.dataset.b) { sel = bel.dataset.b; drawTb(); } });

/* ---------- drag to reorder blocks and items ---------- */
let drag = null;
doc.addEventListener('dragstart', e => {
  if (!PF.editing) return;
  const bh = e.target.closest('.ed-bh'), ih = e.target.closest('.ed-ih');
  if (bh) { drag = {kind: 'blk', id: bh.closest('.blk').dataset.b}; e.dataTransfer.setData('text/plain', drag.id); e.dataTransfer.effectAllowed = 'move'; bh.closest('.blk').classList.add('dragging'); }
  else if (ih) { const it = ih.closest('[data-item]'); drag = {kind: 'item', bid: it.closest('.blk').dataset.b, path: it.dataset.item}; e.dataTransfer.setData('text/plain', drag.path); e.dataTransfer.effectAllowed = 'move'; it.classList.add('dragging'); }
});
const clearDrop = () => document.querySelectorAll('.drop-before,.drop-after').forEach(x => x.classList.remove('drop-before', 'drop-after'));
doc.addEventListener('dragover', e => {
  if (!drag) return;
  let t; if (drag.kind === 'blk') t = e.target.closest('#doc .blk[data-b]'); else { t = e.target.closest('[data-item]'); if (t && (t.closest('.blk').dataset.b !== drag.bid || parentOf(t.dataset.item).key !== parentOf(drag.path).key)) t = null; }
  if (!t) return; e.preventDefault(); clearDrop();
  const r = t.getBoundingClientRect(); const horiz = drag.kind === 'item' && r.width < doc.clientWidth * .7;
  const after = horiz ? e.clientX > r.left + r.width / 2 : e.clientY > r.top + r.height / 2;
  t.classList.add(after ? 'drop-after' : 'drop-before'); drag.target = t; drag.after = after;
});
doc.addEventListener('drop', e => {
  if (!drag || !drag.target) return; e.preventDefault();
  const d = drag; drag = null; clearDrop();
  if (d.kind === 'blk') {
    const to = d.target.dataset.b; if (to === d.id) return; const bl = page().blocks;
    snap(); const from = bl.findIndex(b => b.id === d.id); const [b] = bl.splice(from, 1); b.side = false;
    let j = bl.findIndex(x => x.id === to); if (d.after) { j++; while (bl[j] && bl[j].side) j++; } bl.splice(j, 0, b); if (bl[0]) bl[0].side = false; sel = b.id; changed();
  } else {
    const f = find(d.bid); const a = parentOf(d.path), b = parentOf(d.target.dataset.item); const list = getP(f.b, a.key);
    if (a.i === b.i) return; snap(); const [it] = list.splice(a.i, 1); let j = b.i - (a.i < b.i ? 1 : 0) + (d.after ? 1 : 0); list.splice(j, 0, it); changed();
  }
});
doc.addEventListener('dragend', () => { drag = null; clearDrop(); document.querySelectorAll('.dragging').forEach(x => x.classList.remove('dragging')); });

/* ---------- keys ---------- */
document.addEventListener('keydown', e => {
  if (!PF.editing) return;
  const mod = e.ctrlKey || e.metaKey;
  if (mod && e.key.toLowerCase() === 'z') { e.preventDefault(); if (e.shiftKey) redo(); else undo(); return; }
  if (mod && e.key.toLowerCase() === 'y') { e.preventDefault(); redo(); return; }
  if (e.key === 'Escape') { if (!picker.hidden) closePicker(); else if (!pop.hidden) pop.hidden = true; else if (!panel.hidden) closePanel(); else { sel = null; drawTb(); } }
});
addEventListener('resize', () => { if (PF.editing && sel) drawTb(); });

/* ---------- demo upload (unchanged rules: notice first, then the file) ---------- */
const demoNotice = () => new Promise(res => {
  const d = h('dialog', {class: 'sheet act notice'});
  d.append(h('div', {class: 'grab'}), h('p', {class: 'act-t'}, '데모 파일 올리기'),
    h('div', {class: 'notice-b', html: `<p>데모는 <b>백엔드 없이 브라우저에서 동작하는 정적 파일</b>로 직접 만들어 올려 주세요.</p><ul><li>HTML·CSS·JS와 이미지를 <b>zip 파일 하나</b>로 묶어 주세요. 첫 화면은 <b>index.html</b>이어야 해요.</li><li>50MB 이하, 실제 회사 데이터·비밀번호·API 키는 넣지 마세요. 예시 데이터만 써 주세요.</li><li>올리면 관리자가 확인한 뒤 사이트에 올려 드려요. 올라가면 "내 데모 열기" 버튼이 동작해요.</li></ul>`}),
    h('div', {class: 'act-list'}, h('button', {type: 'button', html: ic('plus') + '<span>확인하고 파일 고르기</span>', onclick: () => { d.close(); res(true); }})),
    h('form', {method: 'dialog'}, h('button', {class: 'act-cancel', onclick: () => res(false)}, '취소')));
  d.addEventListener('close', () => setTimeout(() => d.remove(), 300));
  document.body.append(d); d.showModal();
});
const uploadDemo = async statusEl => {
  if (!await demoNotice()) return;
  const f = h('input', {type: 'file', accept: '.zip,.html,.htm,application/zip', hidden: true});
  f.addEventListener('change', async () => {
    const file = f.files[0]; f.remove(); if (!file) return;
    if (file.size > 50 * 1024 * 1024) { RS.toast('50MB 이하 파일만 올릴 수 있어요'); return; }
    statusEl.textContent = '올리는 중…';
    try {
      const safe = file.name.replace(/[^A-Za-z0-9._-]+/g, '_').slice(-80);
      const path = `${PF.me.id}/${Date.now()}-${safe}`;
      const {error} = await RS.sb.storage.from('demos').upload(path, file, {contentType: file.type || 'application/octet-stream'});
      if (error) throw error;
      const {error: e2} = await RS.sb.from('demo_requests').insert({user_id: PF.me.id, username: PF.me.username, file_path: path, file_name: file.name, file_size: file.size});
      if (e2) throw e2;
      statusEl.textContent = `올렸어요 · ${file.name} · 관리자 확인 중`;
      RS.toast('데모 파일을 올렸어요. 관리자가 확인한 뒤 올려 드려요.');
    } catch (x) { statusEl.textContent = ''; RS.toast('올리지 못했어요: ' + RS.errMsg(x)); }
  });
  document.body.append(f); f.click();
};

/* ---------- on / off ---------- */
PF.toggleEdit = async force => {
  const on = force == null ? !PF.editing : !!force;
  if (!on && PF.editing) { await flush(); }
  if (on && EN && !(PF.full.en && RB.isV2(PF.full.en))) { PF.full.en = clone(PF.full.ko); RS.toast('영어 화면은 한국어 내용을 복사해 두었어요. 영어로 고쳐 주세요.'); }
  PF.editing = on; sel = null; closePicker(); pop.hidden = true; closePanel();
  if (!on) PF.view = 'home';
  const b = $('#editBtn'); if (b) { b.classList.toggle('pri', on); b.querySelector('span').textContent = on ? '완료' : RS.T('editShort'); }
  const u = new URL(location.href); if (on) u.searchParams.set('edit', '1'); else u.searchParams.delete('edit'); history.replaceState(null, '', u.href);
  if (!on) { hist = []; fut = []; }
  PF.redraw();
  if (on) RS.toast(EN ? '영어 화면을 고치고 있어요 · 글자를 눌러 바로 고쳐요' : '회색 글자 자리를 눌러 채워요 · 빈 칸은 보는 화면에 안 나와요 · 저장은 저절로 돼요');
  else RS.toast('저장했어요');
};
})();
