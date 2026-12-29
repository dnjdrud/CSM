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
  {k:'A', name:'My AI Assistant', tag:'All-in-one', last:'Ask me anything. I can turn frequent tasks into assistants.', time:''},
  {k:'C', name:'Approval assistant', last:'You have 2 new approvals', time:'11:05 AM', news:2},
  {k:'O', name:'Weekly report assistant', last:'I collected 5 weekly reports from the team', time:'11:30 AM', news:1},
  {k:'F', name:'Mail assistant', last:'3 emails need a reply', time:'Yesterday'},
  {k:'E', name:'Schedule assistant', last:'Weekly meeting tomorrow at 10 AM', time:'Yesterday'}
];
const bot = k => BOTS.find(b => b.k === k) || BOTS[0];
const working = new Set();

/* ---------- shell ---------- */
const app = $('#app'), view = $('#view');
const TITLES = {home:'Home', chat:'Unified AI', secretary:'My AI Assistant', search:'Company knowledge search', meeting:'Meeting notes', translate:'Document translation'};
const ATITLES = {dash:'Admin · Dashboard', usage:'Admin · Token usage', logs:'Admin · Chat logs', ops:'Admin · Operations', users:'Admin · Users & permissions', docs:'Admin · Documents', models:'Admin · AI model settings', notice:'Admin · Notices'};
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
function chatUI({head, strip = '', suggest = [], placeholder = 'Type a message', onSend}) {
  return `<div class="chat">${head}${strip}<div class="msgs" id="msgs"></div>
    <div class="suggest" id="sug">${suggest.map(s => `<button type="button" data-s="${esc(s)}">${esc(s)}</button>`).join('')}</div>
    <div class="composer"><div class="box"><textarea id="inp" rows="1" placeholder="${esc(placeholder)}" aria-label="Message"></textarea><button type="button" class="send" id="snd" aria-label="Send" disabled>${ic('up')}</button></div></div></div>`;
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
  const row = [...BOTS].reverse().map(b => `<button type="button" data-bot="${b.k}" title="${esc(b.name)}" aria-label="${esc(b.name)}${b.news ? ', new' : ''}">${ch(b.k, working.has(b.k) ? 'write' : (b.news ? 'hop' : ''))}${b.news ? `<em class="n">${b.news}</em>` : ''}</button>`).join('');
  view.innerHTML = `<div class="pad">
    <div class="team"><span class="logo"><img src="assets/A.webp" alt="">AI OFFICER</span>
      <button type="button" class="bub" id="bub" data-bot="C"></button>
      <div class="row">${row}</div></div>
    <div class="box"><textarea id="hq" rows="2" placeholder="How can I help? Attach a file and ask about it." aria-label="Question"></textarea>
      <div class="tools">${ic('clip')}<span class="pill">GPT-5.6</span><span class="pill">Fast</span><button type="button" class="send" id="hs" aria-label="Send" disabled>${ic('up')}</button></div></div>
    <div class="chips"><button type="button" data-ask="Organize my meeting notes">Organize meeting notes</button><button type="button" data-ask="Analyze my Excel data">Analyze Excel data</button><button type="button" data-ask="Make a report deck">Make a report deck</button></div>
    <div class="h3">What can I help you with?</div>
    <div class="grid2">
      ${tile('chat','spark','Unified AI','General questions, writing, organizing attachments')}
      ${tile('secretary','desk','My AI Assistant','Hand off mail, approvals and schedules in plain words')}
      ${tile('translate','lang','Document translation','Translates while keeping the original layout')}
      ${tile('search','book','Company knowledge search','Answers from company documents you are allowed to see')}
      ${tile('meeting','mic','Meeting notes','Record and get a per-speaker transcript and summary')}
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


const GEN = [
  [/meeting|memo|notes?/i, ['Understanding the request', 'No attachment · using a sample memo'], 'I organized the sample meeting memo.\n\n■ Decisions\n· The new onboarding guide ships in the 2nd week of January\n· Customer inquiry categories are simplified to 3 levels\n\n■ To-dos\n· Minsu Kim: guide draft (by 1/8)\n· Jieun Lee: category table (by 1/10)\n\n■ Next meeting\n· Thursday morning, 2nd week of January'],
  [/excel|data|analy/i, ['Reading the file (sample sales.xlsx)', 'Running Python code', 'Drawing a chart'], 'I analyzed the sample file (12 months of monthly sales).\n\n· The second-half average is 18% higher than the first half.\n· September is the highest (KRW 124 million) and February the lowest.\n· Only 2 months fell from the month before, both holiday months.\n\nIn the real service you can download this as an Excel file (with formulas).', 'xlsx'],
  [/report|deck|slides?|ppt/i, ['Making an outline', 'Writing 6 slides', 'Building the PPT file'], 'I made a report draft.\n\n1. Summary\n2. Current state and problems\n3. Direction\n4. Schedule\n5. Expected impact\n6. Requests\n\nIn the real service you can download it as a PPT file in the company template.', 'pptx'],
];
function chat(arg, {q} = {}) {
  view.innerHTML = chatUI({
    head: `<div class="chat-head"><span class="sp">${ic('spark')}</span>Unified AI <span class="sub">· questions, writing, file creation</span></div>`,
    suggest: ['Organize my meeting notes', 'Analyze my Excel data', 'Make a report deck', 'How was this service built?'],
    placeholder: 'Ask anything',
  });
  const send = async text => {
    const my = token; userMsg(text);
    const id = aiShell(sparkAv);
    let hit = GEN.find(([re]) => re.test(text));
    if (/how|built|architecture|stack|made/i.test(text) && !hit) hit = [0, ['Understanding the question'], 'This demo is a static page that copies only the screens.\n\nThe real AI Officer runs a LangGraph ReAct agent on FastAPI that picks its own tools. Company documents are parsed with a VLM, split by context and stored in Milvus hybrid search, and every search filters by the permissions of the user first. Writes such as mail and approvals run only after the user presses a confirm card.'];
    if (!hit) hit = [0, ['Understanding the question', 'Writing the answer'], `This is a demo, so I can only give prepared answers.\n\nFor "${text.slice(0, 40)}", the real service answers with a GPT-family model and picks tools such as document search or file creation on its own. Try the suggested questions below.`];
    if (!await steps(id, hit[1], my)) return;
    if (!await stream(id, hit[2], my)) return;
    if (hit[3]) extra(id, `<div class="fileb"><span class="ext" style="${hit[3] === 'pptx' ? 'background:#c43e1c' : ''}">${hit[3].toUpperCase()}</span>sample_${hit[3] === 'pptx' ? 'report' : 'sales_analysis'}.${hit[3]}<span style="margin-left:auto;color:var(--m)">Demo · no download</span></div>`);
  };
  wireChat(send);
  if (q) send(q);
  else (async () => { const my = token; const id = aiShell(sparkAv); await stream(id, 'Hi Gildong. Ask a question or hand me a file. You can also start with a suggestion below.', my); })();
}


const DOC0 = () => ({line:['Gildong Hong','Minsu Kim','Jieun Lee','Yujin Choi'], agree:['Haneul Jung','Seoyeon Yoon'], title:'Business software subscription request', price:'29,000', qty:'2', total:'58,000', why:'Recurring subscription', body:'Requesting payment for the business software subscription.'});
let doc = null, changed = new Set();
function secretary(k) {
  if (!k) return secList();
  const b = bot(k);
  doc = null; changed = new Set();
  const strip = `<div class="strip">${BOTS.map(x => `<button type="button" class="${x.k === k ? 'on' : ''}" data-go="secretary:${x.k}">${ch(x.k)}${esc(x.name)}</button>`).join('')}</div>`;
  const sug = {
    C: ['Summarize my pending approvals', 'Write the subscription request like last month'],
    O: ['Collect the team weekly reports'],
    F: ['List emails that need a reply'],
    E: ['What is on my schedule tomorrow?'],
    A: ['Summarize my pending approvals', 'List emails that need a reply', 'Collect weekly reports every Monday at 9']
  }[k] || [];
  view.innerHTML = `<div class="split" id="split">${chatUI({
    head: `<div class="chat-head">${ch(k)}${esc(b.name)}${b.tag ? `<span class="badge">${b.tag}</span>` : ''}<span class="sub">· reads the groupware with my permissions</span></div>`,
    strip, suggest: sug, placeholder: 'Tell me what to do or change'
  })}<div class="doc" id="doc"><div class="doc-in" id="docin"></div></div></div>`;
  const av = ch(k);
  const reply = async (text, my) => {
    const id = aiShell(av);
    const t = text.replace(/\s/g, '');
    const setWork = on => { on ? working.add(k) : working.delete(k); };
    setWork(true);
    try {
      if (/pending|waiting/i.test(t)) {
        if (!await steps(id, ['Reading the approval inbox (read-only)', 'Comparing with last month'], my)) return;
        if (!await stream(id, 'You have 2 pending approvals.\n\n1. Supplies purchase request · Haneul Jung, Business Support · KRW 412,000\n   30% more than last month.\n2. Travel expense claim · Seoyeon Yoon, Sales · KRW 186,500\n   All 3 receipts are attached.\n\nPlease check and press approve or reject.', my)) return;
        extra(id, `<div class="acts"><button type="button" class="pri" data-c="approve">Approve #1</button><button type="button" data-c="reject">Reject #1</button><button type="button" data-c="approve2">Approve #2</button></div>`);
      } else if (/request|write|draft/i.test(t) && k !== 'F') {
        if (!await steps(id, ['Found a past document: "Subscription payment" (1)', 'Loading the groupware request form', 'Checking my approval line', 'Filling in the document'], my)) return;
        doc = DOC0(); changed = new Set(); renderDoc(true);
        if (!await stream(id, 'I wrote the request document. Please check it on the right.\n\nWorth checking: the amount is the same as last month. I used your usual approval line.', my)) return;
        $('#sug').innerHTML = ['Change the final approver to Seojun Park', 'Change the quantity to 3', 'Looks good, submit it'].map(s => `<button type="button" data-s="${s}">${s}</button>`).join('');
      } else if (/approver|approvalline|change|final/i.test(t) && doc) {
        if (!await steps(id, ['Finding the person: Seojun Park (Finance)', 'Changing the approval line'], my)) return;
        doc.line[3] = 'Seojun Park'; doc.agree = ['Haneul Jung']; changed = new Set(['l3', 'agree']); renderDoc(true);
        await stream(id, 'I set the final approver to Seojun Park and removed Seoyeon Yoon from the agreement line.', my);
      } else if (/quantity|qty/i.test(t) && doc) {
        const n = (t.match(/(\d+)/) || [0, '3'])[1];
        if (!await steps(id, ['Changing the quantity', 'Recalculating the total'], my)) return;
        doc.qty = n; doc.total = (29000 * +n).toLocaleString('en-US'); changed = new Set(['qty', 'total']); renderDoc(true);
        await stream(id, `I changed the quantity to ${n} and recalculated the total to KRW ${doc.total}.`, my);
      } else if (/submit/i.test(t)) {
        if (!doc) { await stream(id, 'There is no document to submit yet. First say "Write the subscription request like last month".', my); return; }
        if (!await stream(id, 'Submit with the details below? It runs only when you press confirm.', my)) return;
        extra(id, `<div class="confirm"><b>${esc(doc.title)}</b>Approval line: ${doc.line.join(' → ')} · Total KRW ${doc.total}<div class="acts"><button type="button" class="pri" data-c="submit">Submit</button><button type="button" data-c="cancel">Cancel</button></div></div>`);
      } else if (/weekly/i.test(t) && /collect|gather|every/i.test(t)) {
        if (/every/i.test(t)) {
          if (!await steps(id, ['Creating a recurring schedule'], my)) return;
          await stream(id, 'I will collect the team weekly reports every Monday at 9 AM. You can change alarms in the assistant settings.', my);
        } else {
          if (!await steps(id, ['Finding this week reports on the board: 5', 'Summarizing per person'], my)) return;
          await stream(id, 'I collected 5 weekly reports for this week.\n\n· Minsu Kim: onboarding guide draft 70%\n· Jieun Lee: inquiry categories done\n· Yujin Choi: January training schedule confirmed\n· Seojun Park: budget spend check (92%)\n· Haneul Jung: supplies inventory in progress\n\nBlockers: none', my);
        }
      } else if (/mail|email/i.test(t)) {
        if (!await steps(id, ['Reading the inbox (read-only)', 'Deciding which need a reply'], my)) return;
        if (!await stream(id, '3 emails need a reply.\n\n1. Minsu Kim · guide review request (due today)\n2. External partner · please check the quote\n3. Jieun Lee · meeting time change\n\nShall I draft a reply? Sending happens only after you press confirm.', my)) return;
        extra(id, `<div class="acts"><button type="button" data-c="mail">Draft a reply to #1</button></div>`);
      } else if (/schedule|tomorrow|calendar/i.test(t)) {
        if (!await steps(id, ['Reading the calendar'], my)) return;
        await stream(id, 'You have 2 events tomorrow.\n\n· 10:00 AM weekly meeting (3rd-floor room)\n· 2:00 PM new-hire onboarding', my);
      } else {
        if (!await steps(id, ['Understanding the request'], my)) return;
        await stream(id, 'This is a demo, so it handles only set requests. Try a suggestion below.', my);
      }
    } finally { setWork(false); }
  };
  view.querySelector('.msgs').addEventListener('click', async e => {
    const c = e.target.closest('[data-c]'); if (!c) return;
    const my = token; const act = c.dataset.c; c.closest('.acts').querySelectorAll('button').forEach(x => x.disabled = true);
    const id = aiShell(av);
    const say = {
      approve: 'Approved #1, the supplies purchase request. (Demo, nothing really changes)',
      reject: 'Tell me the reason and I will reject it with that reason. (Demo)',
      approve2: 'Approved #2, the travel expense claim. (Demo)',
      submit: 'Submitted. You can find it in the groupware Sent box.\n\n(This demo has no backend, so nothing is really submitted. Direct submit in the real service is built, not yet tested.)',
      cancel: 'Not submitted. Tell me if anything else needs fixing.',
      mail: 'Here is a draft reply.\n\nHi Minsu, thanks for the guide draft. If you update the examples in chapter 2 to the latest screens, I will finish the review today. Thanks.\n\nA confirm card appears before sending. (Demo, nothing is sent)'
    }[act];
    await stream(id, say, my);
    if (act === 'submit') toast('Demo: nothing was really submitted');
  });
  wireChat(text => { const my = token; userMsg(text); reply(text, my); });
  (async () => { const my = token; const id = aiShell(av); await stream(id, `This is ${b.name}. ${b.last.replace(/[.]$/, '')}.`, my); })();
}
function renderDoc(open) {
  const d = doc; if (!d) return;
  const c = key => changed.has(key) ? ' class="chg"' : '';
  $('#docin').innerHTML = `<button type="button" class="doc-x" id="docx" aria-label="Close">×</button><h4>Preview · Request document</h4><p class="s">Tell me in the chat what to change. The preview appears after all edits are done.</p>
  <table class="form"><tr><td rowspan="2" class="lb">Approval</td><th>Drafter</th><th>Review</th><th>Review</th><th>Final</th></tr>
  <tr>${d.line.map((n, i) => `<td${c('l' + i)} style="height:46px">${esc(n)}</td>`).join('')}</tr></table>
  <table class="form" style="margin-top:6px"><tr><td class="lb">Agree</td><td${c('agree')} class="l">${d.agree.map(esc).join(', ')}</td></tr>
  <tr><td class="lb">CC</td><td class="l">Yujin Choi, Business Support</td></tr>
  <tr><td class="lb">Title</td><td class="l">${esc(d.title)}</td></tr>
  <tr><td class="lb">Unit price</td><td class="l">${d.price}</td></tr>
  <tr><td class="lb">Qty</td><td${c('qty')} class="l">${esc(d.qty)}</td></tr>
  <tr><td class="lb">Total</td><td${c('total')} class="l">${d.total}</td></tr>
  <tr><td class="lb">Reason</td><td class="l">${esc(d.why)}</td></tr>
  <tr><td colspan="2" class="l" style="height:90px;vertical-align:top">${esc(d.body)}</td></tr></table>
  <p class="doc-note">In the real service the groupware app writing screen itself is shown, so the format never breaks. The draft date is filled in by the groupware on submit.</p>`;
  if (open) $('#split').classList.add('open');
  $('#docx').addEventListener('click', () => $('#split').classList.remove('open'));
  setTimeout(() => document.querySelectorAll('.form .chg').forEach(x => x.classList.remove('chg')), 1600);
}
function secList() {
  view.innerHTML = `<div class="pad"><div class="crowd">${BOTS.map(b => `<button type="button" data-go="secretary:${b.k}">${ch(b.k, b.news ? 'hop' : '')}<small>${esc(b.name)}</small></button>`).join('')}</div>
  <div class="alist">${BOTS.map(b => `<button type="button" data-go="secretary:${b.k}">${ch(b.k)}<span><b>${esc(b.name)}${b.tag ? `<span class="badge">${b.tag}</span>` : ''}</b><small>${esc(b.last)}</small></span><time>${b.time}</time></button>`).join('')}</div>
  <p class="sub" style="color:var(--m)">Each assistant has its own tasks and alarms. Writes (sending mail, approvals) run only after you press confirm.</p></div>`;
}


