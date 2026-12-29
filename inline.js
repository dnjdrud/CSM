/* In-page editing: the owner edits the resume where it stands. Each part gets 추가 (empty) or 편집 (filled); edits open a sheet. */
(() => {
'use strict';
const PF = window.PF; if (!PF || !window.RSForm) return;
const {ic, esc} = RS, F = RSForm, h = F.h;
const $ = s => document.querySelector(s);
const arr = v => Array.isArray(v) ? v : [];
const EN = RS.EN;
const T2 = (a, b, pa, pb) => ({type: 'tuple', cols: [{label: a, ph: pa}, {label: b, ph: pb}]});

/* ---------- what can be edited, and where its buttons go ---------- */
const PROJECT = {type: 'obj', fields: [
  {k: 'name', label: '프로젝트 이름', req: true, full: true},
  {k: 'kind', label: '분야', ph: 'Enterprise AI'}, {k: 'when', label: '기간', ph: '2025.01 – 2025.06'},
  {k: 'st', label: '상태', ph: '완료 / 운영 중 / 개발 중'}, {k: 'g', label: '묶음', type: 'select', options: [['featured', '첫 번째 묶음'], ['additional', '두 번째 묶음'], ['semi', 'About me 아래 (세미 프로젝트)']]},
  {k: 'short', label: '목록에 보일 한 줄', full: true, ph: '무엇을 해서 무엇이 좋아졌는지 한 줄로'},
  {k: 'call', label: '자세히 화면 첫 문장', type: 'area', rows: 2, full: true},
  {k: 'kpi', label: '숫자 카드', type: 'list', item: T2('숫자', '설명', '32.5초 → 1.3초', '조회 속도'), full: true},
  {k: 'sec', label: '내용', type: 'list', full: true, add: '내용 묶음 추가', item: {type: 'tuple', cols: [{label: '소제목', ph: '담당 범위'}, {label: '내용', type: 'lines', hint: '한 줄에 하나, **굵게**'}]}},
  {k: 'tech', label: '기술 · 역할', type: 'chips', full: true},
  {k: 'note', label: '참고 문구', type: 'area', rows: 2, full: true}]};
const BLOCKS = {
  basic: {title: '기본 정보', at: '#home .hero', has: d => d.name || d.intro || d.photo, fields: [
    {k: 'name', label: '이름', req: true, ph: '홍길동'}, {k: 'mark', label: '아이콘 글자', hint: '비우면 이름 첫 글자', max: 2},
    {k: 'headline', label: '직무 한 줄', hint: '이름 위', ph: 'Backend Engineer'}, {k: 'summary', label: '이름 아래 요약 한 줄', hint: '비우면 경력·학력으로 자동 계산', full: true, ph: '경력 2년 · ○○ 재직 · ○○대학교 컴퓨터공학'}, {k: 'title', label: '짧은 직함', hint: '사이드바'},
    {k: 'location', label: '지역', ph: '서울'}, {k: 'photo', label: '프로필 사진', type: 'image', hint: '세로 사진 추천'},
    {k: 'intro', label: '자기소개', type: 'area', full: true, ph: '어떤 개발자인지 두세 문장으로'},
    {k: 'phone', label: '전화번호', hint: '비우면 안 보여요'}, {k: 'email', label: '이메일', hint: '비우면 안 보여요'},
    {k: 'github', label: 'GitHub 주소', ph: 'https://github.com/아이디', full: true},
    {k: 'footer', label: '맨 아래 문구', full: true}]},
  kpis: {title: '핵심 지표', at: '#kpis', has: d => arr(d.kpis).length, fields: [{k: 'kpis', type: 'list', full: true, hint: '4개가 가장 보기 좋아요', startOne: true, item: T2('숫자', '설명', '약 550명', '매일 쓰는 사용자')}]},
  principles: {title: '일하는 원칙', at: '#principles', has: d => arr(d.principles).length, fields: [{k: 'principles', type: 'list', full: true, startOne: true, item: T2('제목', '설명')}]},
  career: {title: '경력', at: '#timeline', has: d => arr(d.career).length, fields: [{k: 'career', type: 'list', full: true, add: '회사 추가', startOne: true, head: v => [v && v.co, v && v.when], item: {type: 'obj', fields: [
    {k: 'co', label: '회사'}, {k: 'when', label: '기간', ph: '2024.03 ~ 현재'}, {k: 'role', label: '직무', full: true},
    {k: 'items', label: '한 일', type: 'lines', hint: '한 줄에 하나, **굵게**', full: true},
    {k: 'rep', label: '대표 프로젝트 이름', hint: '선택'}, {k: 'repProject', label: '자세히 버튼으로 열 프로젝트', type: 'proj'},
    {k: 'repDemo', label: '데모 써보기 버튼 보이기', type: 'bool'}]}}]},
  edu: {title: '학력 · 수상 · 교육', at: '#edu', has: d => arr(d.edu).length, fields: [{k: 'edu', type: 'list', full: true, startOne: true, item: {type: 'tuple', cols: [{label: '구분', ph: '학력'}, {label: '이름', ph: '○○대학교 컴퓨터공학'}, {label: '기간 · 내용', ph: '2016.03 – 2022.02'}]}}]},
  focus: {title: 'Engineering Focus', at: '#focusGrid', has: d => d.focusIntro || arr(d.focus).length || arr(d.decisions).length, fields: [
    {k: 'focusIntro', label: '소개 문장', type: 'area', rows: 2, full: true},
    {k: 'focus', label: '집중 분야', type: 'list', full: true, item: {type: 'tuple', cols: [{label: '분야'}, {label: '설명'}, {label: '관련 프로젝트'}]}},
    {k: 'decisions', label: '기술적 의사결정과 문제 해결', type: 'list', full: true, item: T2('제목', '내용')},
    {k: 'focusNote', label: '작은 안내 문구', full: true}]},
  skills: {title: '기술', at: '#skillGrid', has: d => arr(d.skills).length, fields: [
    {k: 'skillsIntro', label: '소개 문장', type: 'area', rows: 2, full: true},
    {k: 'skills', type: 'list', full: true, add: '탭 추가', startOne: true, head: v => [v && v[0], v && v[1] && `${v[1].length}개`], item: {type: 'tuple', cols: [{label: '탭 이름', ph: 'Hard Skills'}, {label: '항목', type: 'list', item: T2('이름', '설명')}]}}]},
  work: {title: '이렇게 일해요', at: '#work', has: d => arr(d.work).length, fields: [{k: 'work', type: 'lines', full: true, hint: '한 줄에 하나'}]},
  likes: {title: '좋아하는 것', at: '#likes', has: d => arr(d.likes).length, fields: [{k: 'likes', type: 'list', full: true, startOne: true, item: T2('분류', '내용', '여행', '1년에 1번은 해외여행을 가요.')}]}
};
const GROUPS = {featured: ['#featuredList', '첫 번째 묶음', '핵심 실무'], additional: ['#additional', '두 번째 묶음', '업무 설계 · 통합'], semi: ['#semi', '세미 프로젝트', '세미 프로젝트']};
const FEATURED = [
  {k: 'title', label: '제목', req: true, type: 'area', rows: 2, hint: '줄바꿈 가능', full: true},
  {k: 'kicker', label: '윗줄', ph: '분야 · 기간 · 역할', full: true},
  {k: 'images', label: '대표 이미지', req: true, type: 'images', hint: '1장 이상, 첫 장이 카드에 보여요', full: true},
  {k: 'body', label: '요약', type: 'area', rows: 3, full: true, hint: '카드에 보이는 짧은 소개'},
  {k: 'detail', label: '자세한 내용', type: 'rich', full: true, hint: '비우면 "자세히 보기" 버튼이 숨겨져요'},
  {k: 'fine', label: '작은 안내 문구', full: true}];

/* ---------- saving ---------- */
const full = () => PF.full || (PF.full = {ko: {}, en: {}});
const lang = RS.lang;
const cur = () => full()[lang] || (full()[lang] = {});
const allFields = () => [...Object.values(BLOCKS).flatMap(b => b.fields), {k: 'stack', type: 'chips'}, {k: 'projects', type: 'list', item: PROJECT}, {k: 'featured', type: 'obj', fields: FEATURED},
  {k: 'groups', type: 'obj', fields: [{k: 'featured'}, {k: 'additional'}, {k: 'semi'}]}];
const cleanDoc = d => { const o = {...d}; allFields().forEach(fs => { if (!(fs.k in o)) return; const c = F.cleanBy(fs, o[fs.k]); if (F.isEmpty(c)) delete o[fs.k]; else o[fs.k] = c; }); return o; };
let saving = Promise.resolve();
const save = async (msg = '저장했어요') => {
  const doc = {ko: cleanDoc(full().ko || {}), en: cleanDoc(full().en || {})};
  PF.full = doc;
  const terms = [...arr(doc.ko.stack), ...arr(doc.en.stack), ...arr(doc.ko.projects).flatMap(p => arr(p.tech)), ...arr(doc.en.projects).flatMap(p => arr(p.tech))];
  saving = saving.then(async () => {
    await RS.saveResume(PF.me, doc);
    if (terms.length) { try { await RS.sb.rpc('add_terms', {terms: [...new Set(terms)]}); F.addTermsLocal(terms); } catch {} }
  });
  try { await saving; PF.updated = new Date().toISOString(); RS.toast(msg); return true; }
  catch (x) { RS.toast('저장하지 못했어요: ' + x.message); saving = Promise.resolve(); return false; }
};

/* ---------- the sheet ---------- */
const sheet = h('dialog', {class: 'sheet edsheet', 'aria-label': '편집'});
document.body.append(sheet);
sheet.addEventListener('cancel', e => { if (sheet.dataset.dirty === '1' && !confirm('저장하지 않은 내용이 사라져요. 닫을까요?')) e.preventDefault(); });
const openSheet = ({title, build, onSave, onDelete, saveLabel = '저장'}) => {
  sheet.innerHTML = ''; sheet.dataset.dirty = '0';
  const err = h('p', {class: 'err', hidden: true});
  F.setContext({me: PF.me, projects: () => arr(cur().projects), onDirty: () => { sheet.dataset.dirty = '1'; err.hidden = true; }});
  const body = h('div', {class: 'ed-body'});
  const close = () => { if (sheet.dataset.dirty === '1' && !confirm('저장하지 않은 내용이 사라져요. 닫을까요?')) return; sheet.close(); };
  const saveBtn = h('button', {type: 'button', class: 'btn pri', onclick: async () => {
    err.hidden = true; const problem = onSave.validate && onSave.validate(); if (problem) { err.textContent = problem; err.hidden = false; return; }
    saveBtn.disabled = true; saveBtn.textContent = '저장 중…';
    onSave(); const ok = await save(); saveBtn.disabled = false; saveBtn.textContent = saveLabel;
    if (ok) { sheet.dataset.dirty = '0'; sheet.close(); PF.redraw(); }
  }}, saveLabel);
  sheet.append(h('div', {class: 'grab'}),
    h('div', {class: 'ed-head'}, h('b', {}, title), EN ? h('small', {class: 'pill'}, 'English') : null, h('button', {type: 'button', class: 'ib sheet-x2', 'aria-label': '닫기', html: ic('x'), onclick: close})),
    body,
    h('div', {class: 'ed-foot'}, onDelete ? h('button', {type: 'button', class: 'btn red', onclick: async () => { if (!confirm('이 항목을 지울까요?')) return; onDelete(); if (await save('지웠어요')) { sheet.close(); PF.redraw(); } }}, '삭제') : null, err, h('span', {class: 'sp'}), h('button', {type: 'button', class: 'btn', onclick: close}, '취소'), saveBtn));
  if (EN) body.append(h('p', {class: 'banner'}, '영어 화면을 편집하고 있어요. 비어 있던 칸에는 한국어 내용을 넣어 두었어요. 영어로 고쳐 주세요.'));
  build(body);
  sheet.showModal(); body.scrollTop = 0;
  const first = body.querySelector('input:not([type=checkbox]):not([type=file]),textarea,[contenteditable]'); if (first && innerWidth > 700) first.focus();
};
const clone = v => v == null ? v : JSON.parse(JSON.stringify(v));
const seed = k => { const v = cur()[k]; if (!F.isEmpty(v) || !EN) return clone(v); return clone((full().ko || {})[k]); };

/* block sheet: works on a copy, writes back on save */
const editBlock = key => {
  const b = BLOCKS[key]; const work = {}; b.fields.forEach(fs => { work[fs.k] = seed(fs.k); });
  const onSave = () => { b.fields.forEach(fs => { cur()[fs.k] = work[fs.k]; }); };
  if (key === 'basic') onSave.validate = () => !String(work.name || '').trim() ? '이름을 입력해 주세요' : '';
  openSheet({title: b.title, onSave, build: body => { const g = h('div', {class: 'grid2'}); b.fields.forEach(fs => g.append(F.build(fs, () => work[fs.k], v => { work[fs.k] = v; }))); body.append(g); }});
};

/* project sheet (add or edit one) */
const editProject = (i, group) => {
  const list = arr(cur().projects);
  const isNew = i == null;
  const work = isNew ? {g: group || 'featured'} : clone(list[i]) || {};
  if (!isNew && EN && F.isEmpty(work) && full().ko && arr(full().ko.projects)[i]) Object.assign(work, clone(full().ko.projects[i]));
  const onSave = () => {
    if (!cur().projects) cur().projects = (EN && arr((full().ko || {}).projects).length) ? clone(full().ko.projects) : [];
    const ps = cur().projects;
    if (isNew) {
      ps.push(work);
      const other = full()[EN ? 'ko' : 'en']; if (other && Array.isArray(other.projects) && other.projects.length) other.projects.push(clone(work));
    } else ps[i] = work;
  };
  onSave.validate = () => !String(work.name || '').trim() ? '프로젝트 이름을 입력해 주세요' : '';
  const onDelete = isNew ? null : () => {
    const ko = arr((full().ko || {}).projects), en = arr((full().en || {}).projects); const same = ko.length === en.length;
    cur().projects.splice(i, 1); const other = full()[EN ? 'ko' : 'en']; if (same && other && Array.isArray(other.projects)) other.projects.splice(i, 1);
  };
  openSheet({title: isNew ? (group === 'semi' ? '세미 프로젝트 추가' : '프로젝트 추가') : '프로젝트 편집', onSave, onDelete, saveLabel: isNew ? '등록' : '저장',
    build: body => { const g = h('div', {class: 'grid2'}); PROJECT.fields.forEach(fs => g.append(F.build(fs, () => work[fs.k], v => { work[fs.k] = v; }))); body.append(g); }});
};

/* group names */
const editGroups = () => {
  const work = seed('groups') || {};
  openSheet({title: '프로젝트 묶음 이름', onSave: () => { cur().groups = work; }, build: body => {
    const g = h('div', {class: 'grid2'});
    Object.entries(GROUPS).forEach(([k, [, lbl, ph]]) => g.append(F.build({k, label: lbl, ph}, () => work[k], v => { work[k] = v; })));
    body.append(g);
  }});
};

/* featured project: required image, board-style text, demo upload */
const demoNotice = () => new Promise(res => {
  const d = h('dialog', {class: 'sheet act notice'});
  d.append(h('div', {class: 'grab'}), h('p', {class: 'act-t'}, '데모 파일 올리기'),
    h('div', {class: 'notice-b', html: `<p>데모는 <b>백엔드 없이 브라우저에서 동작하는 정적 파일</b>로 직접 만들어 올려 주세요.</p><ul><li>HTML·CSS·JS와 이미지를 <b>zip 파일 하나</b>로 묶어 주세요. 첫 화면은 <b>index.html</b>이어야 해요.</li><li>50MB 이하, 실제 회사 데이터·비밀번호·API 키는 넣지 마세요. 예시 데이터만 써 주세요.</li><li>올리면 관리자가 확인한 뒤 사이트에 올려 드려요. 올라가면 대표 프로젝트에 <b>데모 써보기</b> 버튼이 생겨요.</li></ul>`}),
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
const editFeatured = () => {
  const work = seed('featured') || {};
  if (!arr(work.images).length && work.img) work.images = [work.img];
  const onSave = () => { delete work.img; delete work.project; cur().featured = work; };
  onSave.validate = () => !String(work.title || '').trim() ? '제목을 입력해 주세요' : (!arr(work.images).filter(Boolean).length ? '대표 이미지를 1장 이상 올려 주세요' : '');
  const has = !F.isEmpty(cur().featured);
  openSheet({title: has ? '대표 프로젝트 편집' : '대표 프로젝트 추가', saveLabel: has ? '저장' : '등록', onSave,
    onDelete: has ? () => { delete cur().featured; } : null,
    build: async body => {
      const g = h('div', {class: 'grid2'}); FEATURED.forEach(fs => g.append(F.build(fs, () => work[fs.k], v => { work[fs.k] = v; }))); body.append(g);
      const st = h('span', {class: 'hint'});
      const live = PF.demo;
      body.append(h('div', {class: 'demo-box'}, h('b', {}, '데모'),
        h('p', {class: 'hint'}, live ? `지금 공개된 데모: ${live.title || live.url}` : '데모가 있으면 "데모 써보기" 버튼이 생겨요. 개발자용 기능이에요.'),
        h('div', {class: 'row2'}, h('button', {type: 'button', class: 'btn sm', onclick: () => uploadDemo(st)}, live ? '새 데모 파일 올리기' : '데모 파일 올리기'), st)));
      try {
        const {data} = await RS.sb.from('demo_requests').select('file_name,status,created_at').eq('user_id', PF.me.id).eq('status', 'pending').order('created_at', {ascending: false}).limit(1);
        if (data && data[0]) st.textContent = `관리자 확인 중 · ${data[0].file_name || ''}`;
      } catch {}
    }});
};

/* ---------- tools on the page ---------- */
const tool = (label, data, icon = 'pen') => `<button type="button" class="edbtn" ${data}>${ic(icon)}<span>${esc(label)}</span></button>`;
const place = (sel, html, where = 'beforebegin') => { const e = $(sel); if (e) e.insertAdjacentHTML(where, `<div class="edtools">${html}</div>`); };
let stackTimer;
const drawTools = d => {
  document.querySelectorAll('.edtools,.edempty,.chipin.stack').forEach(e => e.remove());
  document.body.classList.toggle('editing', PF.editing);
  if (!PF.editing) { $('#chips').hidden = false; return; }
  Object.entries(BLOCKS).forEach(([k, b]) => {
    const has = !!b.has(d);
    place(b.at, tool(has ? '편집' : '추가', `data-edit="${k}"`, has ? 'pen' : 'plus') + `<small>${esc(b.title)}</small>`);
    if (!has && k !== 'basic') { const e = $(b.at); if (e) e.insertAdjacentHTML('afterbegin', `<div class="edempty">아직 없어요</div>`); }
  });
  if (!b4(d)) { const t = document.querySelector('#home .hero .ttl'); if (t && !t.textContent) t.textContent = '이름을 입력해 주세요'; }
  /* stack: type and press Enter */
  const ch = $('#chips'); ch.hidden = true; $('[data-need=stack]').hidden = false;
  const w = F.chips(() => cur().stack || (EN ? clone((full().ko || {}).stack) : []), v => { cur().stack = v; }, {ph: '기술 이름을 입력하고 Enter (예: React)', onChange: () => { clearTimeout(stackTimer); stackTimer = setTimeout(() => save('기술 스택을 저장했어요'), 900); }});
  w.classList.add('stack'); ch.insertAdjacentElement('afterend', w);
  /* featured */
  const hasF = !!(d.featured && d.featured.title);
  place('#featured .feat', tool(hasF ? '편집' : '추가', 'data-edfeat', hasF ? 'pen' : 'plus') + '<small>대표 이미지 1장 이상 필수</small>');
  /* projects: 추가 per group, rows open the editor */
  Object.entries(GROUPS).forEach(([g, [sel]]) => {
    place(sel, tool('추가', `data-addp="${g}"`, 'plus') + tool('묶음 이름', 'data-edgroups', 'pen'));
    const el = $(sel); if (el && !el.children.length) el.insertAdjacentHTML('afterbegin', '<div class="edempty">아직 없어요</div>');
    document.querySelectorAll(`${sel} .row[data-p]`).forEach(r => { if (!r.querySelector('.edtag')) r.insertAdjacentHTML('beforeend', `<span class="edtag">${ic('pen')}편집</span>`); });
  });
  document.querySelectorAll('[data-f="groups.featured"],[data-f="groups.additional"],[data-f="groups.semi"]').forEach(e => { if (!e.textContent) e.textContent = GROUPS[e.dataset.f.split('.')[1]][2]; });
};
const b4 = d => d.name;
PF.onDraw = drawTools;

document.addEventListener('click', e => {
  if (!PF.editing) return;
  const a = e.target.closest('[data-edit]'); if (a) { editBlock(a.dataset.edit); return; }
  if (e.target.closest('[data-edfeat]')) { editFeatured(); return; }
  if (e.target.closest('[data-edgroups]')) { editGroups(); return; }
  const ap = e.target.closest('[data-addp]'); if (ap) { editProject(null, ap.dataset.addp); return; }
  const r = e.target.closest('#doc .row[data-p]'); if (r) { e.preventDefault(); e.stopPropagation(); editProject(+r.dataset.p); }
}, true);

PF.toggleEdit = force => {
  PF.editing = force == null ? !PF.editing : !!force;
  const b = $('#editBtn'); if (b) { b.classList.toggle('pri', PF.editing); b.querySelector('span').textContent = PF.editing ? '편집 끝내기' : RS.T('editShort'); }
  const u = new URL(location.href); if (PF.editing) u.searchParams.set('edit', '1'); else u.searchParams.delete('edit'); history.replaceState(null, '', u.href);
  PF.redraw();
  if (PF.editing) RS.toast(EN ? '편집 모드예요 · 영어 화면을 고쳐요' : '편집 모드예요 · 바꿀 칸의 편집이나 추가를 누르세요');
};
})();
