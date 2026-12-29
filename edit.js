/* Resume editor: one form for every section, Korean and English content, saved to Supabase. */
(() => {
'use strict';
const {ic, esc} = RS;
const $ = s => document.querySelector(s);
const h = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) { if (v == null || v === false) continue; if (k === 'class') e.className = v; else if (k === 'html') e.innerHTML = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v); }
  for (const c of kids.flat()) if (c != null && c !== false) e.append(c.nodeType ? c : document.createTextNode(c));
  return e;
};
RS.icons(); RS.bindTheme();
addEventListener('scroll', () => $('.solo-bar').classList.toggle('sh', scrollY > 4), {passive: true});

/* ---------- form description ---------- */
const T2 = (a, b, pa, pb) => ({type: 'tuple', cols: [{label: a, ph: pa}, {label: b, ph: pb}]});
const SCHEMA = [
  {id: 'basic', title: '기본 정보', d: '이름 옆과 사이드바, 맨 위 소개에 나오는 내용이에요.', fields: [
    {k: 'name', label: '이름', ph: '홍길동'},
    {k: 'mark', label: '아이콘 글자', hint: '비우면 이름 첫 글자', ph: '홍', max: 2},
    {k: 'headline', label: '직무 한 줄', hint: '이름 위', ph: 'Backend · Frontend Engineer'},
    {k: 'title', label: '짧은 직함', hint: '사이드바', ph: 'Backend Engineer'},
    {k: 'location', label: '지역', ph: '서울'},
    {k: 'photo', label: '프로필 사진', type: 'image', hint: '세로 사진 추천'},
    {k: 'intro', label: '자기소개', type: 'area', full: true, ph: '어떤 개발자인지 두세 문장으로 써 주세요.'},
    {k: 'phone', label: '전화번호', ph: '010-0000-0000', hint: '비우면 안 보여요'},
    {k: 'email', label: '이메일', ph: 'me@example.com', hint: '비우면 안 보여요'},
    {k: 'github', label: 'GitHub 주소', ph: 'https://github.com/아이디', full: true}]},
  {id: 'home', title: '핵심 지표 · 기술 스택 · 원칙', d: '첫 화면 소개 아래에 나와요.', fields: [
    {k: 'kpis', label: '핵심 지표', hint: '4개가 가장 보기 좋아요', type: 'list', item: T2('숫자', '설명', '32.5초 → 1.3초', '조회 속도 개선'), full: true},
    {k: 'stack', label: '기술 스택', type: 'chips', hint: '쉼표로 구분', ph: 'Python, FastAPI, React', full: true},
    {k: 'principles', label: '일하는 원칙', type: 'list', item: T2('제목', '설명'), full: true}]},
  {id: 'career', title: '경력', d: '회사별로 하나씩. 한 일은 한 줄에 하나씩 쓰면 목록이 돼요. **굵게** 처럼 감싸면 굵게 보여요.', fields: [
    {k: 'career', type: 'list', full: true, add: '회사 추가', head: v => [v && v.co, v && v.when], item: {type: 'obj', fields: [
      {k: 'co', label: '회사'}, {k: 'when', label: '기간', ph: '2024.03 ~ 현재'},
      {k: 'role', label: '직무', full: true},
      {k: 'items', label: '한 일', type: 'lines', hint: '한 줄에 하나', full: true},
      {k: 'rep', label: '대표 프로젝트 이름', hint: '선택', ph: '프로젝트 이름'},
      {k: 'repProject', label: '자세히 버튼으로 열 프로젝트', type: 'proj'},
      {k: 'repDemo', label: '데모 보기 버튼 보이기', type: 'bool'}]}}]},
  {id: 'edu', title: '학력 · 수상 · 교육', fields: [
    {k: 'edu', type: 'list', full: true, item: {type: 'tuple', cols: [{label: '구분', ph: '학력'}, {label: '이름', ph: '○○대학교 컴퓨터공학'}, {label: '기간 · 내용', ph: '2016.03 – 2022.02'}]}}]},
  {id: 'featured', title: '대표 프로젝트', d: '경력 아래 큰 카드로 나와요. 제목을 비우면 이 칸이 숨겨져요.', fields: [
    {k: 'featured', type: 'obj', full: true, fields: [
      {k: 'kicker', label: '윗줄', ph: '분야 · 기간 · 역할', full: true},
      {k: 'title', label: '제목', type: 'area', hint: '줄바꿈 가능', rows: 2, full: true},
      {k: 'body', label: '설명', type: 'area', full: true},
      {k: 'img', label: '대표 이미지', type: 'image', wide: true, full: true},
      {k: 'project', label: '자세히 보기로 열 프로젝트', type: 'proj'},
      {k: 'demo', label: '데모 해 보기 버튼 보이기', type: 'bool'},
      {k: 'fine', label: '작은 안내 문구', full: true}]},
    {k: 'demo', type: 'obj', full: true, label: '데모 링크', fields: [
      {k: 'url', label: '데모 주소', ph: 'https://…', full: true, hint: '비우면 데모 버튼이 모두 숨겨져요'},
      {k: 'title', label: '데모 이름', ph: '○○ 데모'}, {k: 'sub', label: '데모 설명', ph: '예시 데이터'}]}]},
  {id: 'projects', title: '프로젝트', d: '목록을 누르면 아래에서 자세한 내용이 올라와요.', fields: [
    {k: 'groups', type: 'obj', full: true, label: '묶음 이름', fields: [
      {k: 'featured', label: '첫 번째 묶음', ph: '핵심 실무'}, {k: 'additional', label: '두 번째 묶음', ph: '업무 설계 · 통합'},
      {k: 'semi', label: 'About me 아래 묶음', ph: '세미 프로젝트'}]},
    {k: 'projects', type: 'list', full: true, add: '프로젝트 추가', head: v => [v && v.name, v && v.when], item: {type: 'obj', fields: [
      {k: 'name', label: '프로젝트 이름', full: true},
      {k: 'g', label: '묶음', type: 'select', options: [['featured', '첫 번째 묶음'], ['additional', '두 번째 묶음'], ['semi', 'About me 아래 묶음']]},
      {k: 'kind', label: '분야', ph: 'Enterprise AI'},
      {k: 'when', label: '기간', ph: '2025.01 – 2025.06'}, {k: 'st', label: '상태', ph: '완료 / 운영 중 / 개발 중'},
      {k: 'short', label: '목록에 보일 한 줄', full: true},
      {k: 'call', label: '자세히 화면 첫 문장', type: 'area', rows: 2, full: true},
      {k: 'kpi', label: '숫자 카드', type: 'list', item: T2('숫자', '설명', '80/80', '품질 평가'), full: true},
      {k: 'sec', label: '내용 묶음', type: 'list', full: true, add: '내용 묶음 추가', item: {type: 'tuple', cols: [{label: '소제목', ph: '담당 범위'}, {label: '내용', type: 'lines', hint: '한 줄에 하나'}]}},
      {k: 'tech', label: '기술 · 역할', type: 'chips', hint: '쉼표로 구분', full: true},
      {k: 'note', label: '참고 문구', type: 'area', rows: 2, full: true},
      {k: 'demo', label: '데모 해 보기 버튼 보이기', type: 'bool'}]}}]},
  {id: 'focus', title: 'Engineering Focus', fields: [
    {k: 'focusIntro', label: '소개 문장', type: 'area', rows: 2, full: true},
    {k: 'focus', label: '집중 분야', type: 'list', full: true, item: {type: 'tuple', cols: [{label: '분야'}, {label: '설명'}, {label: '관련 프로젝트'}]}},
    {k: 'decisions', label: '기술적 의사결정과 문제 해결', type: 'list', full: true, item: T2('제목', '내용')},
    {k: 'focusNote', label: '작은 안내 문구', full: true}]},
  {id: 'skills', title: '기술', fields: [
    {k: 'skillsIntro', label: '소개 문장', type: 'area', rows: 2, full: true},
    {k: 'skills', type: 'list', full: true, add: '탭 추가', head: v => [v && v[0], v && v[1] && `${v[1].length}개`], item: {type: 'tuple', cols: [{label: '탭 이름', ph: 'Hard Skills'}, {label: '항목', type: 'list', item: T2('이름', '설명')}]}}]},
  {id: 'me', title: 'About me', fields: [
    {k: 'work', label: '이렇게 일해요', type: 'lines', hint: '한 줄에 하나', full: true},
    {k: 'likes', label: '좋아하는 것', type: 'list', full: true, item: T2('분류', '내용', '여행', '1년에 1번은 해외여행을 가요.')},
    {k: 'footer', label: '맨 아래 문구', full: true}]}
];

