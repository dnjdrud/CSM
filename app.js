(() => {
'use strict';
/* ---------- icons ---------- */
const S = {
  menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
  bell:'<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
  moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  desk:'<path d="M3 20a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1Z"/><path d="M20 16a8 8 0 1 0-16 0"/><path d="M12 4v4"/><path d="M10 4h4"/>',
  spark:'<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/>',
  mic:'<path d="M12 19v3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><rect x="9" y="2" width="6" height="13" rx="3"/>',
  lang:'<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>',
  book:'<path d="M12 7v14"/><path d="M16 12h2"/><path d="M16 8h2"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/><path d="M6 12h2"/><path d="M6 8h2"/>',
  right:'<path d="m9 18 6-6-6-6"/>',
  up:'<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
  clip:'<path d="M13.234 20.252 21 12.3"/><path d="m16 6-8.414 8.586a2 2 0 0 0 0 2.828 2 2 0 0 0 2.828 0l8.414-8.586a4 4 0 0 0 0-5.656 4 4 0 0 0-5.656 0l-8.415 8.585a6 6 0 1 0 8.486 8.486"/>',
  grid:'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
  chart:'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  chat:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  server:'<rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/>',
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  doc:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
  cpu:'<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>',
  bell2:'<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>',
  stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>'
};
const ic = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${S[k] || ''}</svg>`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $ = s => document.querySelector(s);
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ---------- characters ---------- */
const EYE = {A:[49,47],O:[50,48],F:[43,38],C:[43,48],E:[44,47],R:[46,40],T:[50,38],H:[50,50]};
const ch = (k, mode = '') => {
  const [x, y] = EYE[k] || [50, 50];
  return `<span class="ch ${mode}"><span class="b"><img src="assets/${k}.webp" alt="" draggable="false"><span class="e" style="left:${x}%;top:${y}%"><i><s></s></i><i><s></s></i></span></span></span>`;
};
const BOTS = [
  {k:'A', name:'나만의 AI 비서', tag:'통합', last:'무엇이든 말씀해 주세요. 자주 하는 업무는 비서로 만들어 드려요.', time:''},
  {k:'C', name:'결재 비서', last:'새 결재 2건이 있어요', time:'오전 11:05', news:2},
  {k:'O', name:'주간보고 비서', last:'팀원 주간업무보고 5건을 모았어요', time:'오전 11:30', news:1},
  {k:'F', name:'메일 비서', last:'회신이 필요한 메일 3통이에요', time:'어제'},
  {k:'E', name:'일정 비서', last:'내일 오전 10시 주간회의가 있어요', time:'어제'}
];
const bot = k => BOTS.find(b => b.k === k) || BOTS[0];
const working = new Set();

/* ---------- shell ---------- */
const app = $('#app'), view = $('#view');
const TITLES = {home:'홈', chat:'통합 AI', secretary:'나만의 AI 비서', search:'사내 지식 검색', meeting:'회의노트', translate:'문서 번역'};
const ATITLES = {dash:'관리자 · 대시보드', usage:'관리자 · 토큰 사용량', logs:'관리자 · 대화 기록', ops:'관리자 · 운영 점검', users:'관리자 · 사용자 · 권한', docs:'관리자 · 문서 관리', models:'관리자 · AI 모델 설정', notice:'관리자 · 공지'};
const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 2600); };
document.querySelectorAll('[data-ic]').forEach(e => e.outerHTML = ic(e.dataset.ic));
$('#ham').addEventListener('click', () => app.classList.add('nav'));
document.querySelectorAll('[data-close]').forEach(e => e.addEventListener('click', () => app.classList.remove('nav')));
$('#theme').addEventListener('click', e => { app.classList.toggle('dk'); e.currentTarget.innerHTML = ic(app.classList.contains('dk') ? 'sun' : 'moon'); const f = $('#adminFrame'); if (f) f.contentWindow.postMessage({dark: app.classList.contains('dk')}, '*'); });

let token = 0; // cancels running scripts when the view changes
function go(target, opts = {}) {
  const [v, arg] = String(target).split(':');
  token++;
  app.classList.remove('nav');
  if (v !== 'admin' && $('#adminFrame')) view.innerHTML = '';
  app.dataset.view = v;
  document.querySelectorAll('.side a').forEach(a => a.classList.toggle('on', v === 'admin' ? a.dataset.go === 'admin:' + (arg || 'dash') : a.dataset.go.split(':')[0] === v));
  $('#barTitle').textContent = v === 'admin' ? ATITLES[arg || 'dash'] : (TITLES[v] || '');
  view.scrollTop = 0;
  ({home, chat, secretary, search, meeting, translate, admin}[v] || home)(arg, opts);
}
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]');
  if (g) { e.preventDefault(); go(g.dataset.go, {q: g.dataset.q}); if (g.closest('.try')) $('#demo').scrollIntoView({behavior:'smooth'}); return; }
  const t = e.target.closest('[data-toast]');
  if (t) toast(t.dataset.toast);
});

/* ---------- shared chat engine ---------- */
function chatUI({head, strip = '', suggest = [], placeholder = '메시지를 입력하세요', onSend}) {
  return `<div class="chat">${head}${strip}<div class="msgs" id="msgs"></div>
    <div class="suggest" id="sug">${suggest.map(s => `<button type="button" data-s="${esc(s)}">${esc(s)}</button>`).join('')}</div>
    <div class="composer"><div class="box"><textarea id="inp" rows="1" placeholder="${esc(placeholder)}" aria-label="메시지"></textarea><button type="button" class="send" id="snd" aria-label="보내기" disabled>${ic('up')}</button></div></div></div>`;
}
function wireChat(onSend) {
  const inp = $('#inp'), snd = $('#snd');
  const fire = () => { const v = inp.value.trim(); if (!v) return; inp.value = ''; snd.disabled = true; onSend(v); };
  inp.addEventListener('input', () => { snd.disabled = !inp.value.trim(); inp.style.height = 'auto'; inp.style.height = Math.min(inp.scrollHeight, 120) + 'px'; });
  inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); fire(); } });
  snd.addEventListener('click', fire);
  $('#sug').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b) onSend(b.dataset.s); });
}
const scrollDown = () => { const m = $('#msgs'); if (m) m.scrollTop = m.scrollHeight; };
function userMsg(text) {
  $('#msgs').insertAdjacentHTML('beforeend', `<div class="m u"><div class="t">${esc(text)}</div></div>`); scrollDown();
}
function aiShell(avatar) {
  const id = 'r' + Math.random().toString(36).slice(2);
  $('#msgs').insertAdjacentHTML('beforeend', `<div class="m a">${avatar}<div><div class="steps" id="${id}s"></div><div class="t" id="${id}"><span class="typing"><i></i><i></i><i></i></span></div><div id="${id}x"></div></div></div>`);
  scrollDown();
  return id;
}
async function steps(id, list, my) {
  const box = document.getElementById(id + 's');
  for (const s of list) {
    if (my !== token) return false;
    box.insertAdjacentHTML('beforeend', `<span class="run">${esc(s)}</span>`); scrollDown();
    await sleep(650 + Math.random() * 350);
    if (box.lastElementChild) box.lastElementChild.classList.remove('run');
  }
  return true;
}
async function stream(id, text, my) {
  const el = document.getElementById(id); el.textContent = '';
  for (let i = 0; i < text.length; i += 2) {
    if (my !== token) return false;
    el.textContent = text.slice(0, i + 2); if (i % 16 === 0) scrollDown();
    await sleep(14);
  }
  scrollDown(); return true;
}
const extra = (id, html) => { document.getElementById(id + 'x').innerHTML = html; scrollDown(); };
const sparkAv = `<span class="sp">${ic('spark')}</span>`;

/* ---------- home ---------- */
function home() {
  const row = [...BOTS].reverse().map(b => `<button type="button" data-bot="${b.k}" title="${esc(b.name)}" aria-label="${esc(b.name)}${b.news ? ', 새 소식' : ''}">${ch(b.k, working.has(b.k) ? 'write' : (b.news ? 'hop' : ''))}${b.news ? `<em class="n">${b.news}</em>` : ''}</button>`).join('');
  view.innerHTML = `<div class="pad">
    <div class="team"><span class="logo"><img src="assets/A.webp" alt="">AI OFFICER</span>
      <button type="button" class="bub" id="bub" data-bot="C"></button>
      <div class="row">${row}</div></div>
    <div class="box"><textarea id="hq" rows="2" placeholder="무엇을 도와드릴까요? 파일을 첨부하고 함께 질문해 보세요." aria-label="질문"></textarea>
      <div class="tools">${ic('clip')}<span class="pill">GPT-5.6</span><span class="pill">빠르게</span><button type="button" class="send" id="hs" aria-label="보내기" disabled>${ic('up')}</button></div></div>
    <div class="chips"><button type="button" data-ask="회의 메모 정리해 줘">회의 메모 정리하기</button><button type="button" data-ask="엑셀 데이터 분석해 줘">엑셀 데이터 분석하기</button><button type="button" data-ask="보고자료 만들어 줘">보고자료 만들기</button></div>
    <div class="h3">어떤 업무를 도와드릴까요?</div>
    <div class="grid2">
      ${tile('chat','spark','통합 AI','일반 질문, 글쓰기, 첨부 자료 정리')}
      ${tile('secretary','desk','나만의 AI 비서','메일·결재·일정 같은 내 업무를 말로 맡기기')}
      ${tile('translate','lang','문서 번역','원본 형식을 그대로 두고 번역합니다')}
      ${tile('search','book','사내 지식 검색','내 권한으로 볼 수 있는 회사 문서에서 답 찾기')}
      ${tile('meeting','mic','회의노트','녹음하면 화자별 기록과 요약을 만들어요')}
    </div></div>`;
  const news = BOTS.filter(b => b.news); let i = 0;
  const bub = $('#bub');
  const show = () => { const b = news[i++ % news.length]; bub.dataset.bot = b.k; bub.textContent = `${b.name} · ${b.last}`; };
  show(); const my = token;
  (async () => { while (my === token) { await sleep(5000); if (my !== token) break; bub.style.opacity = 0; await sleep(300); show(); bub.style.opacity = 1; } })();
  view.querySelectorAll('[data-bot]').forEach(b => b.addEventListener('click', () => go('secretary:' + b.dataset.bot)));
  const hq = $('#hq'), hs = $('#hs');
  hq.addEventListener('input', () => hs.disabled = !hq.value.trim());
  const ask = q => go('chat', {q});
  hs.addEventListener('click', () => ask(hq.value.trim()));
  hq.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && hq.value.trim()) { e.preventDefault(); ask(hq.value.trim()); } });
  view.querySelectorAll('[data-ask]').forEach(b => b.addEventListener('click', () => ask(b.dataset.ask)));
}
const tile = (v, i, a, b) => `<button type="button" class="tile" data-go="${v}">${ic(i)}<span><b>${a}</b><small>${b}</small></span><span class="go">${ic('right')}</span></button>`;

/* ---------- 통합 AI ---------- */
const GEN = [
  [/회의|메모/, ['요청 이해', '첨부 없음 · 예시 메모 사용'], '예시 회의 메모를 정리했어요.\n\n■ 결정 사항\n· 신규 온보딩 가이드는 1월 2주 차에 배포\n· 고객 문의 분류 기준을 3단계로 단순화\n\n■ 할 일\n· 김민수: 가이드 초안 (1/8까지)\n· 이지은: 분류 기준 표 정리 (1/10까지)\n\n■ 다음 회의\n· 1월 2주 차 목요일 오전'],
  [/엑셀|데이터|분석/, ['파일 읽기 (예시 sales.xlsx)', 'Python 코드 실행', '차트 그리기'], '예시 파일(월별 매출 12개월)을 분석했어요.\n\n· 하반기 평균이 상반기보다 18% 높아요.\n· 9월에 가장 높고(1억 2,400만 원), 2월에 가장 낮아요.\n· 전월 대비 감소는 2번뿐이고 둘 다 명절 달이에요.\n\n실제 서비스에서는 이 결과를 엑셀 파일(수식 포함)로 내려받을 수 있어요.', 'xlsx'],
  [/보고|자료|ppt|PPT/, ['목차 만들기', '슬라이드 6장 작성', 'PPT 파일 만들기'], '보고자료 초안을 만들었어요.\n\n1. 요약\n2. 현황과 문제\n3. 개선 방향\n4. 일정\n5. 기대 효과\n6. 요청 사항\n\n실제 서비스에서는 회사 양식을 그대로 쓴 PPT 파일로 내려받을 수 있어요.', 'pptx'],
];
function chat(arg, {q} = {}) {
  view.innerHTML = chatUI({
    head: `<div class="chat-head"><span class="sp">${ic('spark')}</span>통합 AI <span class="sub">· 일반 질문, 글쓰기, 파일 만들기</span></div>`,
    suggest: ['회의 메모 정리해 줘', '엑셀 데이터 분석해 줘', '보고자료 만들어 줘', '이 서비스는 어떻게 만들었어?'],
    placeholder: '무엇이든 물어보세요',
  });
  const send = async text => {
    const my = token; userMsg(text);
    const id = aiShell(sparkAv);
    let hit = GEN.find(([re]) => re.test(text));
    if (/어떻게|만들|구조|기술/.test(text) && !hit) hit = [0, ['질문 이해'], '이 데모는 화면만 옮긴 정적 페이지예요.\n\n실제 AI Officer는 FastAPI 위에서 LangGraph ReAct Agent가 도구를 골라 쓰는 구조예요. 사내 문서는 VLM으로 파싱하고 문맥 단위로 잘라 Milvus 하이브리드 검색에 넣고, 검색할 때 사용자 권한으로 먼저 걸러요. 답변은 SSE로 스트리밍해요.'];
    if (!hit) hit = [0, ['질문 이해', '답변 작성'], `데모라서 미리 만든 답만 할 수 있어요.\n\n"${text.slice(0, 40)}"에 대해 실제 서비스에서는 GPT 계열 모델이 답하고, 필요하면 사내 문서 검색이나 파일 만들기 도구를 스스로 골라 써요. 아래 추천 질문을 눌러 보세요.`];
    if (!await steps(id, hit[1], my)) return;
    if (!await stream(id, hit[2], my)) return;
    if (hit[3]) extra(id, `<div class="fileb"><span class="ext" style="${hit[3] === 'pptx' ? 'background:#c43e1c' : ''}">${hit[3].toUpperCase()}</span>예시_${hit[3] === 'pptx' ? '보고자료' : '매출분석'}.${hit[3]}<span style="margin-left:auto;color:var(--m)">데모 · 내려받기 없음</span></div>`);
  };
  wireChat(send);
  if (q) send(q);
  else (async () => { const my = token; const id = aiShell(sparkAv); await stream(id, '안녕하세요, 홍길동 님. 질문하거나 파일을 맡겨 주세요. 아래 추천 질문으로 시작해 보셔도 돼요.', my); })();
}

/* ---------- 나만의 AI 비서 ---------- */
const DOC0 = () => ({line:['홍길동','김민수','이지은','최유진'], agree:['정하늘','윤서연'], title:'업무용 소프트웨어 구독 품의', price:'29,000', qty:'2', total:'58,000', why:'정기 구독', body:'업무용 소프트웨어 구독료를 결제하고자 합니다.'});
let doc = null, changed = new Set();
function secretary(k) {
  if (!k) return secList();
  const b = bot(k);
  doc = null; changed = new Set();
  const strip = `<div class="strip">${BOTS.map(x => `<button type="button" class="${x.k === k ? 'on' : ''}" data-go="secretary:${x.k}">${ch(x.k)}${esc(x.name)}</button>`).join('')}</div>`;
  const sug = {
    C: ['결재 대기 중인 거 정리해 줘', '지난달처럼 구독 품의 써 줘'],
    O: ['이번 주 팀 주간보고 모아 줘'],
    F: ['회신 필요한 메일 정리해 줘'],
    E: ['내일 일정 알려 줘'],
    A: ['결재 대기 중인 거 정리해 줘', '회신 필요한 메일 정리해 줘', '매주 월요일 9시에 주간보고 모아 줘']
  }[k] || [];
  view.innerHTML = `<div class="split" id="split">${chatUI({
    head: `<div class="chat-head">${ch(k)}${esc(b.name)}${b.tag ? `<span class="badge">${b.tag}</span>` : ''}<span class="sub">· 그룹웨어를 내 권한으로 조회해요</span></div>`,
    strip, suggest: sug, placeholder: '이 업무를 진행하거나 고칠 내용을 말해 주세요'
  })}<div class="doc" id="doc"><div class="doc-in" id="docin"></div></div></div>`;
  const av = ch(k);
  const reply = async (text, my) => {
    const id = aiShell(av);
    const t = text.replace(/\s/g, '');
    const setWork = on => { on ? working.add(k) : working.delete(k); };
    setWork(true);
    try {
      if (/결재대기|대기/.test(t)) {
        if (!await steps(id, ['결재함 조회 (읽기 전용)', '지난달 같은 품의와 금액 비교'], my)) return;
        if (!await stream(id, '결재 대기 2건이에요.\n\n1. 소모품 구매 품의 · 경영지원팀 정하늘 · 412,000원\n   지난달보다 금액이 30% 많아요.\n2. 출장비 정산 · 영업팀 윤서연 · 186,500원\n   영수증 3장이 모두 붙어 있어요.\n\n확인하고 승인이나 반려를 눌러 주세요.', my)) return;
        extra(id, `<div class="acts"><button type="button" class="pri" data-c="approve">1번 승인</button><button type="button" data-c="reject">1번 반려</button><button type="button" data-c="approve2">2번 승인</button></div>`);
      } else if (/품의|써|작성/.test(t) && k !== 'F') {
        if (!await steps(id, ['지난 문서 찾기: "구독료 결제의 건" 1건', '그룹웨어 품의서 양식 불러오기', '내 결재선 확인', '문서 채우기'], my)) return;
        doc = DOC0(); changed = new Set(); renderDoc(true);
        if (!await stream(id, '품의보고서를 작성했어요. 오른쪽에서 확인해 주세요.\n\n확인할 점: 금액이 지난달과 같아요. 결재선은 평소대로 넣었어요.', my)) return;
        $('#sug').innerHTML = ['결정 박서준으로 바꿔 줘', '수량 3개로 고쳐 줘', '됐어 상신해 줘'].map(s => `<button type="button" data-s="${s}">${s}</button>`).join('');
      } else if (/결정|결재선|바꿔/.test(t) && doc) {
        if (!await steps(id, ['사람 찾기: 박서준 (재무팀)', '결재선 바꾸기'], my)) return;
        doc.line[3] = '박서준'; doc.agree = ['정하늘']; changed = new Set(['l3', 'agree']); renderDoc(true);
        await stream(id, '결정 칸을 박서준 님으로 바꾸고, 합의에서 윤서연 님을 뺐어요.', my);
      } else if (/수량/.test(t) && doc) {
        const n = (t.match(/(\d+)/) || [0, '3'])[1];
        if (!await steps(id, ['수량 바꾸기', '합계 다시 계산'], my)) return;
        doc.qty = n; doc.total = (29000 * +n).toLocaleString('ko-KR'); changed = new Set(['qty', 'total']); renderDoc(true);
        await stream(id, `수량을 ${n}개로 바꾸고 합계를 ${doc.total}원으로 다시 계산했어요.`, my);
      } else if (/상신/.test(t)) {
        if (!doc) { await stream(id, '상신할 문서가 아직 없어요. 먼저 "지난달처럼 구독 품의 써 줘"라고 말해 보세요.', my); return; }
        if (!await stream(id, '아래 내용으로 상신할까요? 확인 버튼을 눌러야만 실행돼요.', my)) return;
        extra(id, `<div class="confirm"><b>${esc(doc.title)}</b>결재선: ${doc.line.join(' → ')} · 합계 ${doc.total}원<div class="acts"><button type="button" class="pri" data-c="submit">상신하기</button><button type="button" data-c="cancel">취소</button></div></div>`);
      } else if (/주간/.test(t) && /모아|매주/.test(t)) {
        if (/매주/.test(t)) {
          if (!await steps(id, ['반복 일정 만들기'], my)) return;
          await stream(id, '매주 월요일 오전 9시에 팀 주간보고를 모아 드릴게요. 알림은 비서 설정에서 바꿀 수 있어요.', my);
        } else {
          if (!await steps(id, ['게시판에서 이번 주 주간보고 찾기: 5건', '사람별로 요약'], my)) return;
          await stream(id, '이번 주 주간보고 5건을 모았어요.\n\n· 김민수: 온보딩 가이드 초안 70%\n· 이지은: 문의 분류 기준 정리 완료\n· 최유진: 1월 교육 일정 확정\n· 박서준: 예산 집행률 점검 (92%)\n· 정하늘: 소모품 재고 조사 진행 중\n\n막힌 일: 없음', my);
        }
      } else if (/메일/.test(t)) {
        if (!await steps(id, ['받은 메일함 조회 (읽기 전용)', '회신 필요 여부 판단'], my)) return;
        if (!await stream(id, '회신이 필요한 메일 3통이에요.\n\n1. 김민수 · 가이드 검토 요청 (오늘까지)\n2. 외부 협력사 · 견적서 확인 요청\n3. 이지은 · 회의 시간 변경 문의\n\n답장 초안을 써 드릴까요? 보내기는 확인 버튼을 누른 뒤에만 해요.', my)) return;
        extra(id, `<div class="acts"><button type="button" data-c="mail">1번 답장 초안 쓰기</button></div>`);
      } else if (/일정|내일/.test(t)) {
        if (!await steps(id, ['일정 조회'], my)) return;
        await stream(id, '내일 일정 2개예요.\n\n· 오전 10:00 주간회의 (3층 회의실)\n· 오후 2:00 신규 입사자 온보딩', my);
      } else {
        if (!await steps(id, ['요청 이해'], my)) return;
        await stream(id, '데모라서 정해진 요청만 처리할 수 있어요. 아래 추천 문장을 눌러 보세요.', my);
      }
    } finally { setWork(false); }
  };
  view.querySelector('.msgs').addEventListener('click', async e => {
    const c = e.target.closest('[data-c]'); if (!c) return;
    const my = token; const act = c.dataset.c; c.closest('.acts').querySelectorAll('button').forEach(x => x.disabled = true);
    const id = aiShell(av);
    const say = {
      approve: '1번 소모품 구매 품의를 승인했어요. (데모라서 실제로는 아무것도 바뀌지 않아요)',
      reject: '반려 사유를 말해 주세요. 사유를 넣어 반려할게요. (데모)',
      approve2: '2번 출장비 정산을 승인했어요. (데모)',
      submit: '상신했어요. 그룹웨어 상신함에서 확인할 수 있어요.\n\n(이 데모는 백엔드가 없어서 실제로 상신하지 않아요. 실제 서비스의 바로 상신은 개발 완료, 테스트 전이에요.)',
      cancel: '상신하지 않았어요. 더 고칠 곳이 있으면 말해 주세요.',
      mail: '답장 초안이에요.\n\n김민수 님, 가이드 초안 잘 받았습니다. 2장 예시만 최신 화면으로 바꿔 주시면 오늘 중 검토를 마치겠습니다. 감사합니다.\n\n보내기 전에 확인 카드를 띄워요. (데모라서 보내지 않아요)'
    }[act];
    await stream(id, say, my);
    if (act === 'submit') toast('데모: 실제로 상신하지 않았어요');
  });
  wireChat(text => { const my = token; userMsg(text); reply(text, my); });
  (async () => { const my = token; const id = aiShell(av); await stream(id, `${b.name}예요. ${b.last.replace(/[.]$/, '')}.`, my); })();
}
function renderDoc(open) {
  const d = doc; if (!d) return;
  const c = key => changed.has(key) ? ' class="chg"' : '';
  $('#docin').innerHTML = `<button type="button" class="doc-x" id="docx" aria-label="닫기">×</button><h4>미리보기 · 품의보고서</h4><p class="s">고칠 곳은 대화로 말해 주세요. 모든 수정이 끝난 뒤에 보여 줘요.</p>
  <table class="form"><tr><td rowspan="2" class="lb">결재</td><th>담당</th><th>검토</th><th>검토</th><th>결정</th></tr>
  <tr>${d.line.map((n, i) => `<td${c('l' + i)} style="height:46px">${esc(n)}</td>`).join('')}</tr></table>
  <table class="form" style="margin-top:6px"><tr><td class="lb">합의</td><td${c('agree')} class="l">${d.agree.map(esc).join(', ')}</td></tr>
  <tr><td class="lb">참조</td><td class="l">경영지원팀 최유진</td></tr>
  <tr><td class="lb">제목</td><td class="l">${esc(d.title)}</td></tr>
  <tr><td class="lb">단가</td><td class="l">${d.price}</td></tr>
  <tr><td class="lb">수량</td><td${c('qty')} class="l">${esc(d.qty)}</td></tr>
  <tr><td class="lb">합계</td><td${c('total')} class="l">${d.total}</td></tr>
  <tr><td class="lb">사유</td><td class="l">${esc(d.why)}</td></tr>
  <tr><td colspan="2" class="l" style="height:90px;vertical-align:top">${esc(d.body)}</td></tr></table>
  <p class="doc-note">실제 서비스에서는 그룹웨어 앱의 작성 화면을 그대로 띄워 형식이 깨지지 않게 했어요. 기안일자는 상신할 때 그룹웨어가 채워요.</p>`;
  if (open) $('#split').classList.add('open');
  $('#docx').addEventListener('click', () => $('#split').classList.remove('open'));
  setTimeout(() => document.querySelectorAll('.form .chg').forEach(x => x.classList.remove('chg')), 1600);
}
function secList() {
  view.innerHTML = `<div class="pad"><div class="crowd">${BOTS.map(b => `<button type="button" data-go="secretary:${b.k}">${ch(b.k, b.news ? 'hop' : '')}<small>${esc(b.name)}</small></button>`).join('')}</div>
  <div class="alist">${BOTS.map(b => `<button type="button" data-go="secretary:${b.k}">${ch(b.k)}<span><b>${esc(b.name)}${b.tag ? `<span class="badge">${b.tag}</span>` : ''}</b><small>${esc(b.last)}</small></span><time>${b.time}</time></button>`).join('')}</div>
  <p class="sub" style="color:var(--m)">비서마다 할 일과 알림을 따로 정할 수 있어요. 쓰기(메일 발송, 결재)는 확인 버튼을 누른 뒤에만 실행해요.</p></div>`;
}

/* ---------- 사내 지식 검색 (RAG) ---------- */
const KB = [
  {re:/출장|숙박|교통/, steps:['내 권한으로 볼 수 있는 문서 1,284건 중 검색', '하이브리드 검색 (키워드 + 의미)', '상위 3개 문단으로 답변'], a:'국내 출장 숙박비는 1박 기준 서울 10만 원, 그 밖의 지역 8만 원까지 실비로 정산해요[1]. 교통비는 KTX 일반실이 기준이고, 자가용은 km당 250원으로 계산해요[2]. 정산은 출장 후 7일 안에 영수증과 함께 올려야 해요[1].', cite:['[1] 출장비 지급 규정 (예시) · 제5조 숙박비', '[2] 출장비 지급 규정 (예시) · 제6조 교통비']},
  {re:/연차|휴가/, steps:['내 권한으로 볼 수 있는 문서 1,284건 중 검색', '하이브리드 검색', '답변 작성'], a:'연차는 반차(4시간) 단위로 쓸 수 있고, 시작 3일 전까지 그룹웨어로 신청해요[1]. 남은 연차는 12월 말에 소멸하며, 회사가 사용을 권고한 경우 보상하지 않아요[2].', cite:['[1] 근태 관리 지침 (예시) · 3. 휴가 신청', '[2] 취업규칙 (예시) · 제28조 연차 사용 촉진']},
  {re:/보안|외부|반출|USB/, steps:['내 권한으로 볼 수 있는 문서 1,284건 중 검색', '하이브리드 검색', '답변 작성'], a:'회사 자료를 외부로 보낼 때는 팀장 승인 후 반출 신청서를 올려야 해요[1]. USB 같은 이동식 저장장치는 등록된 장치만 쓸 수 있어요[2].', cite:['[1] 정보보안 지침 (예시) · 자료 반출', '[2] 정보보안 지침 (예시) · 저장매체 관리']}
];
function search() {
  view.innerHTML = chatUI({
    head: `<div class="chat-head"><span class="sp">${ic('book')}</span>사내 지식 검색 <span class="sub">· 내 권한으로 볼 수 있는 문서에서만 찾아요</span></div>`,
    suggest: ['국내 출장 숙박비 한도가 얼마야?', '연차는 어떻게 신청해?', '자료를 외부로 보내려면?'],
    placeholder: '회사 규정이나 문서에 대해 물어보세요'
  });
  const send = async text => {
    const my = token; userMsg(text);
    const id = aiShell(`<span class="sp">${ic('book')}</span>`);
    const hit = KB.find(x => x.re.test(text));
    if (!hit) { await steps(id, ['문서 검색'], my); await stream(id, '예시 문서에서는 답을 찾지 못했어요. 찾지 못하면 지어내지 않고 이렇게 말해요. 추천 질문을 눌러 보세요.', my); return; }
    if (!await steps(id, hit.steps, my)) return;
    if (!await stream(id, hit.a, my)) return;
    extra(id, `<div class="cite">${hit.cite.map(c => `<a role="button" tabindex="0" data-toast="데모: 원문 미리보기는 열리지 않아요">${esc(c)}</a>`).join('')}</div>`);
  };
  wireChat(send);
  (async () => { const my = token; const id = aiShell(`<span class="sp">${ic('book')}</span>`); await stream(id, '규정, 매뉴얼, 처리된 고객센터 문의까지 찾아 근거와 함께 답해요. 문서는 VLM으로 표와 그림까지 읽어서 문맥 단위로 나눠 두었어요.', my); })();
}

/* ---------- 회의노트 ---------- */
const LINES = [['화자 1','이번 주 문의가 많았던 건 계정 잠금이에요.'],['화자 2','잠금 해제 안내를 이용안내에 넣으면 줄어들 것 같아요.'],['화자 1','좋아요. 이지은 님이 금요일까지 문구 써 주실래요?'],['화자 3','네, 금요일까지 할게요. 태국어 번역도 같이 할게요.'],['화자 2','그리고 다음 달 교육 일정은 1월 2주 차로 잡죠.']];
function meeting() {
  view.innerHTML = `<div class="pad">
    <div class="rec"><button type="button" class="recb" id="rec" aria-label="녹음 시작">${ic('mic')}</button><div><b id="rect">예시 회의 녹음 시작</b><br><small style="color:var(--m)">무음 구간은 건너뛰고, 화자를 나눠 기록해요 (faster-whisper · 화자 분리)</small></div></div>
    <div class="tr" id="tr"><p style="color:var(--m)">녹음 버튼을 누르면 예시 회의가 기록돼요.</p></div><div id="sum"></div></div>`;
  $('#rec').addEventListener('click', async e => {
    const my = token, b = e.currentTarget; if (b.classList.contains('on')) return;
    b.classList.add('on'); b.innerHTML = ic('stop'); $('#rect').textContent = '녹음 중 · 00:00';
    const tr = $('#tr'); tr.innerHTML = '';
    for (let i = 0; i < LINES.length; i++) {
      await sleep(900); if (my !== token) return;
      $('#rect').textContent = `녹음 중 · 00:${String((i + 1) * 7).padStart(2, '0')}`;
      tr.insertAdjacentHTML('beforeend', `<p><b>${LINES[i][0]}</b>${esc(LINES[i][1])}</p>`);
    }
    b.classList.remove('on'); b.innerHTML = ic('mic'); $('#rect').textContent = '녹음 끝 · 요약 만드는 중';
    await sleep(900); if (my !== token) return;
    $('#rect').textContent = '회의록 완성';
    $('#sum').innerHTML = `<div class="sum"><h5>요약</h5><ul><li>이번 주 문의 1위는 계정 잠금</li><li>이용안내에 잠금 해제 안내를 넣기로 함</li></ul><h5>할 일</h5><ul><li>이지은: 잠금 해제 안내 문구 + 태국어 번역 (금요일까지)</li></ul><h5>정해진 일정</h5><ul><li>다음 달 교육: 1월 2주 차</li></ul><small style="color:var(--m)">정해지지 않은 다음 안건은 지어내지 않아요.</small></div>`;
  });
}

/* ---------- 관리자 (어드민 화면을 같은 앱 안에) ---------- */
function admin(v = 'dash') {
  const f = $('#adminFrame');
  if (f) { f.contentWindow.postMessage({view: v}, '*'); return; }
  view.innerHTML = `<iframe id="adminFrame" class="admin-frame" title="관리자" src="admin.html?bare=1&lang=ko&v=${encodeURIComponent(v)}${app.classList.contains('dk') ? '&dark=1' : ''}"></iframe>`;
}

/* ---------- 문서 번역 ---------- */
const TR = {
  EN: 'Notice on Year-End System Maintenance\n\nThe groupware will be unavailable from 10 p.m. on Dec 30 to 2 a.m. on Dec 31 for server maintenance. Please save your drafts in advance.\n\n- Information Strategy Team',
  TH: 'ประกาศการบำรุงรักษาระบบช่วงสิ้นปี\n\nระบบกรุ๊ปแวร์จะไม่สามารถใช้งานได้ตั้งแต่ 22:00 น. วันที่ 30 ธ.ค. ถึง 02:00 น. วันที่ 31 ธ.ค. เพื่อบำรุงรักษาเซิร์ฟเวอร์ กรุณาบันทึกร่างเอกสารไว้ล่วงหน้า\n\n- ทีมกลยุทธ์สารสนเทศ'
};
function translate() {
  view.innerHTML = `<div class="pad"><div class="lang"><span style="color:var(--m);font-size:14px">한국어 →</span><button type="button" class="on" data-l="EN">영어</button><button type="button" data-l="TH">태국어</button><button type="button" class="send" id="go" style="margin-left:auto;width:auto;border-radius:18px;padding:0 16px;height:36px">번역하기</button></div>
  <div class="two"><textarea aria-label="원문">연말 시스템 점검 안내

12월 30일 밤 10시부터 31일 새벽 2시까지 서버 점검으로 그룹웨어를 쓸 수 없습니다. 작성 중인 문서는 미리 저장해 주세요.

- 정보전략팀</textarea><div class="out" id="out" aria-live="polite">번역 결과가 여기에 나와요.</div></div>
  <div class="fileb"><span class="ext" style="background:#2b579a">DOCX</span>파일 번역은 표, 글꼴, 줄 바꿈 같은 원본 형식을 그대로 두고 글자만 바꿔요 (Word · Excel · PPT · PDF)</div></div>`;
  let L = 'EN';
  view.querySelectorAll('[data-l]').forEach(b => b.addEventListener('click', () => { L = b.dataset.l; view.querySelectorAll('[data-l]').forEach(x => x.classList.toggle('on', x === b)); }));
  $('#go').addEventListener('click', async () => {
    const my = token, out = $('#out'); out.textContent = '';
    const t = TR[L];
    for (let i = 0; i < t.length; i += 3) { if (my !== token) return; out.textContent = t.slice(0, i + 3); await sleep(12); }
  });
}

go('home');
})();
