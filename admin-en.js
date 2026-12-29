(() => {
const D = {'실제 서비스가 아닌 포트폴리오용 예시 데모입니다 · 백엔드 연결 없음 · 이름·수치는 모두 예시 데이터':'Portfolio demo, not the real service · no backend · all names and numbers are sample data',
 '관리자':'Admin','운영':'Operations','관리':'Management','대시보드':'Dashboard','토큰 사용량':'Token usage','대화 기록 · 오류':'Chat logs · Errors','운영 점검':'Operations check',
 '사용자 · 권한':'Users · Permissions','문서 관리':'Documents','AI 모델 설정':'AI model settings','공지 · 이용안내':'Notices · Guide','관':'A','정보전략 · 예시 계정':'IT Strategy · sample account',
 '메뉴 닫기':'Close menu','메뉴 열기':'Open menu','다크 모드':'Dark mode'};
document.documentElement.lang = 'en'; document.title = 'AI Officer admin demo · Wonkyoung Woo portfolio';
const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
for (let n; (n = w.nextNode());) { const k = n.nodeValue.trim(); if (D[k]) n.nodeValue = n.nodeValue.replace(k, D[k]); }
document.querySelectorAll('[aria-label]').forEach(e => { const k = e.getAttribute('aria-label'); if (D[k]) e.setAttribute('aria-label', D[k]); });
})();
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
const DEPTS = ['Planning','Production Control','Quality','Purchasing','Finance','Sales','Facilities','Thailand subsidiary'];
const NAMES = ['Gildong Hong','Minsu Kim','Jieun Lee','Seojun Park','Haneul Jung','Seoyeon Yoon','Doyun Choi','Yerin Kang','Hyunwoo Cho','Jimin Han','Sehun Oh','Jiwoo Seo'];
const USERS = NAMES.map((n, i) => ({n, d: DEPTS[i % DEPTS.length], auth: i % 4 === 3 ? 'Employee ID + password' : 'Groupware SSO', tok: [182, 95, 141, 60, 33, 120, 77, 150, 48, 102, 25, 66][i], last: ['Just now','3 min ago','12 min ago','1 hr ago','Today 09:12','Yesterday','Today 08:40','2 hr ago','Yesterday','Today 10:02','3 days ago','Today 07:55'][i], role: i === 0 ? 'Admin' : 'User'}));
const COLS = [
 {n:'Company rules and guidelines', docs:214, st:'Done', p:100, who:'All employees'},
 {n:'Quality documents (8D, inspection criteria)', docs:532, st:'Done', p:100, who:'Quality · Production Control'},
 {n:'Purchase contracts', docs:96, st:'Indexing', p:64, who:'Purchasing'},
 {n:'Finance guidelines', docs:41, st:'Done', p:100, who:'Finance'},
 {n:'Resolved help-desk tickets', docs:1288, st:'Done', p:100, who:'All employees'},
 {n:'Equipment manuals (Thailand)', docs:73, st:'Parsing', p:28, who:'Facilities · Thailand subsidiary'}
];
const LOGS = [
 {u:'Minsu Kim', q:'Top 5 items by quality defects last month', svc:'AI MES', ok:1, t:'10:21', tok:'3.2K'},
 {u:'Jieun Lee', q:'What is the hotel limit in the travel expense rules?', svc:'Knowledge search', ok:1, t:'10:18', tok:'1.9K'},
 {u:'Seojun Park', q:'Make a monthly sales chart from this Excel file', svc:'Unified AI', ok:0, t:'10:11', tok:'—', err:'AI_TIMEOUT · stopped after a slow response (120 s)'},
 {u:'Gildong Hong', q:'Write the subscription request based on last month', svc:'AI assistant', ok:1, t:'10:05', tok:'4.8K'},
 {u:'Haneul Jung', q:'Summarize the meeting recording, action items only', svc:'Meeting notes', ok:1, t:'09:58', tok:'6.1K'},
 {u:'Seoyeon Yoon', q:'Translate this PDF into Thai', svc:'Translation', ok:0, t:'09:41', tok:'—', err:'FILE_PARSE · scanned image PDF, succeeded after OCR retry'},
 {u:'Doyun Choi', q:'Show this week total mold work hours', svc:'AI MES', ok:1, t:'09:30', tok:'2.7K'}
];
const OPS = [
 ['backend','API · LangGraph Agent',1,'CPU 22% · memory 1.9 GB'],['worker-ingest','Document ingestion (Celery)',1,'queue 3'],['worker-jobs','File creation · translation',1,'queue 0'],
 ['milvus','Vector search',1,'6 collections'],['postgres','Business DB',1,'cache hit 86%'],['redis','Queue · cache',1,'memory 210 MB'],['stt','Meeting notes STT',2,'1 waiting for GPU'],['langfuse','LLM observability',1,'2,104 traces today'],['nginx','HTTPS proxy',1,'0 5xx']
];