/* ---------- state ---------- */
let me = null, full = {ko: {}, en: {}}, lang = 'ko', dirty = false, saving = false;
const cur = () => full[lang] || (full[lang] = {});
const markDirty = () => { dirty = true; $('#savebar').classList.remove('idle'); $('#saveMsg').textContent = '저장하지 않은 내용이 있어요'; };
addEventListener('beforeunload', e => { if (dirty) { e.preventDefault(); e.returnValue = ''; } });

/* ---------- field builders ---------- */
const lb = (spec) => spec.label ? h('span', {class: 'lb'}, spec.label, spec.hint ? h('small', {}, spec.hint) : null) : null;
const projOptions = sel => {
  const ps = Array.isArray(cur().projects) ? cur().projects : [];
  const v = sel.value; sel.innerHTML = '';
  sel.append(h('option', {value: ''}, '없음'));
  ps.forEach((p, i) => sel.append(h('option', {value: String(i)}, `${i + 1}. ${(p && p.name) || '(이름 없음)'}`)));
  sel.value = v;
};
const autoGrow = t => { t.style.height = 'auto'; t.style.height = Math.min(600, t.scrollHeight + 2) + 'px'; };

function build(spec, get, set) {
  const t = spec.type || 'text';
  const wrap = h('div', {class: 'f' + (spec.full ? ' full' : '') + (t === 'bool' ? ' chk' : '')});
  if (t === 'text') {
    const i = h('input', {value: get() ?? '', placeholder: spec.ph || '', maxlength: spec.max || null, oninput: e => { set(e.target.value); markDirty(); }});
    wrap.append(lb(spec), i);
  } else if (t === 'area') {
    const a = h('textarea', {rows: spec.rows || 3, placeholder: spec.ph || '', oninput: e => { set(e.target.value); autoGrow(e.target); markDirty(); }});
    a.value = get() ?? ''; wrap.append(lb(spec), a); requestAnimationFrame(() => autoGrow(a));
  } else if (t === 'lines') {
    const a = h('textarea', {rows: 3, placeholder: spec.ph || '', oninput: e => { set(e.target.value.split('\n')); autoGrow(e.target); markDirty(); }});
    a.value = (Array.isArray(get()) ? get() : []).join('\n'); wrap.append(lb(spec), a); requestAnimationFrame(() => autoGrow(a));
  } else if (t === 'chips') {
    const i = h('textarea', {rows: 2, placeholder: spec.ph || '', oninput: e => { set(e.target.value.split(/[,\n]/).map(s => s.trim()).filter(Boolean)); autoGrow(e.target); markDirty(); }});
    i.value = (Array.isArray(get()) ? get() : []).join(', '); wrap.append(lb(spec), i); requestAnimationFrame(() => autoGrow(i));
  } else if (t === 'bool') {
    const c = h('input', {type: 'checkbox', onchange: e => { set(e.target.checked); markDirty(); }}); c.checked = !!get();
    const l = h('label', {class: 'f chk' + (spec.full ? ' full' : '')}, c, h('span', {class: 'lb'}, spec.label)); return l;
  } else if (t === 'select') {
    const s = h('select', {onchange: e => { set(e.target.value); markDirty(); }}, spec.options.map(([v, n]) => h('option', {value: v}, n)));
    s.value = get() || spec.options[0][0]; if (!get()) set(s.value); wrap.append(lb(spec), s);
  } else if (t === 'proj') {
    const s = h('select', {onfocus: e => projOptions(e.target), onmousedown: e => projOptions(e.target), onchange: e => { set(e.target.value === '' ? null : +e.target.value); markDirty(); }});
    s.append(h('option', {value: ''}, '없음'));
    const v = get(); projOptions(s); s.value = v == null || v === '' ? '' : String(v); wrap.append(lb(spec), s);
  } else if (t === 'image') {
    const img = h('img', {alt: '', class: spec.wide ? 'wide' : null});
    const u = h('input', {value: get() || '', placeholder: '이미지 주소 (https://…) 또는 올리기', oninput: e => { set(e.target.value.trim()); show(); markDirty(); }});
    const show = () => { const s = RS.safeUrl(get()); img.style.visibility = s ? 'visible' : 'hidden'; if (s) img.src = s; };
    const file = h('input', {type: 'file', accept: 'image/jpeg,image/png,image/webp', hidden: true, onchange: async e => {
      const f = e.target.files[0]; if (!f) return; up.disabled = true; up.textContent = '올리는 중…';
      try { const url = await RS.uploadPhoto(me, f, spec.wide ? 1600 : 900); set(url); u.value = url; show(); markDirty(); RS.toast('올렸어요. 저장을 눌러야 반영돼요.'); }
      catch (x) { RS.toast('올리지 못했어요: ' + x.message); }
      finally { up.disabled = false; up.textContent = '사진 올리기'; file.value = ''; }
    }});
    const up = h('button', {type: 'button', class: 'btn sm', onclick: () => file.click()}, '사진 올리기');
    const rm = h('button', {type: 'button', class: 'btn sm', onclick: () => { set(''); u.value = ''; show(); markDirty(); }}, '지우기');
    wrap.append(lb(spec), h('div', {class: 'ph'}, img, h('div', {class: 'col'}, u, h('div', {class: 'row2'}, up, rm, file))));
    show();
  } else if (t === 'obj') {
    const o = () => { let v = get(); if (!v || typeof v !== 'object' || Array.isArray(v)) { v = {}; set(v); } return v; };
    const g = h('div', {class: 'grid2'});
    spec.fields.forEach(fs => g.append(build(fs, () => o()[fs.k], v => { o()[fs.k] = v; })));
    if (spec.label) wrap.append(lb(spec)); wrap.append(g);
  } else if (t === 'tuple') {
    const o = () => { let v = get(); if (!Array.isArray(v)) { v = []; set(v); } return v; };
    const g = h('div', {class: 'cells', style: spec.cols.length > 1 && spec.cols.every(c => !c.type) ? `grid-template-columns:repeat(${spec.cols.length},minmax(0,1fr))` : null});
    spec.cols.forEach((c, i) => g.append(buildCell(c, i, o)));
    return g;
  } else if (t === 'list') {
    wrap.append(lb(spec), list(spec, get, set));
  }
  return wrap;
}
/* tuple cell: plain inputs show the label as a placeholder to keep rows compact */
function buildCell(c, i, o) {
  const spec = c.type ? c : {...c, ph: c.ph ? `${c.label} · 예) ${c.ph}` : c.label, label: null};
  return build(spec, () => o()[i], v => { o()[i] = v; });
}

