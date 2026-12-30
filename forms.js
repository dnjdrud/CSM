/* Form builder used by the in-page editor: fields described as data, edited in place, cleaned before saving. */
(() => {
'use strict';
const {ic, esc} = RS;
const h = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) { if (v == null || v === false) continue; if (k === 'class') e.className = v; else if (k === 'html') e.innerHTML = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v); }
  for (const c of kids.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(c));
  return e;
};
const F = window.RSForm = {h};
let ctx = {me: null, projects: () => [], onDirty: () => {}};
F.setContext = c => { ctx = {...ctx, ...c}; };
const dirty = () => ctx.onDirty();
const autoGrow = t => { t.style.height = 'auto'; t.style.height = Math.min(640, t.scrollHeight + 2) + 'px'; };
/* append that skips empty parts (Element.append(null) would print "null") */
const ap = (el, ...kids) => { el.append(...kids.filter(k => k != null && k !== false)); return el; };
const lb = spec => spec.label ? h('span', {class: 'lb'}, spec.label, spec.req ? h('em', {class: 'req'}, '필수') : null, spec.hint ? h('small', {}, spec.hint) : null) : null;

/* ---------- safe rich text (board style) ---------- */
const OK_TAGS = {P: 1, BR: 1, B: 1, STRONG: 1, I: 1, EM: 1, U: 1, H3: 1, H4: 1, UL: 1, OL: 1, LI: 1, A: 1, IMG: 1, BLOCKQUOTE: 1, FIGURE: 1, FIGCAPTION: 1, DIV: 1, SPAN: 1};
F.sanitize = html => {
  const doc = new DOMParser().parseFromString(`<div>${html || ''}</div>`, 'text/html');
  const walk = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) return;
      if (n.nodeType !== 1) { n.remove(); return; }
      const tag = n.tagName;
      if (!OK_TAGS[tag]) { if (/^(SCRIPT|STYLE|IFRAME|OBJECT|EMBED|svg|MATH)$/i.test(tag)) { n.remove(); return; } walk(n); n.replaceWith(...n.childNodes); return; }
      const keep = {};
      if (tag === 'A') { const u = RS.safeUrl(n.getAttribute('href')); if (u && /^(https?:|mailto:)/i.test(u)) { keep.href = u; keep.target = '_blank'; keep.rel = 'noopener'; } }
      if (tag === 'IMG') { const u = RS.safeUrl(n.getAttribute('src')); if (!u || /^data:/i.test(u)) { n.remove(); return; } keep.src = u; keep.alt = (n.getAttribute('alt') || '').slice(0, 200); const s = n.getAttribute('data-size'); if (/^(s|m|l)$/.test(s)) keep['data-size'] = s; keep.loading = 'lazy'; }
      [...n.attributes].forEach(a => n.removeAttribute(a.name));
      Object.entries(keep).forEach(([k, v]) => n.setAttribute(k, v));
      walk(n);
    });
  };
  const root = doc.body.firstChild; walk(root);
  return root.innerHTML.replace(/(<p><br><\/p>\s*)+$/i, '').trim();
};
F.richEmpty = html => !String(html || '').replace(/<img[^>]*>/gi, 'x').replace(/<[^>]+>/g, '').replace(/&nbsp;|\s/g, '');

/* image upload helper */
const pickImage = (onPick, max = 1600) => {
  const f = h('input', {type: 'file', accept: 'image/jpeg,image/png,image/webp', hidden: true});
  f.addEventListener('change', async () => {
    const file = f.files[0]; f.remove(); if (!file) return;
    if (file.size > 15 * 1024 * 1024) { RS.toast('15MB 이하 이미지만 올릴 수 있어요'); return; }
    try { RS.toast('이미지를 올리는 중이에요…'); onPick(await RS.uploadPhoto(ctx.me, file, max)); }
    catch (x) { RS.toast('올리지 못했어요: ' + x.message); }
  });
  document.body.append(f); f.click();
};