const KB = [
  {re:/business trip|hotel|lodging|travel|transport/i, steps:['Searching 1,284 documents I may see', 'Hybrid search (keyword + meaning)', 'Answering from the top 3 passages'], a:'Domestic trip lodging is reimbursed at cost up to KRW 100,000 per night in Seoul and KRW 80,000 elsewhere[1]. Transport is based on KTX standard class, and a private car is KRW 250 per km[2]. Claims must be filed with receipts within 7 days after the trip[1].', cite:['[1] Travel expense rules (sample) · Art. 5 Lodging', '[2] Travel expense rules (sample) · Art. 6 Transport']},
  {re:/leave|vacation|annual|day off/i, steps:['Searching 1,284 documents I may see', 'Hybrid search', 'Writing the answer'], a:'Annual leave can be taken in half days (4 hours) and is requested in the groupware at least 3 days ahead[1]. Unused leave expires at the end of December and is not paid out if the company encouraged its use[2].', cite:['[1] Attendance guideline (sample) · 3. Leave requests', '[2] Work rules (sample) · Art. 28 Leave use promotion']},
  {re:/security|outside|external|send out|usb/i, steps:['Searching 1,284 documents I may see', 'Hybrid search', 'Writing the answer'], a:'To send company material outside, file a release request after your team lead approves[1]. Only registered removable storage such as USB drives may be used[2].', cite:['[1] Information security guideline (sample) · Data release', '[2] Information security guideline (sample) · Storage media']}
];
function search() {
  view.innerHTML = chatUI({
    head: `<div class="chat-head"><span class="sp">${ic('book')}</span>Company knowledge search <span class="sub">· searches only documents I may see</span></div>`,
    suggest: ['What is the hotel limit for a business trip?', 'How do I request annual leave?', 'How do I send files outside the company?'],
    placeholder: 'Ask about company rules or documents'
  });
  const send = async text => {
    const my = token; userMsg(text);
    const id = aiShell(`<span class="sp">${ic('book')}</span>`);
    const hit = KB.find(x => x.re.test(text));
    if (!hit) { await steps(id, ['Searching documents'], my); await stream(id, 'I could not find an answer in the sample documents. When nothing is found it says so instead of making things up. Try a suggested question.', my); return; }
    if (!await steps(id, hit.steps, my)) return;
    if (!await stream(id, hit.a, my)) return;
    extra(id, `<div class="cite">${hit.cite.map(c => `<a role="button" tabindex="0" data-toast="Demo: source preview does not open">${esc(c)}</a>`).join('')}</div>`);
  };
  wireChat(send);
  (async () => { const my = token; const id = aiShell(`<span class="sp">${ic('book')}</span>`); await stream(id, 'I search rules, manuals and resolved help-desk tickets and answer with sources. Documents were read with a VLM, tables and figures included, and split by context.', my); })();
}