function list(spec, get, set) {
  const box = h('div', {class: 'list'});
  const arr = () => { let v = get(); if (!Array.isArray(v)) { v = []; set(v); } return v; };
  const complex = spec.item.type === 'obj' || (spec.item.type === 'tuple' && spec.item.cols.some(c => c.type === 'list'));
  const draw = (openIdx) => {
    box.innerHTML = '';
    arr().forEach((v, i) => {
      const tools = h('span', {class: 'tools'},
        h('button', {type: 'button', title: '위로', 'aria-label': '위로', html: ic('up'), onclick: e => { e.stopPropagation(); if (i) { const a = arr(); [a[i - 1], a[i]] = [a[i], a[i - 1]]; markDirty(); draw(); } }}),
        h('button', {type: 'button', title: '아래로', 'aria-label': '아래로', html: ic('down'), onclick: e => { e.stopPropagation(); const a = arr(); if (i < a.length - 1) { [a[i + 1], a[i]] = [a[i], a[i + 1]]; markDirty(); draw(); } }}),
        h('button', {type: 'button', class: 'del', title: '삭제', 'aria-label': '삭제', html: ic('trash'), onclick: e => { e.stopPropagation(); const nm = complex && spec.head ? spec.head(v)[0] : ''; if (complex && !confirmDel(nm)) return; arr().splice(i, 1); markDirty(); draw(); }}));
      if (complex) {
        const [a, b] = spec.head ? spec.head(v) : [`#${i + 1}`, ''];
        const nm = h('span', {class: 'nm'}, a || '(새 항목)', b ? h('small', {}, b) : null);
        const it = h('div', {class: 'it' + (openIdx === i ? '' : ' closed')});
        const body = h('div', {class: 'it-b'});
        const fields = spec.item.type === 'obj' ? spec.item.fields.map(fs => build(fs, () => arr()[i][fs.k], x => { arr()[i][fs.k] = x; }))
          : spec.item.cols.map((c, ci) => build({...c, full: true}, () => arr()[i][ci], x => { arr()[i][ci] = x; }));
        body.append(...fields);
        body.addEventListener('input', () => { const [x, y] = spec.head ? spec.head(arr()[i]) : ['', '']; nm.firstChild.textContent = x || '(새 항목)'; });
        it.append(h('div', {class: 'it-h', onclick: () => it.classList.toggle('closed')}, nm, tools), body);
        box.append(it);
      } else {
        const cells = build(spec.item, () => arr()[i], x => { arr()[i] = x; });
        box.append(h('div', {class: 'it-row'}, cells.classList.contains('cells') ? cells : h('div', {class: 'cells'}, cells), tools));
      }
    });
    box.append(h('button', {type: 'button', class: 'add', html: ic('plus') + esc(spec.add || '추가'), onclick: () => {
      const a = arr(); a.push(spec.item.type === 'obj' ? {} : spec.item.type === 'tuple' ? [] : ''); markDirty(); draw(complex ? a.length - 1 : undefined);
      const last = box.querySelectorAll('.it, .it-row'); const el = last[last.length - 1]; if (el) { const f = el.querySelector('input,textarea'); if (f) f.focus(); }
    }}));
  };
  draw();
  return box;
}
const confirmDel = nm => window.confirm(`${nm ? `"${nm}"` : '이 항목'}을(를) 지울까요? 저장하기 전까지는 다시 불러오면 되돌릴 수 있어요.`);