F.pickImage = pickImage;
/* ---------- tech-stack chips with shared suggestions ---------- */
let termCache = null;
const loadTerms = async () => {
  if (termCache) return termCache;
  termCache = [];
  if (RS.on) { try { const {data} = await RS.sb.from('tech_terms').select('label,uses').order('uses', {ascending: false}).limit(1000); termCache = (data || []).map(r => r.label); } catch {} }
  return termCache;
};
F.addTermsLocal = arr => { if (!termCache) return; arr.forEach(t => { if (!termCache.some(x => x.toLowerCase() === t.toLowerCase())) termCache.push(t); }); };
F.chips = (get, set, opts = {}) => {
  const wrap = h('div', {class: 'chipin'});
  const list = h('span', {class: 'chipin-list'});
  const inp = h('input', {placeholder: opts.ph || '입력하고 Enter', autocomplete: 'off', 'aria-label': opts.label || '기술 스택'});
  const dd = h('div', {class: 'chipin-dd', hidden: true, role: 'listbox'});
  let act = -1, opts2 = [];
  const vals = () => Array.isArray(get()) ? get() : [];
  const draw = () => {
    list.innerHTML = '';
    vals().forEach((v, i) => list.append(h('span', {class: 'chip'}, v, h('button', {type: 'button', 'aria-label': `${v} 지우기`, html: ic('x'), onclick: () => { const a = vals().slice(); a.splice(i, 1); set(a); draw(); dirty(); opts.onChange && opts.onChange(); inp.focus(); }}))));
  };
  const add = t => {
    t = String(t || '').replace(/\s+/g, ' ').trim().slice(0, 40); if (!t) return;
    const a = vals().slice(); if (a.some(x => x.toLowerCase() === t.toLowerCase())) { inp.value = ''; hide(); return; }
    const known = (termCache || []).find(x => x.toLowerCase() === t.toLowerCase()); a.push(known || t); set(a); inp.value = ''; hide(); draw(); dirty(); opts.onChange && opts.onChange();
  };
  const hide = () => { dd.hidden = true; act = -1; };
  const show = async () => {
    const q = inp.value.trim().toLowerCase(); if (!q) { hide(); return; }
    const terms = await loadTerms(); const have = vals().map(x => x.toLowerCase());
    const starts = terms.filter(t => t.toLowerCase().startsWith(q) && !have.includes(t.toLowerCase()));
    const inside = terms.filter(t => !t.toLowerCase().startsWith(q) && t.toLowerCase().includes(q) && !have.includes(t.toLowerCase()));
    opts2 = [...starts, ...inside].slice(0, 8);
    if (!opts2.length) { hide(); return; }
    dd.innerHTML = ''; act = starts.length ? 0 : -1; /* the first match that starts with what was typed is ready for Enter */
    opts2.forEach((t, i) => dd.append(h('button', {type: 'button', role: 'option', class: 'opt' + (i === act ? ' on' : ''), onmousedown: e => { e.preventDefault(); add(t); }}, t)));
    dd.hidden = false;
  };
  inp.addEventListener('input', show);
  inp.addEventListener('keydown', e => {
    if (e.isComposing) return;
    const items = [...dd.querySelectorAll('.opt')];
    if (e.key === 'ArrowDown' && !dd.hidden) { e.preventDefault(); act = Math.min(items.length - 1, act + 1); items.forEach((b, i) => b.classList.toggle('on', i === act)); }
    else if (e.key === 'ArrowUp' && !dd.hidden) { e.preventDefault(); act = Math.max(-1, act - 1); items.forEach((b, i) => b.classList.toggle('on', i === act)); }
    else if (e.key === 'Enter') { e.preventDefault(); add(act >= 0 && !dd.hidden ? opts2[act] : inp.value); }
    else if (e.key === ',') { e.preventDefault(); add(inp.value); }
    else if (e.key === 'Escape') hide();
    else if (e.key === 'Backspace' && !inp.value && vals().length) { const a = vals().slice(); a.pop(); set(a); draw(); dirty(); opts.onChange && opts.onChange(); }
  });
  inp.addEventListener('blur', () => setTimeout(hide, 120));
  wrap.addEventListener('click', e => { if (e.target === wrap || e.target === list) inp.focus(); });
  ap(wrap, list, inp, dd); draw();
  return wrap;
};

