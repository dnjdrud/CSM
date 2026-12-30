/* Blocks: every page is a stack of blocks. This file knows the block types, draws them (view and edit), and turns the old fixed resume into blocks. */
(() => {
'use strict';
const {esc, safeUrl, ic} = RS;
const arr = v => Array.isArray(v) ? v : [];
const val = (o, path) => String(path).split('.').reduce((a, k) => (a == null ? a : a[k]), o);
const uid = () => Math.random().toString(36).slice(2, 8);
const filled = it => typeof it === 'string' ? !!it.trim() : !!it && Object.entries(it).some(([k, v]) => k !== 'repDemo' && (typeof v === 'string' ? v.trim() : Array.isArray(v) ? v.some(filled) : false));
const fmt = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>');

/* ---------- catalog: name, picker group, empty block, shape options ---------- */
const BG = [['white', '흰색'], ['soft', '연한 색'], ['dark', '짙은 색'], ['none', '없음']];
const NUM = [['num', '01 02'], ['none', '없음']];
const CAT = {
  heading: {name: '제목', grp: '글', kw: 'heading title 섹션 소제목', make: () => ({text: '', size: 'big'}), looks: {size: [['big', '큰 제목 (메뉴에 보여요)'], ['mid', '중간 제목'], ['small', '작은 제목']]}},
  text: {name: '문단', grp: '글', kw: 'text paragraph 글 설명', make: () => ({text: ''}), looks: {lay: [['normal', '보통'], ['lead', '크게 · 흐리게'], ['fine', '작게']]}},
  list: {name: '글머리 목록', grp: '글', kw: 'list bullet 목록', make: () => ({items: ['']}), looks: {lay: [['bullet', '점'], ['num', '번호'], ['rows', '줄 상자']]}},
  quote: {name: '인용', grp: '글', kw: 'quote 후기 추천', make: () => ({text: '', who: ''})},
  cards: {name: '카드 묶음', grp: '정리', kw: 'cards 카드 원칙 강점 역량', make: () => ({items: [{title: '', body: ''}, {title: '', body: ''}, {title: '', body: ''}]}), looks: {lay: [['c3', '카드 3열'], ['c2', '카드 2열'], ['c4', '카드 4열'], ['list', '목록']], bg: BG, num: NUM}},
  stats: {name: '숫자', grp: '정리', kw: 'stats number kpi 성과 지표', make: () => ({items: [{v: '', l: ''}, {v: '', l: ''}, {v: '', l: ''}]}), looks: {bg: BG}},
  bars: {name: '막대 비교', grp: '정리', kw: 'bar chart 그래프 비율', make: () => ({items: [{l: '', t: '50%'}, {l: '', t: '30%'}]}), looks: {bg: BG}},
  steps: {name: '단계', grp: '정리', kw: 'steps process 과정 흐름', make: () => ({items: [{title: '', body: ''}, {title: '', body: ''}, {title: '', body: ''}]}), looks: {bg: BG, num: NUM}},
  table: {name: '표', grp: '정리', kw: 'table 표', make: () => ({head: true, rows: [['', ''], ['', '']]}), looks: {bg: BG}},
  timeline: {name: '타임라인', grp: '정리', kw: 'timeline career 경력 학력 이력', make: () => ({items: [{when: '', title: '', sub: '', lines: []}]}), looks: {lay: [['rows', '기간 + 내용'], ['compact', '한 줄씩'], ['cards', '카드']], bg: BG}},
  callout: {name: '강조 상자', grp: '정리', kw: 'callout note 강조 안내', make: () => ({title: '', text: ''}), looks: {bg: [['dark', '짙은 색'], ['soft', '연한 색'], ['white', '흰색']]}},
  divider: {name: '구분선', grp: '정리', kw: 'divider line 구분', make: () => ({})},
  tabs: {name: '탭 묶음', grp: '정리', kw: 'tabs 탭 기술 skills', make: () => ({tabs: [{name: '', items: [{title: '', body: ''}]}]})},
  image: {name: '이미지', grp: '미디어 · 연결', kw: 'image picture 사진 그림 대표', make: () => ({src: '', lay: 'full'}), looks: {lay: [['full', '크게'], ['side', '이미지 + 글 나란히']], bg: BG}},
  gallery: {name: '갤러리', grp: '미디어 · 연결', kw: 'gallery images 사진들 작업물', make: () => ({imgs: []}), looks: {lay: [['c3', '3열'], ['c2', '2열'], ['c4', '4열']]}},
  link: {name: '영상 · 링크', grp: '미디어 · 연결', kw: 'link video youtube 데모 버튼 url', make: () => ({label: '', url: '', style: 'button'}), looks: {style: [['button', '버튼'], ['card', '링크 카드'], ['video', '영상 (YouTube · Vimeo)']]}},
  projects: {name: '프로젝트 목록', grp: '미디어 · 연결', kw: 'projects 프로젝트 사례 case', make: () => ({ids: []}), looks: {lay: [['rows', '목록'], ['cards', '카드']]}},
  profile: {name: '사진 + 소개', grp: '소개', kw: 'profile 프로필 이름 소개 사진', make: () => ({photo: '', kicker: '', name: '', intro: ''})},
  cover: {name: '표지', grp: '소개', kw: 'cover 표지 큰 제목 hero', make: () => ({kicker: '', title: '', text: ''}), looks: {bg: [['dark', '짙은 색'], ['soft', '연한 색'], ['white', '흰색']]}},
  tags: {name: '태그', grp: '소개', kw: 'tags 기술 스택 툴 키워드', make: () => ({items: []})},
  contact: {name: '연락처', grp: '소개', kw: 'contact 연락 전화 메일 이메일', make: () => ({phone: '', email: '', links: []})}
};
const GROUPS = ['글', '정리', '미디어 · 연결', '소개'];

/* ---------- labels used when turning the old resume into blocks ---------- */
const L = {
  ko: {stack: '기술 스택', principles: '일하는 원칙', career: '경력', edu: '학력 · 수상 · 교육', featured: '대표 프로젝트', projects: '프로젝트', decisions: '기술적 의사결정과 문제 해결', skills: '기술', work: '이렇게 일해요', likes: '좋아하는 것', semiSub: '교육 · 팀 · 사이드', contact: '연락', tech: '기술 · 역할', tryDemo: '데모 써보기', home: '홈'},
  en: {stack: 'Tech stack', principles: 'How I work', career: 'Experience', edu: 'Education · Awards · Training', featured: 'Featured project', projects: 'Projects', decisions: 'Technical decisions and problem solving', skills: 'Skills', work: 'How I work', likes: 'What I enjoy', semiSub: 'Training · Team · Side', contact: 'Contact', tech: 'Tech · Role', tryDemo: 'Try the demo', home: 'Home'}
};
const B = (t, o = {}) => ({id: uid(), t, ...o});

/* old fixed resume (one language) -> {v:2, pages} */
const fromLegacy = (d, lang) => {
  d = d || {}; const l = L[lang] || L.ko;
  const P = arr(d.projects); const pid = P.map(() => 'p' + uid());
  const pages = P.map((p, i) => {
    const bl = [];
    bl.push(B('stats', {items: arr(p.kpi).length ? p.kpi.map(k => ({v: k[0] || '', l: k[1] || ''})) : [{v: '', l: ''}, {v: '', l: ''}, {v: '', l: ''}]}));
    arr(p.sec).forEach(s => { bl.push(B('heading', {text: s[0] || '', size: 'small'})); bl.push(B('list', {items: arr(s[1]).slice()})); });
    bl.push(B('heading', {text: l.tech, size: 'small', fixed: true})); bl.push(B('tags', {items: arr(p.tech).slice()}));
    bl.push(B('callout', {text: p.note || '', look: {bg: 'soft'}}));
    if (p.demo) bl.push(B('link', {label: l.tryDemo, useDemo: true, style: 'button'}));
    return {id: pid[i], title: p.name || '', short: p.short || '', cat: p.kind || '', when: p.when || '', st: p.st || '', lead: p.call || '', cover: '', blocks: bl};
  });
  const ids = g => P.map((p, i) => ((p.g || 'featured') === g ? pid[i] : null)).filter(Boolean);
  const H = (text, size = 'mid', o = {}) => B('heading', {text, size, ...o});
  const h = [];
  if (d.name || d.intro || d.photo || d.headline) h.push(B('profile', {photo: d.photo || '', kicker: d.headline || '', name: d.name || '', intro: d.intro || '', mark: d.mark || '', title: d.title || '', location: d.location || '', sum: d.summary || ''}));
  if (arr(d.kpis).length) h.push(B('stats', {items: d.kpis.map(k => ({v: k[0] || '', l: k[1] || ''}))}));
  if (arr(d.stack).length) h.push(H(l.stack), B('tags', {items: d.stack.slice()}));
  if (arr(d.principles).length) h.push(H(l.principles), B('cards', {items: d.principles.map(p => ({title: p[0] || '', body: p[1] || ''})), look: {lay: 'list', num: 'num'}}));
  if (arr(d.career).length || arr(d.edu).length) {
    h.push(H(l.career, 'big', {icon: 'brief'}));
    if (arr(d.career).length) h.push(B('timeline', {items: d.career.map(c => ({when: c.when || '', title: c.co || '', sub: c.role || '', lines: arr(c.items).slice(), rep: c.rep || '', repDemo: !!c.repDemo, repPage: c.repProject != null && c.repProject !== '' && pid[c.repProject] ? pid[c.repProject] : ''})), fold: true}));
    if (arr(d.edu).length) h.push(H(l.edu), B('timeline', {items: d.edu.map(r => ({when: r[0] || '', title: r[1] || '', sub: r[2] || '', lines: []})), look: {lay: 'compact'}}));
  }
  const f = d.featured || {};
  if (f.title) {
    h.push(H(l.featured, 'big', {icon: 'star'}));
    h.push(B('image', {src: arr(f.images)[0] || f.img || '', lay: 'side', kicker: f.kicker || '', title: f.title || '', text: f.body || '', fine: f.fine || '', btns: f.demo !== false && d.demo ? [{label: l.tryDemo, to: 'demo'}] : []}));
  }
  const gr = d.groups || {};
  if (ids('featured').length || ids('additional').length) {
    h.push(H(l.projects, 'big', {icon: 'folder'}));
    if (ids('featured').length) h.push(H(gr.featured || ''), B('projects', {ids: ids('featured')}));
    if (ids('additional').length) h.push(H(gr.additional || ''), B('projects', {ids: ids('additional')}));
  }
  if (d.focusIntro || arr(d.focus).length || arr(d.decisions).length) {
    h.push(H('Engineering Focus', 'big', {icon: 'target'}));
    if (d.focusIntro) h.push(B('text', {text: d.focusIntro, look: {lay: 'lead'}}));
    if (arr(d.focus).length) h.push(B('cards', {items: d.focus.map(x => ({label: x[0] || '', title: x[1] || '', body: x[2] || ''})), look: {lay: 'list', num: 'none'}}));
    if (arr(d.decisions).length) h.push(H(l.decisions), B('cards', {items: d.decisions.map(x => ({title: x[0] || '', body: x[1] || ''})), look: {lay: 'list', num: 'none'}}));
    if (d.focusNote) h.push(B('text', {text: d.focusNote, look: {lay: 'fine'}}));
  }
  if (arr(d.skills).length) {
    h.push(H(l.skills, 'big', {icon: 'code'}));
    if (d.skillsIntro) h.push(B('text', {text: d.skillsIntro, look: {lay: 'lead'}}));
    h.push(B('tabs', {tabs: d.skills.map(s => ({name: s[0] || '', items: arr(s[1]).map(x => ({title: x[0] || '', body: x[1] || ''}))}))}));
  }
  const links = d.github ? [{label: 'GitHub', url: d.github}] : [];
  if (arr(d.work).length || arr(d.likes).length || ids('semi').length || d.phone || d.email || links.length) {
    h.push(H('About me', 'big', {icon: 'user'}));
    if (arr(d.work).length) h.push(H(l.work), B('list', {items: d.work.slice(), look: {lay: 'rows'}}));
    if (arr(d.likes).length) h.push(H(l.likes), B('cards', {items: d.likes.map(x => ({label: x[0] || '', title: '', body: x[1] || ''})), look: {lay: 'list', num: 'none'}}));
    if (ids('semi').length) h.push(H(gr.semi || '', 'mid', {sub: l.semiSub}), B('projects', {ids: ids('semi')}));
    if (d.phone || d.email || links.length) h.push(H(l.contact), B('contact', {phone: d.phone || '', email: d.email || '', links}));
  }
  return {v: 2, footer: d.footer || '', demo: d.demo || null, pages: [{id: 'home', title: l.home, blocks: h}, ...pages]};
};
/* empty page in the same layout as the owner's resume: new accounts start here and only fill it in */
const skeleton = lang => {
  const l = L[lang] || L.ko, en = lang === 'en';
  const H = (text, size = 'mid', o = {}) => B('heading', {text, size, ...o});
  const E2 = () => ({title: '', body: ''});
  return [
    B('profile', {photo: '', kicker: '', name: '', intro: ''}),
    B('stats', {items: [{v: '', l: ''}, {v: '', l: ''}, {v: '', l: ''}, {v: '', l: ''}]}),
    H(l.stack), B('tags', {items: []}),
    H(l.principles), B('cards', {items: [E2(), E2(), E2()], look: {lay: 'list', num: 'num'}}),
    H(l.career, 'big', {icon: 'brief'}), B('timeline', {items: [{when: '', title: '', sub: '', lines: ['']}], fold: true}),
    H(l.edu), B('timeline', {items: [{when: en ? 'Education' : '학력', title: '', sub: '', lines: []}], look: {lay: 'compact'}}),
    H(l.featured, 'big', {icon: 'star'}), B('image', {src: '', lay: 'side', kicker: '', title: '', text: '', fine: '', btns: []}),
    H(l.projects, 'big', {icon: 'folder'}), H(''), B('projects', {ids: []}), H(''), B('projects', {ids: []}),
    H('Focus', 'big', {icon: 'target'}), B('text', {text: '', look: {lay: 'lead'}}), B('cards', {items: [{label: '', title: '', body: ''}], look: {lay: 'list', num: 'none'}}),
    H(en ? 'Decisions and problem solving' : '의사결정과 문제 해결'), B('cards', {items: [E2()], look: {lay: 'list', num: 'none'}}),
    H(l.skills, 'big', {icon: 'code'}), B('text', {text: '', look: {lay: 'lead'}}), B('tabs', {tabs: [{name: 'Hard Skills', items: [E2()]}, {name: 'Soft Skills', items: [E2()]}, {name: 'Tools', items: [E2()]}]}),
    H('About me', 'big', {icon: 'user'}), H(l.work), B('list', {items: [''], look: {lay: 'rows'}}),
    H(l.likes), B('cards', {items: [{label: '', title: '', body: ''}], look: {lay: 'list', num: 'none'}}),
    H(en ? 'Side projects' : '세미 프로젝트', 'mid', {sub: l.semiSub}), B('projects', {ids: []}),
    H(l.contact), B('contact', {phone: '', email: '', links: []})
  ];
};
/* a project page in the owner's format: numbers, 내용 묶음 (title + lines), 기술 · 역할, a note */
const pageSkeleton = lang => { const l = L[lang] || L.ko; return [B('stats', {items: [{v: '', l: ''}, {v: '', l: ''}, {v: '', l: ''}]}), B('gallery', {imgs: [], look: {lay: 'c2'}}), B('heading', {text: lang === 'en' ? 'My part' : '담당 범위', size: 'small'}), B('list', {items: ['']}), B('heading', {text: l.tech, size: 'small', fixed: true}), B('tags', {items: []}), B('callout', {text: '', look: {bg: 'soft'}})]; };
const isV2 = d => !!(d && d.v === 2 && Array.isArray(d.pages));
const emptyDoc = () => ({v: 2, pages: [{id: 'home', title: '홈', blocks: []}]});
/* the whole saved document {ko, en} -> both languages as blocks */
/* every project page has a photo slot right after its numbers (empty = not shown) */
const fixPages = doc => { arr(doc && doc.pages).forEach(p => { if (p.id === 'home' || arr(p.blocks).some(b => b.t === 'gallery')) return;
  p.blocks = arr(p.blocks); const at = p.blocks.findIndex(b => b.t === 'stats'); p.blocks.splice(at + 1, 0, B('gallery', {imgs: [], look: {lay: 'c2'}})); }); return doc; };
const normalize = full => {
  full = full || {};
  if (isV2(full.ko) || isV2(full.en)) return {ko: fixPages(isV2(full.ko) ? full.ko : emptyDoc()), en: isV2(full.en) ? fixPages(full.en) : null};
  const ko = full.ko || {}, en = full.en || {};
  const hasKo = Object.keys(ko).length, hasEn = Object.keys(en).length;
  return {ko: fixPages(hasKo ? fromLegacy(ko, 'ko') : emptyDoc()), en: hasEn ? fixPages(fromLegacy(RS.pick(full, 'en'), 'en')) : null};
};

/* ---------- finding things ---------- */
const allBlocks = doc => arr(doc && doc.pages).flatMap(p => arr(p.blocks));
const first = (doc, t) => allBlocks(doc).find(b => b.t === t);
const ym = t => { const m = String(t || '').match(/(\d{4})\s*[.\-/년]\s*(\d{1,2})/); return m ? +m[1] * 12 + (+m[2] - 1) : null; };
/* "경력 1년 10개월 · 회사 재직 · 학교" from the first timeline */
const autoSum = (doc, en) => {
  const tls = allBlocks(doc).filter(b => b.t === 'timeline');
  const now = new Date(), nowM = now.getFullYear() * 12 + now.getMonth(); const got = new Set(); let cur = '';
  const main = tls.find(b => arr(b.items).some(c => ym(c.when) != null && /~|–|—| - /.test(c.when || '')));
  arr(main && main.items).forEach(c => {
    const parts = String(c.when || '').split(/~|–|—| - /); const a = ym(parts[0]); if (a == null) return;
    const open = parts.length < 2 || /현재|재직|present|now|current/i.test(parts[1]); const b = open ? nowM : ym(parts[1]);
    if (b == null || b < a) return; for (let x = a; x < (open ? b + 1 : b); x++) got.add(x);
    if (open && !cur) cur = c.title || '';
  });
  const out = []; const months = got.size;
  if (months) { const y = Math.floor(months / 12), m = months % 12; out.push(en ? `${y ? `${y} yr${y > 1 ? 's' : ''} ` : ''}${m ? `${m} mo` : ''}`.trim() + ' experience' : `경력 ${y ? y + '년 ' : ''}${m ? m + '개월' : ''}`.trim()); }
  if (cur) out.push(en ? `Now at ${cur}` : `${cur} 재직`);
  const ed = tls.flatMap(b => arr(b.items)).find(r => /^(학력|education|degree)$/i.test(String(r.when || '').trim())); if (ed && ed.title) out.push(ed.title);
  return out.join(' · ');
};
const contactOf = doc => { const c = first(doc, 'contact') || {}; const gh = arr(c.links).find(x => /github/i.test(x.url || x.label || '')); return {phone: c.phone || '', email: c.email || '', github: gh ? gh.url : '', links: arr(c.links)}; };
const profileOf = doc => first(doc, 'profile') || {};
const coverOf = doc => first(doc, 'cover') || {};
const pageById = (doc, id) => arr(doc && doc.pages).find(p => p.id === id);
const isYouTube = u => { const m = String(u || '').match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{6,})/); return m ? `https://www.youtube-nocookie.com/embed/${m[1]}` : (String(u || '').match(/vimeo\.com\/(\d+)/) ? `https://player.vimeo.com/video/${RegExp.$1}` : ''); };