/* ---------- page ---------- */
function render() {
  const app = $('#app'); app.innerHTML = '';
  const nav = h('nav', {class: 'ed-nav'}, SCHEMA.map(s => h('a', {href: '#s-' + s.id}, s.title)));
  const top = h('div', {class: 'ed-top'},
    h('span', {class: 'addr', html: `내 이력서 주소 <a href="${esc(RS.pageUrl(me.username))}" target="_blank" rel="noopener">${esc(location.host + RS.pageUrl(me.username))}</a>`}),
    h('div', {class: 'seg', role: 'tablist'}, [['ko', '한국어'], ['en', 'English']].map(([k, n]) => h('button', {type: 'button', class: lang === k ? 'on' : null, onclick: () => { lang = k; render(); scrollTo(0, 0); }}, n))));
  const main = h('div', {class: 'ed-main'}, top);
  if (lang === 'en' && !Object.keys(full.en || {}).some(k => { const v = full.en[k]; return v && (!Array.isArray(v) || v.length) && (typeof v !== 'object' || Array.isArray(v) || Object.keys(v).length); })) {
    main.append(h('div', {class: 'banner'}, h('span', {}, '영어 내용이 비어 있어요. 비워 두면 영어 화면에도 한국어 내용이 나와요.'),
      h('button', {type: 'button', class: 'btn sm', onclick: () => { full.en = JSON.parse(JSON.stringify(full.ko || {})); markDirty(); render(); RS.toast('한국어 내용을 복사했어요. 영어로 고쳐 주세요.'); }}, '한국어 내용 복사해서 시작')));
  } else if (lang === 'en') main.append(h('div', {class: 'banner'}, h('span', {}, '비워 둔 칸은 영어 화면에서 한국어 내용으로 보여요.')));
  SCHEMA.forEach(s => {
    const b = h('section', {class: 'box', id: 's-' + s.id}, h('h2', {}, s.title), s.d ? h('p', {class: 'd', html: esc(s.d).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')}) : null);
    const g = h('div', {class: 'grid2'});
    s.fields.forEach(fs => g.append(build(fs, () => cur()[fs.k], v => { cur()[fs.k] = v; })));
    b.append(g); main.append(b);
  });
  app.append(h('div', {class: 'ed'}, nav, main));
  /* highlight the section in view */
  const links = [...nav.querySelectorAll('a')], boxes = [...main.querySelectorAll('.box')];
  const spy = () => { let c = boxes[0]; for (const x of boxes) if (x.getBoundingClientRect().top < 160) c = x; links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + c.id)); };
  removeEventListener('scroll', window.__spy || (() => {})); window.__spy = spy; addEventListener('scroll', spy, {passive: true}); spy();
}

/* clean before saving (by the form description): trim text, drop empty lines and empty rows, keep tuple positions */
const isEmpty = v => v == null || v === '' || v === false || (Array.isArray(v) && v.every(isEmpty)) || (typeof v === 'object' && !Array.isArray(v) && Object.values(v).every(isEmpty));
const cleanBy = (spec, v) => {
  const t = spec.type || 'text';
  if (t === 'text' || t === 'area' || t === 'image') return typeof v === 'string' ? v.trim() : (v ?? '');
  if (t === 'lines' || t === 'chips') return (Array.isArray(v) ? v : []).map(x => String(x ?? '').trim()).filter(Boolean);
  if (t === 'obj') { const src = v && typeof v === 'object' ? v : {}, o = {...src}; spec.fields.forEach(fs => { const c = cleanBy(fs, src[fs.k]); if (isEmpty(c) && c !== false && c !== 0) delete o[fs.k]; else o[fs.k] = c; }); return o; }
  if (t === 'tuple') { const src = Array.isArray(v) ? v : []; return spec.cols.map((c, i) => cleanBy(c, src[i])); }
  if (t === 'list') return (Array.isArray(v) ? v : []).map(x => cleanBy(spec.item, x)).filter(x => !isEmpty(x));
  return v;
};
const cleanDoc = d => { const o = {...d}; SCHEMA.forEach(s => s.fields.forEach(fs => { const c = cleanBy(fs, d[fs.k]); if (isEmpty(c)) delete o[fs.k]; else o[fs.k] = c; })); return o; };

async function save() {
  if (saving) return; saving = true; $('#saveBtn').disabled = true; $('#saveMsg').textContent = '저장 중…';
  try {
    const doc = {ko: cleanDoc(full.ko || {}), en: cleanDoc(full.en || {})};
    await RS.saveResume(me, doc);
    dirty = false; $('#saveMsg').textContent = '저장했어요';
    RS.toast('저장했어요');
    setTimeout(() => { if (!dirty) $('#savebar').classList.add('idle'); }, 1600);
  } catch (x) { $('#saveMsg').textContent = '저장하지 못했어요'; RS.toast('저장하지 못했어요: ' + x.message); }
  finally { saving = false; $('#saveBtn').disabled = false; }
}
$('#saveBtn').addEventListener('click', save);
addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); if (dirty) save(); } });

