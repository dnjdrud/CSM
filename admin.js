(() => {
'use strict';
const S = {
 menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
 moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
 grid:'<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
 chart:'<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
 chat:'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
 server:'<rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/>',
 users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
 doc:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
 cpu:'<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>',
 bell:'<path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/>'
};
const ic = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${S[k] || ''}</svg>`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $ = s => document.querySelector(s);
document.querySelectorAll('[data-ic]').forEach(e => e.outerHTML = ic(e.dataset.ic));
const view = $('#view'), sheet = $('#sheet');
const toast = m => { const t = document.createElement('div'); t.className = 'toast'; t.textContent = m; $('#toasts').appendChild(t); setTimeout(() => { t.style.opacity = 0; setTimeout(() => t.remove(), 400); }, 2600); };
const openSheet = h => { $('#sheetBody').innerHTML = h; sheet.showModal(); };
sheet.addEventListener('click', e => { if (e.target === sheet || e.target.closest('[data-x]')) sheet.close(); });

/* sample data */
const DEPTS = ['기획팀','생산관리팀','품질팀','구매팀','재무팀','영업팀','설비팀','태국법인'];
const NAMES = ['홍길동','김민수','이지은','박서준','정하늘','윤서연','최도윤','강예린','조현우','한지민','오세훈','서지우'];
const USERS = NAMES.map((n, i) => ({n, d: DEPTS[i % DEPTS.length], auth: i % 4 === 3 ? '사번+비밀번호' : '그룹웨어 SSO', tok: [182, 95, 141, 60, 33, 120, 77, 150, 48, 102, 25, 66][i], last: ['방금','3분 전','12분 전','1시간 전','오늘 09:12','어제','오늘 08:40','2시간 전','어제','오늘 10:02','3일 전','오늘 07:55'][i], role: i === 0 ? '관리자' : '사용자'}));
const COLS = [
 {n:'사내 규정·지침', docs:214, st:'완료', p:100, who:'전 직원'},
 {n:'품질 문서 (8D·검사기준)', docs:532, st:'완료', p:100, who:'품질팀 · 생산관리팀'},
 {n:'구매 계약서', docs:96, st:'색인 중', p:64, who:'구매팀'},
 {n:'재무 지침', docs:41, st:'완료', p:100, who:'재무팀'},
 {n:'고객센터 처리 문의', docs:1288, st:'완료', p:100, who:'전 직원'},
 {n:'설비 매뉴얼 (태국)', docs:73, st:'파싱 중', p:28, who:'설비팀 · 태국법인'}
];
const LOGS = [
 {u:'김민수', q:'지난달 품질 불량 상위 5개 품목 알려줘', svc:'AI MES', ok:1, t:'10:21', tok:'3.2K'},
 {u:'이지은', q:'출장비 정산 규정에서 숙박 한도가 얼마야?', svc:'사내 지식 검색', ok:1, t:'10:18', tok:'1.9K'},
 {u:'박서준', q:'이 엑셀에서 월별 매출 차트 만들어 줘', svc:'통합 AI', ok:0, t:'10:11', tok:'—', err:'AI_TIMEOUT · 응답 지연으로 중단 (120초)'},
 {u:'홍길동', q:'구독료 품의 지난달 거 참고해서 써줘', svc:'AI 비서', ok:1, t:'10:05', tok:'4.8K'},
 {u:'정하늘', q:'회의 녹음 요약해서 액션 아이템만 뽑아줘', svc:'회의노트', ok:1, t:'09:58', tok:'6.1K'},
 {u:'윤서연', q:'이 PDF 태국어로 번역해 줘', svc:'문서 번역', ok:0, t:'09:41', tok:'—', err:'FILE_PARSE · 스캔 이미지 PDF, OCR 재시도 후 성공'},
 {u:'최도윤', q:'금형 공수 이번 주 합계 보여줘', svc:'AI MES', ok:1, t:'09:30', tok:'2.7K'}
];
const OPS = [
 ['backend','API · LangGraph Agent',1,'CPU 22% · 메모리 1.9GB'],['worker-ingest','문서 수집 (Celery)',1,'대기열 3건'],['worker-jobs','파일 생성·번역',1,'대기열 0건'],
 ['milvus','벡터 검색',1,'컬렉션 6개'],['postgres','업무 DB',1,'캐시 적중률 86%'],['redis','큐 · 캐시',1,'메모리 210MB'],['stt','회의노트 STT',2,'GPU 대기 1건'],['langfuse','LLM 관측',1,'오늘 추적 2,104건'],['nginx','HTTPS 프록시',1,'5xx 0건']
];

/* views */
const V = {};
V.dash = () => `
 <div class="kpis">
  <div class="kpi"><span>오늘 사용자</span><b>312명</b><em>+4.1% 지난주 대비</em></div>
  <div class="kpi"><span>오늘 질문</span><b>2,846건</b><em>+7.8%</em></div>
  <div class="kpi"><span>평균 응답 시간</span><b>6.4초</b><em>-0.8초</em></div>
  <div class="kpi"><span>오류율</span><b>0.6%</b><em class="dn">+0.1%p</em></div>
 </div>
 <div class="grid2" style="margin-top:12px">
  <div class="card"><div class="h">시간대별 질문 <small>오늘</small></div><div class="bars-wrap"><div class="bars">${[12,8,5,4,6,22,88,210,320,298,260,190,240,280,265,230,180,95,40,22].map((v, i) => `<div style="height:${v / 3.2}%" title="${i + 4}시 ${v}건"><span>${i % 4 === 0 ? i + 4 + '시' : ''}</span></div>`).join('')}</div></div></div>
  <div class="card"><div class="h">서비스별 사용</div>${[['통합 AI',38],['사내 지식 검색',21],['AI MES',16],['AI 비서',11],['회의노트',8],['문서 번역',6]].map(([n, v]) => `<div class="row" style="padding:8px 0;border:0"><span class="tx">${n}</span><div class="prog"><i style="width:${v * 2.4}%"></i></div><span class="meta" style="width:36px;text-align:right">${v}%</span></div>`).join('')}</div>
 </div>
 <div class="h">최근 오류 <span class="sp"><button class="btn sm" data-go="logs">전체 보기</button></span></div>
 <div class="rows">${LOGS.filter(l => !l.ok).map(l => `<div class="row click" data-log="${LOGS.indexOf(l)}"><span class="dot b"></span><span class="tx"><b>${esc(l.svc)} · ${esc(l.u)}</b><small class="err">${esc(l.err)}</small></span><time>${l.t}</time></div>`).join('')}</div>`;

V.usage = () => `
 <div class="kpis">
  <div class="kpi"><span>이번 달 토큰</span><b>1.42억</b><em>한도의 61%</em></div>
  <div class="kpi"><span>예상 비용</span><b>₩ 1,180,000</b><em>지난달 대비 -9%</em></div>
  <div class="kpi"><span>한도 도달 사용자</span><b>3명</b><em class="dn">5시간 한도</em></div>
  <div class="kpi"><span>캐시 절감</span><b>18%</b><em>프롬프트 캐시</em></div>
 </div>
 <div class="h">사용자별 사용량 <small>5시간 한도 180만 토큰</small></div>
 <div class="tools"><input class="search" id="uq" placeholder="이름·부서 검색"></div>
 <div class="tbl"><table><thead><tr><th>이름</th><th>부서</th><th>오늘 사용</th><th>5시간 한도 대비</th><th>마지막 사용</th></tr></thead><tbody id="ut"></tbody></table></div>`;
const drawUsage = q => { $('#ut').innerHTML = USERS.filter(u => !q || (u.n + u.d).includes(q)).map(u => { const p = Math.min(100, Math.round(u.tok / 1.8)); return `<tr><td>${u.n}</td><td>${u.d}</td><td>${u.tok}만</td><td><div class="prog ${p > 80 ? 'w' : ''}"><i style="width:${p}%"></i></div></td><td>${u.last}</td></tr>`; }).join(''); };

V.logs = () => `
 <div class="tools"><div class="seg" id="lseg"><button class="on" data-f="all">전체</button><button data-f="err">오류만</button></div><input class="search" id="lq" placeholder="질문·사용자 검색"></div>
 <div class="rows" id="ll"></div>`;
let lf = 'all';
const drawLogs = q => { $('#ll').innerHTML = LOGS.filter(l => (lf === 'all' || !l.ok) && (!q || (l.q + l.u).includes(q))).map(l => `<div class="row click" data-log="${LOGS.indexOf(l)}"><span class="dot ${l.ok ? '' : 'b'}"></span><span class="tx"><b>${esc(l.q)}</b><small class="${l.ok ? '' : 'err'}">${esc(l.u)} · ${esc(l.svc)}${l.ok ? ' · ' + l.tok + ' 토큰' : ' · ' + esc(l.err)}</small></span><time>${l.t}</time></div>`).join('') || '<div class="row"><span class="tx"><small>결과가 없어요.</small></span></div>'; };

V.ops = () => `
 <div class="h">컨테이너 상태 <small>29개 중 주요 9개 · 예시</small><span class="sp"><button class="btn sm" id="rep">월마감 리포트 만들기</button></span></div>
 <div class="rows">${OPS.map(o => `<div class="row"><span class="dot ${o[2] === 2 ? 'w' : ''}"></span><span class="tx"><b>${o[0]}</b><small>${o[1]}</small></span><span class="meta">${o[3]}</span></div>`).join('')}</div>
 <div class="h">서버 정리 결과</div>
 <div class="kpis"><div class="kpi"><span>디스크</span><b>91% → 48%</b></div><div class="kpi"><span>DB</span><b>14GB → 1.9GB</b></div><div class="kpi"><span>로그 압축</span><b>97GB → 5.9GB</b></div><div class="kpi"><span>컨테이너</span><b>34 → 29개</b></div></div>`;

V.users = () => `
 <div class="tools"><input class="search" id="pq" placeholder="이름·부서 검색"><button class="btn" data-dept>부서 권한</button></div>
 <div class="tbl"><table><thead><tr><th>이름</th><th>부서</th><th>로그인</th><th>역할</th><th></th></tr></thead><tbody id="pt"></tbody></table></div>
 <p style="font-size:13px;color:var(--m)">권한은 부서와 개인에 따로 줍니다. 상위 부서 권한이 하위 부서로 자동 상속되지 않아요(비상속).</p>`;
const drawUsers = q => { $('#pt').innerHTML = USERS.filter(u => !q || (u.n + u.d).includes(q)).map(u => `<tr class="click" data-user="${USERS.indexOf(u)}"><td>${u.n}</td><td>${u.d}</td><td><span class="pill ${u.auth.includes('SSO') ? 'ok' : ''}">${u.auth}</span></td><td>${u.role}</td><td style="color:var(--m)">›</td></tr>`).join(''); };
const PERMS = [['사내 지식 검색','권한 안의 문서만 검색'],['AI MES','부품·금형·태국'],['AI 비서','메일·결재·일정'],['문서 번역','파일 업로드 포함'],['파일 다운로드','사번 로그인은 미리보기만']];

V.docs = () => `
 <div class="tools"><button class="btn pri" id="up">문서 올리기</button><span style="color:var(--m);font-size:13px">VLM 파싱 → 문맥 청킹 → 임베딩 → Milvus 색인</span></div>
 <div class="rows">${COLS.map((c, i) => `<div class="row"><span class="tx"><b>${c.n}</b><small>${c.docs.toLocaleString()}개 · 볼 수 있는 사람: ${c.who}</small></span><div class="prog ${c.p < 100 ? 'w' : ''}"><i style="width:${c.p}%" id="cp${i}"></i></div><span class="pill ${c.p === 100 ? 'ok' : 'w'}" id="cs${i}">${c.st}</span></div>`).join('')}</div>`;

V.models = () => `
 <div class="rows">
  <div class="row"><span class="tx"><b>기본 채팅 모델</b><small>통합 AI·비서 공통</small></span><select id="mdl"><option>GPT-5.6</option><option>GPT-5.6 mini</option><option>GPT-5.4</option></select></div>
  <div class="row"><span class="tx"><b>추론 강도</b><small>빠르게 / 기본 / 깊게</small></span><div class="seg" id="rseg"><button>빠르게</button><button class="on">기본</button><button>깊게</button></div></div>
  <div class="row"><span class="tx"><b>5시간 토큰 한도</b><small>사용자 1명 기준</small></span><div class="rng" style="width:260px"><input type="range" id="lim" min="50" max="500" step="10" value="180"><b id="limv">180만</b></div></div>
  <div class="row"><span class="tx"><b>외부 AI 대화 저장 안 함</b><small>store=False</small></span><button class="sw on" data-sw aria-label="켜짐"></button></div>
  <div class="row"><span class="tx"><b>쓰기 작업은 확인 카드 후 실행</b><small>메일 발송 · 결재 · 상신</small></span><button class="sw on" data-sw aria-label="켜짐"></button></div>
  <div class="row"><span class="tx"><b>응답 지연 중단</b><small>120초가 지나면 멈추고 다시 시도 안내</small></span><button class="sw on" data-sw aria-label="켜짐"></button></div>
 </div>
 <div class="foot"><button class="btn pri" id="save">저장</button></div>`;

V.notice = () => `
 <div class="tools"><button class="btn pri" id="nw">공지 쓰기</button></div>
 <div class="rows">${[['AI 비서 결재선 변경 기능 안내','전 직원 · 읽음 412명','12.24'],['이용안내 25쪽 (KO/EN/TH) 공개','전 직원 · 읽음 388명','12.22'],['회의노트 양식 추가','전 직원 · 읽음 270명','12.18'],['정기 점검 안내 (토 02:00~03:00)','전 직원 · 읽음 455명','12.12']].map(n => `<div class="row"><span class="tx"><b>${n[0]}</b><small>${n[1]}</small></span><time>${n[2]}</time></div>`).join('')}</div>`;

const TITLES = {dash:'대시보드', usage:'토큰 사용량', logs:'대화 기록 · 오류', ops:'운영 점검', users:'사용자 · 권한', docs:'문서 관리', models:'AI 모델 설정', notice:'공지 · 이용안내'};
const go = v => {
  view.innerHTML = V[v](); $('#title').textContent = TITLES[v];
  document.querySelectorAll('.side a').forEach(a => a.classList.toggle('on', a.dataset.v === v));
  $('#ad').classList.remove('nav'); scrollTo(0, 0);
  if (v === 'usage') { drawUsage(''); $('#uq').addEventListener('input', e => drawUsage(e.target.value.trim())); }
  if (v === 'logs') { lf = 'all'; drawLogs(''); $('#lq').addEventListener('input', e => drawLogs(e.target.value.trim())); }
  if (v === 'users') { drawUsers(''); $('#pq').addEventListener('input', e => drawUsers(e.target.value.trim())); }
  if (v === 'models') { $('#lim').addEventListener('input', e => $('#limv').textContent = e.target.value + '만'); }
  if (v === 'docs') { COLS.forEach((c, i) => { if (c.p < 100) { const t = setInterval(() => { if (!document.getElementById('cp' + i)) return clearInterval(t); c.p = Math.min(100, c.p + 6); $('#cp' + i).style.width = c.p + '%'; if (c.p === 100) { c.st = '완료'; $('#cs' + i).textContent = '완료'; $('#cs' + i).className = 'pill ok'; clearInterval(t); toast(c.n + ' 색인을 마쳤어요'); } }, 700); } }); }
};
document.addEventListener('click', e => {
  const a = e.target.closest('[data-v]'); if (a) return go(a.dataset.v);
  const g = e.target.closest('[data-go]'); if (g) return go(g.dataset.go);
  if (e.target.closest('[data-close]')) $('#ad').classList.remove('nav');
  const lg = e.target.closest('[data-log]'); if (lg) { const l = LOGS[+lg.dataset.log]; return openSheet(`<h3>${esc(l.q)}</h3><p class="s">${esc(l.u)} · ${esc(l.svc)} · 오늘 ${l.t}</p>${l.ok ? `<pre class="log">도구 호출: ${l.svc === 'AI MES' ? 'mes_query(period=지난달)' : l.svc === '사내 지식 검색' ? 'search_docs(권한 필터 적용, 후보 12 → 근거 3)' : 'agent_step × 3'}\n토큰: ${l.tok}\n결과: 정상 응답 · 근거 표시</pre>` : `<pre class="log">${esc(l.err)}\n처리: 사용자에게 다시 시도 안내, 같은 오류 3회 이상이면 알림</pre>`}<div class="foot"><button class="btn" data-x>닫기</button></div>`); }
  const us = e.target.closest('[data-user]'); if (us) { const u = USERS[+us.dataset.user]; return openSheet(`<h3>${u.n}</h3><p class="s">${u.d} · ${u.auth} · 개인 권한 (부서 권한과 별도)</p>${PERMS.map((p, i) => `<div class="perm"><span>${p[0]}<small>${p[1]}</small></span><button class="sw ${i !== 4 || u.auth.includes('SSO') ? 'on' : ''}" data-sw></button></div>`).join('')}<div class="foot"><button class="btn" data-x>취소</button><button class="btn pri" data-x data-saved>저장</button></div>`); }
  if (e.target.closest('[data-dept]')) return openSheet(`<h3>부서 권한</h3><p class="s">상위 부서에 준 권한은 하위 부서로 상속되지 않아요.</p>${DEPTS.slice(0, 6).map(d => `<div class="perm"><span>${d}<small>사내 지식 검색 · AI MES</small></span><button class="sw on" data-sw></button></div>`).join('')}<div class="foot"><button class="btn" data-x>취소</button><button class="btn pri" data-x data-saved>저장</button></div>`);
  const sw = e.target.closest('[data-sw]'); if (sw) { sw.classList.toggle('on'); return; }
  if (e.target.closest('[data-saved]')) toast('저장했어요 · 예시 데모라 실제로 바뀌지는 않아요');
  const sg = e.target.closest('.seg button'); if (sg) { sg.parentElement.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === sg)); if (sg.dataset.f) { lf = sg.dataset.f; drawLogs($('#lq').value.trim()); } return; }
  if (e.target.closest('#save')) toast('저장했어요 · 예시 데모라 실제로 바뀌지는 않아요');
  if (e.target.closest('#rep')) toast('11월 월마감 리포트를 만들었어요 (예시)');
  if (e.target.closest('#up')) toast('예시 데모에서는 파일을 올릴 수 없어요');
  if (e.target.closest('#nw')) toast('예시 데모에서는 공지를 쓸 수 없어요');
});
$('#ham').addEventListener('click', () => $('#ad').classList.add('nav'));
$('#theme').addEventListener('click', e => { const d = document.documentElement.classList.toggle('dk'); e.currentTarget.innerHTML = ic(d ? 'sun' : 'moon'); });
if (new URLSearchParams(location.search).get('dark')) { document.documentElement.classList.add('dk'); $('#theme').innerHTML = ic('sun'); }
addEventListener('message', e => { if (e.source !== parent) return; const d = e.data || {}; if (d.view && V[d.view]) go(d.view); if (typeof d.dark === 'boolean') document.documentElement.classList.toggle('dk', d.dark); });
const v0 = new URLSearchParams(location.search).get('v');
go(V[v0] ? v0 : 'dash');
})();