/* views */
const V = {};
V.dash = () => `
 <div class="kpis">
  <div class="kpi"><span>Users today</span><b>312</b><em>+4.1% vs last week</em></div>
  <div class="kpi"><span>Questions today</span><b>2,846</b><em>+7.8%</em></div>
  <div class="kpi"><span>Avg response time</span><b>6.4 s</b><em>-0.8 s</em></div>
  <div class="kpi"><span>Error rate</span><b>0.6%</b><em class="dn">+0.1%p</em></div>
 </div>
 <div class="grid2" style="margin-top:12px">
  <div class="card"><div class="h">Questions by hour <small>today</small></div><div class="bars-wrap"><div class="bars">${[12,8,5,4,6,22,88,210,320,298,260,190,240,280,265,230,180,95,40,22].map((v, i) => `<div style="height:${v / 3.2}%" title="${i + 4}:00 · ${v}"><span>${i % 4 === 0 ? i + 4 + ':00' : ''}</span></div>`).join('')}</div></div></div>
  <div class="card"><div class="h">Usage by service</div>${[['Unified AI',38],['Knowledge search',21],['AI MES',16],['AI assistant',11],['Meeting notes',8],['Translation',6]].map(([n, v]) => `<div class="row" style="padding:8px 0;border:0"><span class="tx">${n}</span><div class="prog"><i style="width:${v * 2.4}%"></i></div><span class="meta" style="width:36px;text-align:right">${v}%</span></div>`).join('')}</div>
 </div>
 <div class="h">Recent errors <span class="sp"><button class="btn sm" data-go="logs">View all</button></span></div>
 <div class="rows">${LOGS.filter(l => !l.ok).map(l => `<div class="row click" data-log="${LOGS.indexOf(l)}"><span class="dot b"></span><span class="tx"><b>${esc(l.svc)} · ${esc(l.u)}</b><small class="err">${esc(l.err)}</small></span><time>${l.t}</time></div>`).join('')}</div>`;

V.usage = () => `
 <div class="kpis">
  <div class="kpi"><span>Tokens this month</span><b>142M</b><em>61% of limit</em></div>
  <div class="kpi"><span>Projected cost</span><b>₩ 1,180,000</b><em>-9% vs last month</em></div>
  <div class="kpi"><span>Users at limit</span><b>3</b><em class="dn">5-hour limit</em></div>
  <div class="kpi"><span>Cache savings</span><b>18%</b><em>prompt cache</em></div>
 </div>
 <div class="h">Usage by user <small>5-hour limit 1.8M tokens</small></div>
 <div class="tools"><input class="search" id="uq" placeholder="Search name or team"></div>
 <div class="tbl"><table><thead><tr><th>Name</th><th>Team</th><th>Used today</th><th>Of 5-hour limit</th><th>Last used</th></tr></thead><tbody id="ut"></tbody></table></div>`;
const drawUsage = q => { $('#ut').innerHTML = USERS.filter(u => !q || (u.n + u.d).includes(q)).map(u => { const p = Math.min(100, Math.round(u.tok / 1.8)); return `<tr><td>${u.n}</td><td>${u.d}</td><td>${u.tok * 10}K</td><td><div class="prog ${p > 80 ? 'w' : ''}"><i style="width:${p}%"></i></div></td><td>${u.last}</td></tr>`; }).join(''); };

V.logs = () => `
 <div class="tools"><div class="seg" id="lseg"><button class="on" data-f="all">All</button><button data-f="err">Errors only</button></div><input class="search" id="lq" placeholder="Search question or user"></div>
 <div class="rows" id="ll"></div>`;
let lf = 'all';
const drawLogs = q => { $('#ll').innerHTML = LOGS.filter(l => (lf === 'all' || !l.ok) && (!q || (l.q + l.u).includes(q))).map(l => `<div class="row click" data-log="${LOGS.indexOf(l)}"><span class="dot ${l.ok ? '' : 'b'}"></span><span class="tx"><b>${esc(l.q)}</b><small class="${l.ok ? '' : 'err'}">${esc(l.u)} · ${esc(l.svc)}${l.ok ? ' · ' + l.tok + ' tokens' : ' · ' + esc(l.err)}</small></span><time>${l.t}</time></div>`).join('') || '<div class="row"><span class="tx"><small>No results.</small></span></div>'; };