const msg = (title, sub, acts = '') => { $('#app').innerHTML = `<div class="center-msg"><b>${esc(title)}</b><p>${esc(sub)}</p>${acts}</div>`; };
const blank = name => ({ko: {name: name || '', stack: [], groups: {featured: '핵심 실무', additional: '업무 설계 · 통합', semi: '세미 프로젝트'}}, en: {}});

(async () => {
  if (!RS.on) return msg('아직 준비 중이에요', '로그인 서버가 연결되면 여기서 이력서를 편집할 수 있어요.', '<a class="btn" href="/">첫 화면으로</a>');
  me = await RS.bindAccount();
  if (!me) { location.replace('/login.html'); return; }
  if (me.status !== 'approved') return msg(me.status === 'rejected' ? '가입이 승인되지 않았어요' : '가입 승인을 기다리고 있어요', '관리자가 승인하면 여기서 이력서를 쓸 수 있어요.', '<a class="btn" href="/">첫 화면으로</a>');
  $('#viewBtn').hidden = false; $('#viewBtn').href = RS.pageUrl(me.username);
  let row = null;
  try { row = await RS.loadResume(me.username); } catch (x) { return msg('불러오지 못했어요', RS.errMsg(x)); }
  if (row && row.doc && (row.doc.ko || row.doc.en)) full = {ko: row.doc.ko || {}, en: row.doc.en || {}};
  else if (me.username === String(RS.cfg.owner).toLowerCase() && window.PF_DEFAULT) { full = JSON.parse(JSON.stringify(window.PF_DEFAULT)); markDirty(); $('#saveMsg').textContent = '지금 사이트 내용을 불러왔어요. 저장하면 내 이력서로 저장돼요'; }
  else full = blank(me.display_name);
  render();
})();
})();