/* ---------- drawing ---------- */
const look = (b, k, def) => (b.look && b.look[k]) || (k === 'lay' && b.lay) || def;
const draw = (doc, page, c) => {
  /* c = {ed, en, demo, T, tab: {}} */
  const E = !!c.ed;
  const tx = (b, k, tag = 'span', cls = '', ph = '', base = b) => {
    const v = val(base, k); if (!E && !v) return '';
    return `<${tag}${cls ? ` class="${cls}"` : ''}${E ? ` data-k="${esc(k)}" data-ph="${esc(ph)}"` : ''}>${fmt(v || '')}</${tag}>`;
  };
  const x = path => E ? `<button type="button" class="ed-x" data-del="${esc(path)}" aria-label="지우기" title="지우기">${ic('x')}</button>` : '';
  const grip = path => E ? ` data-item="${esc(path)}"` : '';
  const add = (path, label) => E ? `<button type="button" class="ed-add" data-add="${esc(path)}">${ic('plus')}<span>${esc(label)}</span></button>` : '';
  const lines = (b, key, base = b, cls = '') => {
    const items = arr(val(base, key));
    if (!E) return items.filter(Boolean).length ? `<ul${cls ? ` class="${cls}"` : ''}>${items.filter(Boolean).map(s => `<li>${fmt(s)}</li>`).join('')}</ul>` : '';
    return `<ul class="${cls} ed-lines" data-lines="${esc(key)}">${items.map((s, i) => `<li data-k="${esc(key)}.${i}" data-ph="한 줄 쓰고 Enter">${fmt(s)}</li>`).join('')}</ul>${add(key, '한 줄 추가')}`;
  };
  const demoUrl = () => (c.demo && safeUrl(c.demo.url)) || '';
  const btnHtml = bt => {
    const to = String(bt.to || (bt.kind === 'demo' ? 'demo' : bt.kind === 'page' ? 'page:' + (bt.page || '') : bt.url) || '');
    if (to === 'demo') return demoUrl() ? `<button type="button" class="btn pri" data-demo>${esc(bt.label || c.T('tryDemo'))}</button>` : '';
    if (to.startsWith('page:')) return pageById(doc, to.slice(5)) ? `<button type="button" class="btn" data-pg="${esc(to.slice(5))}">${esc(bt.label || c.T('detailMore'))}</button>` : '';
    const u = safeUrl(to); return u ? `<a class="btn" href="${esc(u)}" target="_blank" rel="noopener">${esc(bt.label || u)}</a>` : '';
  };
  const imgPh = (k, label, cls = '') => E ? `<button type="button" class="ed-img ${cls}" data-img="${esc(k)}">${ic('img')}<span>${esc(label)}</span></button>` : '';
  const R = {
    heading: b => {
      const s = b.size || 'big';
      const sub = b.sub || E ? ` ${tx(b, 'sub', 'small', '', '작은 설명 (선택)')}` : '';
      if (s === 'big') return `<h2 class="h big" id="s-${esc(b.id)}">${tx(b, 'text', 'span', '', '큰 제목')}</h2>`;
      if (s === 'small') return `<h4 class="h sm">${tx(b, 'text', 'span', '', '작은 제목')}${sub}</h4>`;
      return `<h3 class="h">${tx(b, 'text', 'span', '', '제목')}${sub}</h3>`;
    },
    text: b => tx(b, 'text', 'p', {lead: 'sub', fine: 'fine'}[look(b, 'lay')] || 'b-p', '글을 쓰세요. **굵게**도 돼요.'),
    list: b => {
      const lay = look(b, 'lay', 'bullet');
      if (lay === 'rows') {
        const items = arr(b.items); if (!E && !items.filter(Boolean).length) return '';
        return `<div class="rows" ${E ? 'data-lines="items"' : ''}>${items.map((s, i) => !E && !s ? '' : `<div class="row"${grip('items.' + i)}><span class="tx" ${E ? `data-k="items.${i}" data-ph="한 줄 쓰고 Enter"` : ''}>${fmt(s)}</span>${x('items.' + i)}</div>`).join('')}</div>${add('items', '한 줄 추가')}`;
      }
      const h = lines(b, 'items', b, 'b-ul' + (lay === 'num' ? ' num' : ''));
      return h;
    },
    quote: b => `<blockquote class="b-quote">${tx(b, 'text', 'p', '', '인용할 말')}${tx(b, 'who', 'cite', '', '누가 한 말인지 (선택)')}</blockquote>`,
    cards: b => {
      const lay = look(b, 'lay', 'c3'), num = look(b, 'num', lay === 'list' ? 'none' : 'num') === 'num';
      const items = arr(b.items).filter(it => E || filled(it));
      const wide = items.some(it => String(it.label || '').length > 6);
      if (lay === 'list') return `<div class="rows${wide ? ' lab-wide' : ''}" data-col="items">${items.map((it, i) => `<div class="row"${grip('items.' + i)}>${num ? `<span class="lab n">${String(i + 1).padStart(2, '0')}</span>` : (it.label || E ? sub(it, i, 'label', 'span', 'lab', '분류') : '')}<span class="tx">${sub(it, i, 'title', 'b', '제목')}${sub(it, i, 'body', 'small', '설명')}</span>${x('items.' + i)}</div>`).join('')}</div>${add('items', '항목 추가')}`;
      return `<div class="b-cards ${lay}" data-col="items">${items.map((it, i) => `<div class="b-card"${grip('items.' + i)}>${num ? `<span class="b-num">${String(i + 1).padStart(2, '0')}</span>` : sub(it, i, 'label', 'span', 'b-num', '윗줄 (선택)')}${sub(it, i, 'title', 'b', '제목')}${sub(it, i, 'body', 'p', '설명')}${x('items.' + i)}</div>`).join('')}${E ? `<button type="button" class="ed-add card" data-add="items">${ic('plus')}<span>카드 추가</span></button>` : ''}</div>`;
    },
    stats: b => {
      const items = arr(b.items).filter(k => E || k.v || k.l); const inGrid = E && items.length < 4; const n = Math.min(4, Math.max(1, items.length + (inGrid ? 1 : 0)));
      return `<div class="kpis" style="grid-template-columns:repeat(${n},minmax(0,1fr))" data-col="items">${arr(b.items).map((k, i) => !E && !k.v && !k.l ? '' : `<div${grip('items.' + i)}>${sub(k, i, 'v', 'b', '숫자 (예: +18%)')}${sub(k, i, 'l', 'span', '설명')}${x('items.' + i)}</div>`).join('')}${inGrid ? `<button type="button" class="ed-add card" data-add="items">${ic('plus')}<span>숫자 추가</span></button>` : ''}</div>${E && !inGrid ? add('items', '숫자 추가') : ''}`;
    },
    bars: b => `<div class="b-bars" data-col="items">${arr(b.items).filter(it => E || filled({l: it.l})).map((it, i) => { const w = Math.max(0, Math.min(100, it.v != null && it.v !== '' ? +it.v : parseFloat(it.t) || 0)); return `<div class="b-bar"${grip('items.' + i)}>${sub(it, i, 'l', 'span', 'b-bl', '이름')}<span class="b-track"><i style="width:${w}%"></i></span>${sub(it, i, 't', 'b', 'b-bt', '40%')}${x('items.' + i)}</div>`; }).join('')}</div>${add('items', '막대 추가')}`,
    steps: b => { const num = look(b, 'num', 'num') === 'num'; return `<div class="b-steps" data-col="items">${arr(b.items).filter(it => E || filled(it)).map((it, i) => `<div class="b-step"${grip('items.' + i)}>${num ? `<span class="b-num">${String(i + 1).padStart(2, '0')}</span>` : ''}${sub(it, i, 'title', 'b', '단계 이름')}${sub(it, i, 'body', 'p', '설명')}${x('items.' + i)}</div>`).join('')}${E ? `<button type="button" class="ed-add card" data-add="items">${ic('plus')}<span>단계 추가</span></button>` : ''}</div>`; },
    table: b => {
      const rows = arr(b.rows).filter((r, ri) => E || (b.head && !ri) || arr(r).some(filled)); const cols = Math.max(1, ...rows.map(r => arr(r).length));
      return `<div class="b-tablew"><table class="b-table${b.head ? ' head' : ''}">${rows.map((r, ri) => `<tr>${Array.from({length: cols}, (_, ci) => { const tag = b.head && !ri ? 'th' : 'td'; const v = arr(r)[ci] || ''; return `<${tag}${E ? ` data-k="rows.${ri}.${ci}" data-ph="${ri || !b.head ? '' : '머리글'}"` : ''}>${fmt(v)}</${tag}>`; }).join('')}${E ? `<td class="ed-cellx">${x('rows.' + ri)}</td>` : ''}</tr>`).join('')}</table></div>${E ? `<div class="ed-row">${add('rows', '줄 추가')}<button type="button" class="ed-add" data-addcol>${ic('plus')}<span>칸 추가</span></button>${cols > 1 ? `<button type="button" class="ed-add" data-delcol>${ic('x')}<span>마지막 칸 지우기</span></button>` : ''}</div>` : ''}`;
    },
    timeline: b => {
      const lay = look(b, 'lay', 'rows');
      const items = arr(b.items).filter(it => E || filled({...it, when: ''}));
      if (lay === 'compact') return `<div class="rows" data-col="items">${items.map((r, i) => `<div class="row"${grip('items.' + i)}>${sub(r, i, 'when', 'span', 'lab', '구분')}<span class="tx line">${sub(r, i, 'title', 'b', '이름')}${sub(r, i, 'sub', 'small', '기간 · 내용')}</span>${x('items.' + i)}</div>`).join('')}</div>${add('items', '줄 추가')}`;
      const one = (it, n) => {
        const ls = arr(it.lines); const cut = n ? 3 : 4;
        const rep = it.rep || (E && false) ? `<span class="rep"><span>${esc(c.T('rep'))} <b>${esc(it.rep || '')}</b></span>${it.repDemo && demoUrl() ? `<button type="button" class="btn sm pri" data-demo>${esc(c.T('demo'))}</button>` : ''}${it.repPage && pageById(doc, it.repPage) ? `<button type="button" class="btn sm" data-pg="${esc(it.repPage)}">${esc(c.T('detail'))}</button>` : ''}</span>` : '';
        let body;
        if (E || !b.fold || ls.filter(Boolean).length <= cut) body = lines(b, `items.${n}.lines`);
        else { const v = ls.filter(Boolean); const rest = v.slice(cut); body = `<ul>${v.slice(0, cut).map(s => `<li>${fmt(s)}</li>`).join('')}</ul><div class="fold" hidden><ul>${rest.map(s => `<li>${fmt(s)}</li>`).join('')}</ul></div><button type="button" class="more" data-fold data-t2="${esc(c.T('more', rest.length))}">${esc(c.T('more', rest.length))}</button>`; }
        return `${sub(it, n, 'title', 'b', '회사 · 학교 · 활동')}${sub(it, n, 'sub', 'small', '역할')}${rep}${body}`;
      };
      if (lay === 'cards') return `<div class="b-cards c2" data-col="items">${items.map((it, i) => `<div class="b-card"${grip('items.' + i)}>${sub(it, i, 'when', 'span', 'b-num', '기간')}${one(it, i)}${x('items.' + i)}</div>`).join('')}${E ? `<button type="button" class="ed-add card" data-add="items">${ic('plus')}<span>추가</span></button>` : ''}</div>`;
      return `<div class="rows tl" data-col="items">${items.map((it, i) => `<div class="row"${grip('items.' + i)}>${E ? sub(it, i, 'when', 'span', 'lab', '2024.03 ~ 현재') : `<span class="lab">${esc(String(it.when || '').replace(' ~ ', ' –\n'))}</span>`}<span class="tx">${one(it, i)}</span>${x('items.' + i)}</div>`).join('')}</div>${add('items', '추가')}`;
    },
    callout: b => `<div class="b-callout">${tx(b, 'title', 'b', '', '강조할 제목 (선택)')}${tx(b, 'text', 'p', '', '강조할 내용')}</div>`,
    divider: () => '<hr class="b-hr">',
    tabs: b => {
      const tabs = arr(b.tabs).filter(tb => E || filled(tb)); const ti = Math.min((c.tab && c.tab[b.id]) || 0, Math.max(0, tabs.length - 1)); const t = tabs[ti] || {items: []};
      const seg = (tabs.length > 1 || E) ? `<div class="seg" role="tablist">${tabs.map((tb, i) => `<button type="button" role="tab" class="${i === ti ? 'on' : ''}" data-tab="${esc(b.id)}:${i}">${E && i === ti ? `<span data-k="tabs.${i}.name" data-ph="탭 이름">${esc(tb.name || '')}</span>` : esc(tb.name || (E ? '탭 이름' : ''))}</button>`).join('')}${E ? `<button type="button" class="ed-tabadd" data-add="tabs">${ic('plus')}</button>` : ''}</div>` : '';
      return `${seg}<div class="rows" data-col="tabs.${ti}.items">${arr(t.items).filter(it => E || filled(it)).map((it, i) => `<div class="row"${grip(`tabs.${ti}.items.${i}`)}><span class="tx">${sub(it, i, 'title', 'b', '', '이름', `tabs.${ti}.items`)}${sub(it, i, 'body', 'small', '', '설명', `tabs.${ti}.items`)}</span>${x(`tabs.${ti}.items.${i}`)}</div>`).join('')}</div>${add(`tabs.${ti}.items`, '항목 추가')}${E && tabs.length > 1 ? `<button type="button" class="ed-add" data-del="tabs.${ti}">${ic('x')}<span>이 탭 지우기</span></button>` : ''}`;
    },
    image: b => {
      const u = safeUrl(b.src); const lay = look(b, 'lay', 'full');
      const im = u ? `<img src="${esc(u)}" alt="${esc(b.alt || b.title || '')}" loading="lazy">` : imgPh('src', '이미지 올리기', 'big');
      if (lay === 'side') {
        const btns = arr(b.btns).map(btnHtml).join('');
        return `<div class="feat${u || E ? '' : ' noimg'}">${u || E ? `<span class="shot"${E && u ? ' data-img="src"' : ''}>${im}</span>` : ''}<div class="feat-tx">${tx(b, 'kicker', 'p', 'kicker', '윗줄 · 분야 · 기간')}${tx(b, 'title', 'h3', '', '제목')}${tx(b, 'text', 'p', '', '소개')}${btns || E ? `<div class="acts">${btns}${E ? `<button type="button" class="ed-add" data-set="btns">${ic('plus')}<span>버튼 ${arr(b.btns).length ? '고치기' : '추가'}</span></button>` : ''}</div>` : ''}${tx(b, 'fine', 'p', 'fine', '작은 안내 문구 (선택)')}</div></div>`;
      }
      return `<figure class="b-img"><span class="b-imgw"${E && u ? ' data-img="src"' : ''}>${im}</span>${tx(b, 'cap', 'figcaption', '', '설명 (선택)')}</figure>`;
    },
    gallery: b => `<div class="b-gal ${arr(b.imgs).length === 3 ? 'c3' : look(b, 'lay', 'c3')}" data-col="imgs">${arr(b.imgs).map((g, i) => { const u = safeUrl(g.src); return u || E ? `<figure${grip('imgs.' + i)}>${u ? `<img src="${esc(u)}" alt="" loading="lazy" ${E ? `data-img="imgs.${i}.src"` : ''}>` : imgPh(`imgs.${i}.src`, '이미지')}${sub(g, i, 'cap', 'figcaption', '', '설명 (선택)', 'imgs')}${x('imgs.' + i)}</figure>` : ''; }).join('')}${E ? `<button type="button" class="ed-add card" data-addimg="imgs">${ic('img')}<span>이미지 추가</span></button>` : ''}</div>`,
    link: b => {
      const st = look(b, 'style', b.style || 'button'); const u = b.useDemo ? demoUrl() : safeUrl(b.url);
      if (!u && !E) return '';
      const lab = esc(b.label || (b.useDemo ? c.T('tryDemo') : u) || '');
      const attrs = b.useDemo ? 'data-demo' : `href="${esc(u)}" target="_blank" rel="noopener"`;
      if (st === 'video' && !b.useDemo) { const em = isYouTube(u); if (em) return `<div class="b-video"><iframe src="${esc(em)}" title="${lab}" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`; }
      const tag = b.useDemo ? 'button type="button"' : 'a';
      const endTag = b.useDemo ? 'button' : 'a';
      if (st === 'card') return `<div class="rows link"><${tag} class="row" ${attrs}>${ic(b.useDemo ? 'play' : 'ext')}<span class="tx">${E ? tx(b, 'label', 'b', '', '링크 이름') : `<b>${lab}</b>`}${tx(b, 'sub', 'small', '', '설명 (선택)') || (u && !E ? `<small>${esc(u.replace(/^https?:\/\//, ''))}</small>` : '')}</span>${ic('right').replace('class="i"', 'class="i go"')}</${endTag}></div>${E && !u ? '<p class="ed-hint">설정에서 주소를 넣어 주세요</p>' : ''}`;
      return `<div class="acts">${E ? `<span class="btn${b.useDemo || /demo/.test(b.label || '') ? ' pri' : ''}">${tx(b, 'label', 'span', '', '버튼 이름')}</span>${!u ? '<span class="ed-hint">설정에서 주소를 넣어 주세요</span>' : ''}` : `<${tag} class="btn pri" ${attrs}>${lab}</${endTag}>`}</div>`;
    },
    projects: b => {
      const lay = look(b, 'lay', 'rows'); const ps = arr(b.ids).map(id => pageById(doc, id)).filter(Boolean);
      const stCls = s => !s ? '' : (/개발|progress|testing/i.test(s) ? 'wip' : (/^(완료|done|completed)$/i.test(s.trim()) ? '' : 'live'));
      const go = ic('right').replace('class="i"', 'class="i go"');
      const addP = E ? `<button type="button" class="ed-add${lay === 'cards' ? ' card' : ''}" data-newpage>${ic('plus')}<span>프로젝트 추가</span></button><button type="button" class="ed-add" data-set="ids">${ic('gear')}<span>보일 프로젝트 고르기</span></button>` : '';
      if (lay === 'cards') return `<div class="b-cards c2 b-proj">${ps.map(p => `<button type="button" class="b-card" data-pg="${esc(p.id)}">${safeUrl(p.cover) ? `<img src="${esc(safeUrl(p.cover))}" alt="" loading="lazy">` : ''}<b>${esc(p.title || '(이름 없음)')}</b>${p.short ? `<p>${fmt(p.short)}</p>` : ''}</button>`).join('')}</div><div class="ed-row">${addP}</div>`;
      return `<div class="rows link">${ps.map(p => `<button type="button" class="row" data-pg="${esc(p.id)}"><span class="tx"><b>${esc(p.title || '(이름 없음)')}</b><small>${fmt(p.short || '')}</small></span>${p.st ? `<span class="state ${stCls(p.st)}">${esc(p.st)}</span>` : (p.when ? `<span class="state">${esc(p.when)}</span>` : '')}${go}</button>`).join('')}${E && !ps.length ? '<div class="row ed-empty">아직 프로젝트가 없어요</div>' : ''}</div><div class="ed-row">${addP}</div>`;
    },
    profile: b => {
      const u = safeUrl(b.photo); const s = b.sum || autoSum(doc, c.en);
      return `<div class="hero${u || E ? '' : ' nophoto'}">${u ? `<img class="me" src="${esc(u)}" alt="${esc(b.name || '')}" width="480" height="640"${E ? ' data-img="photo"' : ''}>` : imgPh('photo', '사진 올리기', 'me')}<div>${tx(b, 'kicker', 'p', 'role', '직무 한 줄 (예: Product Designer)')}${tx(b, 'name', 'h1', 'ttl', '이름')}${E ? `<p class="sum" data-k="sum" data-ph="${esc(autoSum(doc, c.en) || '요약 한 줄 (비우면 경력으로 자동 계산)')}">${esc(b.sum || '')}</p>` : (s ? `<p class="sum">${esc(s)}</p>` : '')}${tx(b, 'intro', 'p', 'one', '어떤 사람인지 두세 문장으로 소개해 주세요')}</div></div>`;
    },
    cover: b => `<div class="b-cover">${tx(b, 'kicker', 'p', 'kicker', '윗줄 (선택)')}${tx(b, 'title', 'h1', '', '큰 제목')}${tx(b, 'text', 'p', '', '한두 줄 소개')}</div>`,
    tags: b => E ? `<div data-chips="items"></div>` : (arr(b.items).length ? `<div class="chips">${b.items.map(s => `<span>${esc(s)}</span>`).join('')}</div>` : ''),
    contact: b => {
      const go = ic('right').replace('class="i"', 'class="i go"');
      const rows = (b.phone ? `<button type="button" class="row" data-phone="${esc(b.phone)}">${ic('phone')}<span class="tx"><b>${esc(c.T('phone'))}</b><small>${esc(b.phone)}</small></span>${go}</button>` : '')
        + (b.email ? `<a class="row" href="mailto:${esc(b.email)}">${ic('mail')}<span class="tx"><b>${esc(c.T('email'))}</b><small>${esc(b.email)}</small></span>${go}</a>` : '')
        + arr(b.links).map(l => { const u = safeUrl(l.url); return u ? `<a class="row" href="${esc(u)}" target="_blank" rel="noopener">${ic(/github/i.test(u) ? 'git' : 'ext')}<span class="tx"><b>${esc(l.label || u)}</b><small>${esc(u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))}</small></span>${go}</a>` : ''; }).join('');
      if (!rows && !E) return '';
      return `<div class="rows link">${rows || '<div class="row ed-empty">설정에서 전화 · 이메일 · 링크를 넣어 주세요</div>'}</div>${E ? `<div class="ed-row"><button type="button" class="ed-add" data-set="contact">${ic('gear')}<span>연락처 고치기</span></button></div>` : ''}`;
    }
  };
  /* item field inside a collection: data-k = <col>.<i>.<key> */
  function sub(it, i, k, tag, cls, ph, col = 'items') {
    if (ph === undefined) { ph = cls; cls = ''; }
    const v = it && it[k]; if (!E && !v) return '';
    return `<${tag}${cls ? ` class="${cls}"` : ''}${E ? ` data-k="${col}.${i}.${k}" data-ph="${esc(ph)}"` : ''}>${fmt(v || '')}</${tag}>`;
  }
  const one = b => {
    const fn = R[b.t]; if (!fn) return '';
    let inner = ''; try { inner = fn(b); } catch (e) { console.warn(e); inner = ''; }
    if (!E && (!inner || (!/<(img|iframe|hr)\b/i.test(inner) && !inner.replace(/<[^>]+>/g, '').replace(/&nbsp;|\s|›/g, '')))) return '';
    const bg = look(b, 'bg', ''); const lay = look(b, 'lay', '');
    return `<div class="blk t-${b.t}${bg ? ' bg-' + bg : ''}${lay ? ' l-' + lay : ''}${b.t === 'heading' ? ' hs-' + (b.size || 'big') : ''}" data-b="${esc(b.id)}">${inner}</div>`;
  };
  /* blocks marked "나란히" join the block before them in one row */
  const out = []; const bl = arr(page.blocks);
  const html = new Map(bl.map(b => [b.id, one(b)]));
  /* a heading whose part is empty is hidden too (only on the page people see) */
  if (!E) { const seen = [false, false, false]; const rank = b => ({big: 0, mid: 1, small: 2}[b.size || 'big']);
    for (let i = bl.length - 1; i >= 0; i--) { const b = bl[i];
      if (b.t !== 'heading') { if (html.get(b.id)) seen.fill(true); continue; }
      const r = rank(b); if (!seen[r]) html.set(b.id, ''); else if (html.get(b.id)) for (let k = 0; k < r; k++) seen[k] = true;
      for (let k = r; k < 3; k++) seen[k] = false; } }
  for (let i = 0; i < bl.length; i++) {
    const grp = [bl[i]]; while (bl[i + 1] && bl[i + 1].side) grp.push(bl[++i]);
    const hs = grp.map(b => html.get(b.id)).filter(Boolean); if (!hs.length) continue;
    out.push(hs.length > 1 ? `<div class="b-side" style="--n:${hs.length}">${hs.join('')}</div>` : hs[0]);
  }
  return out.join('');
};

/* project page head: kicker, title, lead */
const head = (p, c) => {
  const E = !!c.ed; const meta = [p.cat, p.when, p.st].filter(Boolean).join(' · ');
  if (!E) return `${meta ? `<p class="kicker">${esc(meta)}</p>` : ''}<h3>${esc(p.title || '')}</h3>${p.lead || p.short ? `<p class="lead">${fmt(p.lead || p.short)}</p>` : ''}${safeUrl(p.cover) ? `<img class="pg-cover" src="${esc(safeUrl(p.cover))}" alt="" loading="lazy">` : ''}`;
  return `<p class="kicker">${esc(meta) || '분야 · 기간 · 상태는 아래 "목록 정보"에서'}</p><h2 class="pg-title" data-pk="title" data-ph="프로젝트 이름">${esc(p.title || '')}</h2><p class="lead" data-pk="lead" data-ph="이 프로젝트를 한두 문장으로 (자세히 화면 첫 문장)">${fmt(p.lead || '')}</p>`;
};

window.RB = {skeleton, pageSkeleton, CAT, GROUPS, uid, val, fmt, fromLegacy, normalize, emptyDoc, isV2, draw, head, autoSum, contactOf, profileOf, coverOf, pageById, allBlocks, first};
})();