V.ops = () => `
 <div class="h">Container status <small>9 key of 29 · sample</small><span class="sp"><button class="btn sm" id="rep">Make monthly report</button></span></div>
 <div class="rows">${OPS.map(o => `<div class="row"><span class="dot ${o[2] === 2 ? 'w' : ''}"></span><span class="tx"><b>${o[0]}</b><small>${o[1]}</small></span><span class="meta">${o[3]}</span></div>`).join('')}</div>
 <div class="h">Server cleanup results</div>
 <div class="kpis"><div class="kpi"><span>Disk</span><b>91% → 48%</b></div><div class="kpi"><span>DB</span><b>14GB → 1.9GB</b></div><div class="kpi"><span>Log compression</span><b>97GB → 5.9GB</b></div><div class="kpi"><span>Containers</span><b>34 → 29</b></div></div>`;

V.users = () => `
 <div class="tools"><input class="search" id="pq" placeholder="Search name or team"><button class="btn" data-dept>Team permissions</button></div>
 <div class="tbl"><table><thead><tr><th>Name</th><th>Team</th><th>Login</th><th>Role</th><th></th></tr></thead><tbody id="pt"></tbody></table></div>
 <p style="font-size:13px;color:var(--m)">Permissions are granted to teams and people separately. A parent team permission is not inherited by sub-teams (no inheritance).</p>`;
const drawUsers = q => { $('#pt').innerHTML = USERS.filter(u => !q || (u.n + u.d).includes(q)).map(u => `<tr class="click" data-user="${USERS.indexOf(u)}"><td>${u.n}</td><td>${u.d}</td><td><span class="pill ${u.auth.includes('SSO') ? 'ok' : ''}">${u.auth}</span></td><td>${u.role}</td><td style="color:var(--m)">›</td></tr>`).join(''); };
const PERMS = [['Knowledge search','only documents within permissions'],['AI MES','parts · molds · Thailand'],['AI assistant','mail · approvals · schedule'],['Translation','file upload included'],['File download','preview only for ID login']];

V.docs = () => `
 <div class="tools"><button class="btn pri" id="up">Upload documents</button><span style="color:var(--m);font-size:13px">VLM parsing → contextual chunking → embedding → Milvus index</span></div>
 <div class="rows">${COLS.map((c, i) => `<div class="row"><span class="tx"><b>${c.n}</b><small>${c.docs.toLocaleString()} docs · visible to: ${c.who}</small></span><div class="prog ${c.p < 100 ? 'w' : ''}"><i style="width:${c.p}%" id="cp${i}"></i></div><span class="pill ${c.p === 100 ? 'ok' : 'w'}" id="cs${i}">${c.st}</span></div>`).join('')}</div>`;

V.models = () => `
 <div class="rows">
  <div class="row"><span class="tx"><b>Default chat model</b><small>shared by Unified AI and assistants</small></span><select id="mdl"><option>GPT-5.6</option><option>GPT-5.6 mini</option><option>GPT-5.4</option></select></div>
  <div class="row"><span class="tx"><b>Reasoning strength</b><small>fast / default / deep</small></span><div class="seg" id="rseg"><button>Fast</button><button class="on">Default</button><button>Deep</button></div></div>
  <div class="row"><span class="tx"><b>5-hour token limit</b><small>per user</small></span><div class="rng" style="width:260px"><input type="range" id="lim" min="50" max="500" step="10" value="180"><b id="limv">1.8M</b></div></div>
  <div class="row"><span class="tx"><b>Do not store conversations at the AI provider</b><small>store=False</small></span><button class="sw on" data-sw aria-label="On"></button></div>
  <div class="row"><span class="tx"><b>Write actions only after a confirm card</b><small>sending mail · approvals · submit</small></span><button class="sw on" data-sw aria-label="On"></button></div>
  <div class="row"><span class="tx"><b>Stop slow responses</b><small>stops after 120 s and suggests a retry</small></span><button class="sw on" data-sw aria-label="On"></button></div>
 </div>
 <div class="foot"><button class="btn pri" id="save">Save</button></div>`;

V.notice = () => `
 <div class="tools"><button class="btn pri" id="nw">New notice</button></div>
 <div class="rows">${[['AI assistant can now change approval lines','All employees · read by 412','12.24'],['25-page user guide (KO/EN/TH) published','All employees · read by 388','12.22'],['New meeting notes template','All employees · read by 270','12.18'],['Scheduled maintenance (Sat 02:00-03:00)','All employees · read by 455','12.12']].map(n => `<div class="row"><span class="tx"><b>${n[0]}</b><small>${n[1]}</small></span><time>${n[2]}</time></div>`).join('')}</div>`;