const LINES = [['Speaker 1','Account lockouts were the top inquiry this week.'],['Speaker 2','Adding unlock steps to the user guide should reduce them.'],['Speaker 1','Good. Jieun, could you write the text by Friday?'],['Speaker 3','Sure, by Friday. I will do the Thai translation too.'],['Speaker 2','And let us set next month training for the 2nd week of January.']];
function meeting() {
  view.innerHTML = `<div class="pad">
    <div class="rec"><button type="button" class="recb" id="rec" aria-label="Start recording">${ic('mic')}</button><div><b id="rect">Start a sample meeting recording</b><br><small style="color:var(--m)">Skips silence and records per speaker (faster-whisper · diarization)</small></div></div>
    <div class="tr" id="tr"><p style="color:var(--m)">Press the record button to transcribe a sample meeting.</p></div><div id="sum"></div></div>`;
  $('#rec').addEventListener('click', async e => {
    const my = token, b = e.currentTarget; if (b.classList.contains('on')) return;
    b.classList.add('on'); b.innerHTML = ic('stop'); $('#rect').textContent = 'Recording · 00:00';
    const tr = $('#tr'); tr.innerHTML = '';
    for (let i = 0; i < LINES.length; i++) {
      await sleep(900); if (my !== token) return;
      $('#rect').textContent = `Recording · 00:${String((i + 1) * 7).padStart(2, '0')}`;
      tr.insertAdjacentHTML('beforeend', `<p><b>${LINES[i][0]}</b>${esc(LINES[i][1])}</p>`);
    }
    b.classList.remove('on'); b.innerHTML = ic('mic'); $('#rect').textContent = 'Recording done · summarizing';
    await sleep(900); if (my !== token) return;
    $('#rect').textContent = 'Meeting notes ready';
    $('#sum').innerHTML = `<div class="sum"><h5>Summary</h5><ul><li>Top inquiry this week: account lockouts</li><li>Unlock steps will be added to the user guide</li></ul><h5>To-dos</h5><ul><li>Jieun Lee: unlock text + Thai translation (by Friday)</li></ul><h5>Decided dates</h5><ul><li>Next month training: 2nd week of January</li></ul><small style="color:var(--m)">An undecided next agenda is never made up.</small></div>`;
  });
}