/* ---------- board-style rich editor ---------- */
F.rich = (get, set) => {
  const ed = h('div', {class: 'rich-ed', contenteditable: 'true', 'data-ph': '내용을 자유롭게 써 주세요. 이미지도 넣을 수 있어요.'});
  ed.innerHTML = F.sanitize(get() || '');
  const sync = () => { set(F.sanitize(ed.innerHTML)); dirty(); };
  const cmd = (c, v) => { ed.focus(); document.execCommand(c, false, v); sync(); };
  let sel = null;
  const keepSel = () => { const s = getSelection(); if (s.rangeCount && ed.contains(s.anchorNode)) sel = s.getRangeAt(0).cloneRange(); };
  ed.addEventListener('keyup', keepSel); ed.addEventListener('mouseup', keepSel); ed.addEventListener('input', () => { keepSel(); sync(); });
  ed.addEventListener('paste', e => { e.preventDefault(); const t = (e.clipboardData || window.clipboardData).getData('text/plain'); document.execCommand('insertText', false, t); });
  const imgBar = h('div', {class: 'img-bar', hidden: true});
  let curImg = null;
  ['s', 'm', 'l'].forEach((s, i) => imgBar.append(h('button', {type: 'button', onclick: () => { if (curImg) { curImg.setAttribute('data-size', s); sync(); place(); } }}, ['작게', '중간', '꽉 차게'][i])));
  imgBar.append(h('button', {type: 'button', class: 'red', onclick: () => { if (curImg) { curImg.remove(); curImg = null; imgBar.hidden = true; sync(); } }}, '지우기'));
  const place = () => { if (!curImg) return; ed.querySelectorAll('img').forEach(i => i.classList.toggle('sel', i === curImg)); };
  ed.addEventListener('click', e => { const im = e.target.closest('img'); curImg = im; imgBar.hidden = !im; place(); });
  const btn = (label, title, fn) => h('button', {type: 'button', title, 'aria-label': title, onmousedown: e => e.preventDefault(), onclick: fn, html: label});
  const tb = h('div', {class: 'rich-tb'},
    btn('<b>B</b>', '굵게', () => cmd('bold')),
    btn('제목', '소제목', () => { const b = document.queryCommandValue('formatBlock'); cmd('formatBlock', /h3/i.test(b) ? 'p' : 'h3'); }),
    btn('• 목록', '목록', () => cmd('insertUnorderedList')),
    btn('1. 목록', '번호 목록', () => cmd('insertOrderedList')),
    btn('링크', '링크', () => { const u = prompt('링크 주소 (https://…)'); if (u && /^https?:\/\//i.test(u.trim())) cmd('createLink', u.trim()); }),
    btn(ic('img') + '<span>이미지</span>', '이미지 넣기', () => pickImage(url => {
      ed.focus(); if (sel) { const s = getSelection(); s.removeAllRanges(); s.addRange(sel); }
      document.execCommand('insertHTML', false, `<p><img src="${esc(url)}" data-size="m" alt=""></p><p><br></p>`); sync();
    })));
  return h('div', {class: 'rich'}, tb, imgBar, ed);
};

/* ---------- multi image list (first = cover) ---------- */
F.images = (get, set) => {
  const box = h('div', {class: 'imgs'});
  const vals = () => Array.isArray(get()) ? get() : [];
  const draw = () => {
    box.innerHTML = '';
    vals().forEach((u, i) => box.append(h('div', {class: 'imgs-it'}, h('img', {src: RS.safeUrl(u), alt: ''}), i === 0 ? h('span', {class: 'cover'}, '대표') : null,
      h('span', {class: 'imgs-tools'},
        i ? h('button', {type: 'button', title: '대표로', 'aria-label': '대표 이미지로', html: ic('star'), onclick: () => { const a = vals().slice(); a.unshift(a.splice(i, 1)[0]); set(a); draw(); dirty(); }}) : null,
        h('button', {type: 'button', title: '지우기', 'aria-label': '이미지 지우기', html: ic('trash'), onclick: () => { const a = vals().slice(); a.splice(i, 1); set(a); draw(); dirty(); }})))));
    box.append(h('button', {type: 'button', class: 'imgs-add', html: ic('plus') + '<span>이미지 올리기</span>', onclick: () => pickImage(url => { set([...vals(), url]); draw(); dirty(); })}));
  };
  draw(); return box;
};

/* ---------- generic fields ---------- */
const projOptions = sel => {
  const ps = ctx.projects() || []; const v = sel.value; sel.innerHTML = '';
  sel.append(h('option', {value: ''}, '없음'));
  ps.forEach((p, i) => sel.append(h('option', {value: String(i)}, `${(p && p.name) || '(이름 없음)'}`)));
  sel.value = v;
};
F.build = function build(spec, get, set) {
  const t = spec.type || 'text';
  const wrap = h('div', {class: 'f' + (spec.full ? ' full' : '') + (t === 'bool' ? ' chk' : '')});
  if (t === 'text') ap(wrap, lb(spec), h('input', {value: get() ?? '', placeholder: spec.ph || '', maxlength: spec.max || null, oninput: e => { set(e.target.value); dirty(); }}));
  else if (t === 'area' || t === 'lines') {
    const a = h('textarea', {rows: spec.rows || 3, placeholder: spec.ph || '', oninput: e => { set(t === 'lines' ? e.target.value.split('\n') : e.target.value); autoGrow(e.target); dirty(); }});
    a.value = t === 'lines' ? (Array.isArray(get()) ? get() : []).join('\n') : (get() ?? ''); ap(wrap, lb(spec), a); requestAnimationFrame(() => autoGrow(a));
  } else if (t === 'chips') ap(wrap, lb(spec), F.chips(get, set, {ph: spec.ph, label: spec.label}));
  else if (t === 'rich') ap(wrap, lb(spec), F.rich(get, set));
  else if (t === 'images') ap(wrap, lb(spec), F.images(get, set));
  else if (t === 'bool') { const c = h('input', {type: 'checkbox', onchange: e => { set(e.target.checked); dirty(); }}); c.checked = !!get(); return h('label', {class: 'f chk' + (spec.full ? ' full' : '')}, c, h('span', {class: 'lb'}, spec.label)); }
  else if (t === 'select') { const s = h('select', {onchange: e => { set(e.target.value); dirty(); }}, spec.options.map(([v, n]) => h('option', {value: v}, n))); s.value = get() || spec.options[0][0]; if (!get()) set(s.value); ap(wrap, lb(spec), s); }
  else if (t === 'proj') { const s = h('select', {onfocus: e => projOptions(e.target), onchange: e => { set(e.target.value === '' ? null : +e.target.value); dirty(); }}); s.append(h('option', {value: ''}, '없음')); const v = get(); projOptions(s); s.value = v == null || v === '' ? '' : String(v); ap(wrap, lb(spec), s); }
  else if (t === 'image') {
    const img = h('img', {alt: '', class: spec.wide ? 'wide' : null});
    const show = () => { const s = RS.safeUrl(get()); img.style.visibility = s ? 'visible' : 'hidden'; if (s) img.src = s; };
    const up = h('button', {type: 'button', class: 'btn sm', onclick: () => pickImage(url => { set(url); show(); dirty(); }, spec.wide ? 1600 : 900)}, '사진 올리기');
    const rm = h('button', {type: 'button', class: 'btn sm', onclick: () => { set(''); show(); dirty(); }}, '지우기');
    ap(wrap, lb(spec), h('div', {class: 'ph'}, img, h('div', {class: 'col'}, h('div', {class: 'row2'}, up, rm)))); show();
  } else if (t === 'obj') {
    const o = () => { let v = get(); if (!v || typeof v !== 'object' || Array.isArray(v)) { v = {}; set(v); } return v; };
    const g = h('div', {class: 'grid2'});
    spec.fields.forEach(fs => g.append(build(fs, () => o()[fs.k], v => { o()[fs.k] = v; })));
    if (spec.label) ap(wrap, lb(spec)); ap(wrap, g);
  } else if (t === 'tuple') {
    const o = () => { let v = get(); if (!Array.isArray(v)) { v = []; set(v); } return v; };
    const g = h('div', {class: 'cells', style: spec.cols.length > 1 && spec.cols.every(c => !c.type) ? `grid-template-columns:repeat(${spec.cols.length},minmax(0,1fr))` : null});
    spec.cols.forEach((c, i) => { const cs = c.type ? c : {...c, ph: c.ph ? `${c.label} · 예) ${c.ph}` : c.label, label: null}; g.append(build(cs, () => o()[i], v => { o()[i] = v; })); });
    return g;
  } else if (t === 'list') ap(wrap, lb(spec), list(spec, get, set));
  return wrap;
};
function list(spec, get, set) {
  const box = h('div', {class: 'list'});
  const arr = () => { let v = get(); if (!Array.isArray(v)) { v = []; set(v); } return v; };
  const complex = spec.item.type === 'obj' || (spec.item.type === 'tuple' && spec.item.cols.some(c => c.type === 'list'));
  const draw = openIdx => {
    box.innerHTML = '';
    arr().forEach((v, i) => {
      const tools = h('span', {class: 'tools'},
        h('button', {type: 'button', title: '위로', 'aria-label': '위로', html: ic('up'), onclick: e => { e.stopPropagation(); if (i) { const a = arr(); [a[i - 1], a[i]] = [a[i], a[i - 1]]; dirty(); draw(); } }}),
        h('button', {type: 'button', title: '아래로', 'aria-label': '아래로', html: ic('down'), onclick: e => { e.stopPropagation(); const a = arr(); if (i < a.length - 1) { [a[i + 1], a[i]] = [a[i], a[i + 1]]; dirty(); draw(); } }}),
        h('button', {type: 'button', class: 'del', title: '삭제', 'aria-label': '삭제', html: ic('trash'), onclick: e => { e.stopPropagation(); arr().splice(i, 1); dirty(); draw(); }}));
      if (complex) {
        const [a, b] = spec.head ? spec.head(v) : [`#${i + 1}`, ''];
        const nm = h('span', {class: 'nm'}, a || '(새 항목)', b ? h('small', {}, b) : null);
        const it = h('div', {class: 'it' + (openIdx === i ? '' : ' closed')});
        const body = h('div', {class: 'it-b'});
        body.append(...(spec.item.type === 'obj' ? spec.item.fields.map(fs => F.build(fs, () => arr()[i][fs.k], x => { arr()[i][fs.k] = x; }))
          : spec.item.cols.map((c, ci) => F.build({...c, full: true}, () => arr()[i][ci], x => { arr()[i][ci] = x; }))));
        body.addEventListener('input', () => { const [x] = spec.head ? spec.head(arr()[i]) : ['']; nm.firstChild.textContent = x || '(새 항목)'; });
        it.append(h('div', {class: 'it-h', onclick: () => it.classList.toggle('closed')}, nm, tools), body);
        box.append(it);
      } else {
        const cells = F.build(spec.item, () => arr()[i], x => { arr()[i] = x; });
        box.append(h('div', {class: 'it-row'}, cells.classList.contains('cells') ? cells : h('div', {class: 'cells'}, cells), tools));
      }
    });
    box.append(h('button', {type: 'button', class: 'add', html: ic('plus') + esc(spec.add || '추가'), onclick: () => {
      const a = arr(); a.push(spec.item.type === 'obj' ? {} : spec.item.type === 'tuple' ? [] : ''); dirty(); draw(complex ? a.length - 1 : undefined);
      const all = box.querySelectorAll('.it, .it-row'); const el = all[all.length - 1]; if (el) { const f = el.querySelector('input,textarea'); if (f) f.focus(); }
    }}));
  };
  draw(spec.openFirst && !arr().length ? undefined : undefined);
  if (spec.startOne && !arr().length) { arr().push(spec.item.type === 'obj' ? {} : []); draw(0); }
  return box;
}

/* ---------- cleaning ---------- */
const isEmpty = v => v == null || v === '' || v === false || (Array.isArray(v) && v.every(isEmpty)) || (typeof v === 'object' && !Array.isArray(v) && Object.values(v).every(isEmpty));
F.isEmpty = isEmpty;
F.cleanBy = function cleanBy(spec, v) {
  const t = spec.type || 'text';
  if (t === 'text' || t === 'area' || t === 'image') return typeof v === 'string' ? v.trim() : (v ?? '');
  if (t === 'rich') { const s = F.sanitize(v || ''); return F.richEmpty(s) ? '' : s; }
  if (t === 'lines' || t === 'chips' || t === 'images') return (Array.isArray(v) ? v : []).map(x => String(x ?? '').trim()).filter(Boolean);
  if (t === 'obj') { const src = v && typeof v === 'object' ? v : {}, o = {...src}; spec.fields.forEach(fs => { const c = cleanBy(fs, src[fs.k]); if (isEmpty(c) && c !== 0) delete o[fs.k]; else o[fs.k] = c; }); return o; }
  if (t === 'tuple') { const src = Array.isArray(v) ? v : []; return spec.cols.map((c, i) => cleanBy(c, src[i])); }
  if (t === 'list') return (Array.isArray(v) ? v : []).map(x => cleanBy(spec.item, x)).filter(x => !isEmpty(x));
  return v;
};
})();