const TITLES = {dash:'Dashboard', usage:'Token usage', logs:'Chat logs · Errors', ops:'Operations check', users:'Users · Permissions', docs:'Documents', models:'AI model settings', notice:'Notices · Guide'};
const go = v => {
  view.innerHTML = V[v](); $('#title').textContent = TITLES[v];
  document.querySelectorAll('.side a').forEach(a => a.classList.toggle('on', a.dataset.v === v));
  $('#ad').classList.remove('nav'); scrollTo(0, 0);
  if (v === 'usage') { drawUsage(''); $('#uq').addEventListener('input', e => drawUsage(e.target.value.trim())); }
  if (v === 'logs') { lf = 'all'; drawLogs(''); $('#lq').addEventListener('input', e => drawLogs(e.target.value.trim())); }
  if (v === 'users') { drawUsers(''); $('#pq').addEventListener('input', e => drawUsers(e.target.value.trim())); }
  if (v === 'models') { $('#lim').addEventListener('input', e => $('#limv').textContent = (e.target.value / 100) + 'M'); }
  if (v === 'docs') { COLS.forEach((c, i) => { if (c.p < 100) { const t = setInterval(() => { if (!document.getElementById('cp' + i)) return clearInterval(t); c.p = Math.min(100, c.p + 6); $('#cp' + i).style.width = c.p + '%'; if (c.p === 100) { c.st = 'Done'; $('#cs' + i).textContent = 'Done'; $('#cs' + i).className = 'pill ok'; clearInterval(t); toast(c.n + ' indexing finished'); } }, 700); } }); }
};
document.addEventListener('click', e => {
  const a = e.target.closest('[data-v]'); if (a) return go(a.dataset.v);
  const g = e.target.closest('[data-go]'); if (g) return go(g.dataset.go);
  if (e.target.closest('[data-close]')) $('#ad').classList.remove('nav');
  const lg = e.target.closest('[data-log]'); if (lg) { const l = LOGS[+lg.dataset.log]; return openSheet(`<h3>${esc(l.q)}</h3><p class="s">${esc(l.u)} · ${esc(l.svc)} · today ${l.t}</p>${l.ok ? `<pre class="log">tool calls: ${l.svc === 'AI MES' ? 'mes_query(period=last_month)' : l.svc === 'Knowledge search' ? 'search_docs(permission filter, 12 candidates → 3 sources)' : 'agent_step × 3'}\ntokens: ${l.tok}\nresult: answered · sources shown</pre>` : `<pre class="log">${esc(l.err)}\nhandling: user told to retry; alert after 3 of the same error</pre>`}<div class="foot"><button class="btn" data-x>Close</button></div>`); }
  const us = e.target.closest('[data-user]'); if (us) { const u = USERS[+us.dataset.user]; return openSheet(`<h3>${u.n}</h3><p class="s">${u.d} · ${u.auth} · personal permissions (separate from team)</p>${PERMS.map((p, i) => `<div class="perm"><span>${p[0]}<small>${p[1]}</small></span><button class="sw ${i !== 4 || u.auth.includes('SSO') ? 'on' : ''}" data-sw></button></div>`).join('')}<div class="foot"><button class="btn" data-x>Cancel</button><button class="btn pri" data-x data-saved>Save</button></div>`); }
  if (e.target.closest('[data-dept]')) return openSheet(`<h3>Team permissions</h3><p class="s">Permissions given to a parent team are not inherited by sub-teams.</p>${DEPTS.slice(0, 6).map(d => `<div class="perm"><span>${d}<small>Knowledge search · AI MES</small></span><button class="sw on" data-sw></button></div>`).join('')}<div class="foot"><button class="btn" data-x>Cancel</button><button class="btn pri" data-x data-saved>Save</button></div>`);
  const sw = e.target.closest('[data-sw]'); if (sw) { sw.classList.toggle('on'); return; }
  if (e.target.closest('[data-saved]')) toast('Saved · this is a demo, nothing really changes');
  const sg = e.target.closest('.seg button'); if (sg) { sg.parentElement.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === sg)); if (sg.dataset.f) { lf = sg.dataset.f; drawLogs($('#lq').value.trim()); } return; }
  if (e.target.closest('#save')) toast('Saved · this is a demo, nothing really changes');
  if (e.target.closest('#rep')) toast('November monthly report created (sample)');
  if (e.target.closest('#up')) toast('Uploading is not available in the demo');
  if (e.target.closest('#nw')) toast('Writing notices is not available in the demo');
});
$('#ham').addEventListener('click', () => $('#ad').classList.add('nav'));
$('#theme').addEventListener('click', e => { const d = document.documentElement.classList.toggle('dk'); e.currentTarget.innerHTML = ic(d ? 'sun' : 'moon'); });
if (new URLSearchParams(location.search).get('dark')) { document.documentElement.classList.add('dk'); $('#theme').innerHTML = ic('sun'); }
addEventListener('message', e => { if (e.source !== parent) return; const d = e.data || {}; if (d.view && V[d.view]) go(d.view); if (typeof d.dark === 'boolean') document.documentElement.classList.toggle('dk', d.dark); });
const v0 = new URLSearchParams(location.search).get('v');
go(V[v0] ? v0 : 'dash');
})();