function admin(v = 'dash') {
  const f = $('#adminFrame');
  if (f) { f.contentWindow.postMessage({view: v}, '*'); return; }
  view.innerHTML = `<iframe id="adminFrame" class="admin-frame" title="Admin" src="admin.html?bare=1&lang=en&v=${encodeURIComponent(v)}${app.classList.contains('dk') ? '&dark=1' : ''}"></iframe>`;
}


const TR = {
  EN: 'Notice on Year-End System Maintenance\n\nThe groupware will be unavailable from 10 p.m. on Dec 30 to 2 a.m. on Dec 31 for server maintenance. Please save your drafts in advance.\n\n- Information Strategy Team',
  TH: 'ประกาศการบำรุงรักษาระบบช่วงสิ้นปี\n\nระบบกรุ๊ปแวร์จะไม่สามารถใช้งานได้ตั้งแต่ 22:00 น. วันที่ 30 ธ.ค. ถึง 02:00 น. วันที่ 31 ธ.ค. เพื่อบำรุงรักษาเซิร์ฟเวอร์ กรุณาบันทึกร่างเอกสารไว้ล่วงหน้า\n\n- ทีมกลยุทธ์สารสนเทศ'
};
function translate() {
  view.innerHTML = `<div class="pad"><div class="lang"><span style="color:var(--m);font-size:14px">Korean →</span><button type="button" class="on" data-l="EN">English</button><button type="button" data-l="TH">Thai</button><button type="button" class="send" id="go" style="margin-left:auto;width:auto;border-radius:18px;padding:0 16px;height:36px">Translate</button></div>
  <div class="two"><textarea aria-label="Source text" lang="ko">연말 시스템 점검 안내

12월 30일 밤 10시부터 31일 새벽 2시까지 서버 점검으로 그룹웨어를 쓸 수 없습니다. 작성 중인 문서는 미리 저장해 주세요.

- 정보전략팀</textarea><div class="out" id="out" aria-live="polite">The translation appears here.</div></div>
  <div class="fileb"><span class="ext" style="background:#2b579a">DOCX</span>File translation keeps the original layout such as tables, fonts and line breaks and changes only the text (Word · Excel · PPT · PDF)</div></div>`;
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
