/* Resume page: draws one person's resume (from Supabase, or the owner's built-in copy) into index.html. */
(() => {
'use strict';
const {T, ic, esc, fmt, safeUrl} = RS;
const $ = s => document.querySelector(s);
const set = (id, h) => { const e = document.getElementById(id); if (e) e.innerHTML = h; };
const li = a => `<ul>${(a || []).map(x => `<li>${fmt(x)}</li>`).join('')}</ul>`;
const arr = v => Array.isArray(v) ? v : [];
const get = (o, path) => path.split('.').reduce((a, k) => (a == null ? a : a[k]), o);

RS.icons(); RS.fill(); RS.bindTheme();

/* who: /<id>, ?u=<id>, else the owner */
const seg = location.pathname.replace(/^\/+|\/+$/g, '');
const fromPath = seg && !/\.html?$/i.test(seg) && !seg.includes('/') ? decodeURIComponent(seg) : '';
const who = (fromPath || new URLSearchParams(location.search).get('u') || RS.cfg.owner || '').toLowerCase();
const isOwner = who === String(RS.cfg.owner || '').toLowerCase();

let D = {}, P = [], tab = 0;
const PF = window.PF = {full: null, who, isOwner, me: null, editing: false, demo: null, onDraw: null};
const demoOf = d => PF.demo || (d.demo && safeUrl(d.demo.url) ? d.demo : null);

/* "경력 1년 8개월 · 에이테크솔루션 재직 · 단국대학교 경영학" from the career dates */
const ym = t => { const m = String(t || '').match(/(\d{4})\s*[.\-/년]\s*(\d{1,2})/); return m ? +m[1] * 12 + (+m[2] - 1) : null; };
const autoSum = d => {
  const now = new Date(), nowM = now.getFullYear() * 12 + now.getMonth(); const got = new Set(); let cur = '';
  arr(d.career).forEach(c => {
    const parts = String(c.when || '').split(/~|–|—| - /); const a = ym(parts[0]); if (a == null) return;
    const open = parts.length < 2 || /현재|재직|present|now|current/i.test(parts[1]); const b = open ? nowM : ym(parts[1]);
    if (b == null || b < a) return; for (let x = a; x < (open ? b + 1 : b); x++) got.add(x); /* a month shared by two jobs counts once */
    if (open && !cur) cur = c.co || '';
  });
  const months = got.size;
  const out = [];
  if (months) { const y = Math.floor(months / 12), m = months % 12; out.push(RS.EN ? `${y ? `${y} yr${y > 1 ? 's' : ''} ` : ''}${m ? `${m} mo` : ''}`.trim() + ' experience' : `경력 ${y ? y + '년 ' : ''}${m ? m + '개월' : ''}`.trim()); }
  if (cur) out.push(RS.EN ? `Now at ${cur}` : `${cur} 재직`);
  const ed = arr(d.edu).find(r => /학력|education|degree/i.test(r[0] || '')); if (ed && ed[1]) out.push(ed[1]);
  return out.join(' · ');
};

const draw = d => {
  D = d; P = arr(d.projects); const ed = PF.editing;
  document.documentElement.lang = RS.lang;
  document.title = T('title', d.name || who, d.title || d.headline || '');
  /* plain fields */
  document.querySelectorAll('[data-f]').forEach(e => { e.textContent = get(d, e.dataset.f) || ''; });
  document.querySelectorAll('.mk[data-f=mark],.av[data-f=mark]').forEach(e => { e.textContent = d.mark || (d.name || '?').trim().charAt(0); });
  const ph = $('#photo'), pu = safeUrl(d.photo);
  ph.hidden = !pu; if (pu) { ph.src = pu; ph.alt = T('photoAlt', d.name || ''); }
  $('.hero').classList.toggle('nophoto', !pu);

  set('kpis', arr(d.kpis).filter(k => k && (k[0] || k[1])).map(k => `<div><b>${esc(k[0])}</b><span>${esc(k[1])}</span></div>`).join(''));
  $('#kpis').hidden = !arr(d.kpis).length;
  set('chips', arr(d.stack).map(s => `<span>${esc(s)}</span>`).join(''));
  set('principles', arr(d.principles).map((p, i) => `<div class="row"><span class="lab n">${String(i + 1).padStart(2, '0')}</span><span class="tx line"><b>${esc(p[0])}</b><small>${esc(p[1])}</small></span></div>`).join(''));

  /* career */
  const demo = demoOf(d);
  set('timeline', arr(d.career).map((c, n) => {
    const items = arr(c.items), cut = n ? 3 : 4, head = items.slice(0, cut), rest = items.slice(cut);
    const rp = c.rep ? `<span class="rep"><span>${esc(T('rep'))} <b>${esc(c.rep)}</b></span>${c.repDemo && demo ? `<button type="button" class="btn sm pri" data-demo>${esc(T('demo'))}</button>` : ''}${c.repProject != null && c.repProject !== '' && P[c.repProject] ? `<button type="button" class="btn sm" data-p="${+c.repProject}">${esc(T('detail'))}</button>` : ''}</span>` : '';
    return `<div class="row"><span class="lab">${esc(String(c.when || '').replace(' ~ ', ' –\n'))}</span><span class="tx"><b>${esc(c.co)}</b><small>${esc(c.role)}</small>${rp}${li(head)}${rest.length ? `<div class="fold" hidden>${li(rest)}</div><button type="button" class="more" data-fold data-t2="${esc(T('more', rest.length))}">${esc(T('more', rest.length))}</button>` : ''}</span></div>`;
  }).join(''));
  document.querySelectorAll('#timeline .lab').forEach(l => l.style.whiteSpace = innerWidth > 600 ? 'pre-line' : 'normal');
  set('edu', arr(d.edu).map(r => `<div class="row"><span class="lab">${esc(r[0])}</span><span class="tx line"><b>${esc(r[1])}</b><small>${esc(r[2])}</small></span></div>`).join(''));

  /* featured */
  const f = d.featured || {};
  const hasDetail = !!(f.detail && RSForm.sanitize(f.detail));
  $('#featTitle').innerHTML = esc(f.title || '').replace(/\n/g, '<br>');
  const fi = safeUrl((arr(f.images)[0]) || f.img); $('#featShot').hidden = !fi; if (fi) { $('#featImg').src = fi; $('#featImg').alt = f.title || ''; }
  $('#featShot').onclick = e => { e.preventDefault(); if (PF.editing) return; if (demo) openDemo(); else if (hasDetail) openFeat(); };
  set('featActs', (demo ? `<button type="button" class="btn pri" data-demo>${esc(T('tryDemo'))}</button>` : '') + (hasDetail ? `<button type="button" class="btn" data-feat>${esc(T('detailMore'))}</button>` : ''));
  $('#featured .feat').classList.toggle('noimg', !fi);

  /* projects */
  const stCls = s => !s ? '' : (/개발|progress|testing/i.test(s) ? 'wip' : (/^(완료|done|completed)$/i.test(s.trim()) ? '' : 'live'));
  const row = (p, i) => `<button type="button" class="row" data-p="${i}"><span class="tx"><b>${esc(p.name)}</b><small>${esc(p.short)}</small></span>${p.st ? `<span class="state ${stCls(p.st)}">${esc(p.st)}</span>` : (p.when ? `<span class="state">${esc(p.when)}</span>` : '')}${ic('right').replace('class="i"', 'class="i go"')}</button>`;
  ['featured', 'additional', 'semi'].forEach(g => set(g === 'featured' ? 'featuredList' : g, P.map((p, i) => (p.g || 'featured') === g ? row(p, i) : '').join('')));

  set('focusGrid', arr(d.focus).map(x => `<div class="row"><span class="lab">${esc(x[0])}</span><span class="tx">${esc(x[1])}<small>${esc(x[2])}</small></span></div>`).join(''));
  set('decisions', arr(d.decisions).map(x => `<div class="row"><span class="tx"><b>${esc(x[0])}</b><small>${esc(x[1])}</small></span></div>`).join(''));
  tab = 0; drawSkills();
  set('work', arr(d.work).map(w => `<div class="row"><span class="tx">${esc(w)}</span></div>`).join(''));
  set('likes', arr(d.likes).map(l => `<div class="row"><span class="lab">${esc(l[0])}</span><span class="tx">${esc(l[1])}</span></div>`).join(''));

  /* contacts */
  const gh = safeUrl(d.github), ghTx = gh.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
  const go = ic('right').replace('class="i"', 'class="i go"');
  set('quick', (d.phone ? `<button type="button" data-copy="${esc(d.phone)}" data-msg="${esc(T('phoneCopied'))}" aria-label="${esc(T('phoneCopyA'))}" title="${esc(T('phoneCopyA'))}">${ic('phone')}</button>` : '')
    + (d.email ? `<button type="button" data-copy="${esc(d.email)}" data-msg="${esc(T('emailCopied'))}" aria-label="${esc(T('emailCopyA'))}" title="${esc(T('emailCopyA'))}">${ic('mail')}</button>` : '')
    + (gh ? `<a href="${esc(gh)}" target="_blank" rel="noopener" aria-label="GitHub" title="GitHub">${ic('git')}</a>` : ''));
  $('#quick').hidden = !(d.phone || d.email || gh);
  set('contact', (d.phone ? `<button type="button" class="row" id="phoneRow">${ic('phone')}<span class="tx"><b>${esc(T('phone'))}</b><small>${esc(d.phone)}</small></span>${go}</button>` : '')
    + (d.email ? `<a class="row" href="mailto:${esc(d.email)}">${ic('mail')}<span class="tx"><b>${esc(T('email'))}</b><small>${esc(d.email)}</small></span>${go}</a>` : '')
    + (gh ? `<a class="row" href="${esc(gh)}" target="_blank" rel="noopener">${ic('git')}<span class="tx"><b>GitHub</b><small>${esc(ghTx)}</small></span>${go}</a>` : ''));
  if (d.phone) { $('#phoneT').textContent = d.phone; $('#phoneCall').href = 'tel:' + d.phone.replace(/[^0-9+]/g, ''); $('#phoneCopy').onclick = () => { RS.copy(d.phone, T('phoneCopied')); ps.close(); }; }
  $('#foot').innerHTML = `© ${new Date().getFullYear()} ${esc(d.name || '')}${d.footer ? ' · ' + esc(d.footer) : ''}${RS.on ? `<a class="mine" href="/login.html#signup">${esc(T('makeMine'))}</a>` : ''}`;

  /* one-line summary for recruiters: total career, current company, school */
  const sumL = d.summary || autoSum(d); $('#sumLine').textContent = sumL; $('#sumLine').hidden = !sumL;
  const upd = PF.updated ? new Date(PF.updated) : null;
  if (upd && !isNaN(upd)) $('#foot').insertAdjacentHTML('afterbegin', `<span class="upd">${esc(T('updated', `${upd.getFullYear()}.${String(upd.getMonth() + 1).padStart(2, '0')}.${String(upd.getDate()).padStart(2, '0')}`))}</span>`);
  const cb = $('#cbar'); cb.innerHTML = (d.phone ? `<a class="btn" href="tel:${esc(d.phone.replace(/[^0-9+]/g, ''))}">${ic('phone')}<span>${esc(T('call'))}</span></a>` : '') + (d.email ? `<a class="btn pri" href="mailto:${esc(d.email)}">${ic('mail')}<span>${esc(T('mailTo'))}</span></a>` : '');
  cb.hidden = !(d.phone || d.email) || ed; document.body.classList.toggle('has-cbar', !cb.hidden);
  /* side nav extra links */
  document.querySelectorAll('.nav .xl').forEach(e => e.remove());
  const foot = $('.nav-foot'), add = h => foot.insertAdjacentHTML('beforebegin', h);
  if (demo || gh) add(`<p class="grp xl">${esc(T('gLinks'))}</p>`);
  if (demo) add(`<a class="xl" href="${esc(safeUrl(demo.url))}" data-demo>${ic('play')}${esc(demo.title || T('demo'))}</a>`);
  if (gh) add(`<a class="xl" href="${esc(gh)}" target="_blank" rel="noopener">${ic('git')}GitHub</a>`);
  if (demo) { $('#demoTitle').textContent = demo.title || T('demo'); $('#demoSub').textContent = demo.sub || ''; $('#demoNew').href = safeUrl(demo.url); }

  /* hide empty parts */
  const has = {stack: arr(d.stack).length, principles: arr(d.principles).length, edu: arr(d.edu).length, decisions: arr(d.decisions).length, work: arr(d.work).length, likes: arr(d.likes).length,
    contact: d.phone || d.email || gh, 'g:featured': P.some(p => (p.g || 'featured') === 'featured'), 'g:additional': P.some(p => p.g === 'additional'), 'g:semi': P.some(p => p.g === 'semi')};
  document.querySelectorAll('[data-need]').forEach(e => { e.hidden = !has[e.dataset.need]; });
  if (ed) Object.keys(has).forEach(k => { has[k] = true; });
  const secOn = ed ? {home: true, career: true, featured: true, projects: true, focus: true, skills: true, me: true} : {home: true, career: arr(d.career).length || has.edu, featured: !!f.title, projects: has['g:featured'] || has['g:additional'],
    focus: d.focusIntro || arr(d.focus).length || has.decisions, skills: arr(d.skills).length, me: has.work || has.likes || has['g:semi'] || has.contact};
  $('#featured .feat').hidden = !f.title;
  Object.entries(secOn).forEach(([id, on]) => { $('#' + id).hidden = !on; const a = document.querySelector(`.nav a[data-sec="${id}"]`); if (a) a.hidden = !on; });
  secs = [...document.querySelectorAll('.page section')].filter(s => !s.hidden);
  if (!d.name) document.querySelectorAll('.ttl').forEach(e => { if (ed) e.textContent = ''; });
  if (PF.onDraw) PF.onDraw(d);
  onScroll();
};
PF.redraw = () => { box.hidden = true; docEl.hidden = false; draw(RS.pick(PF.full || {}, RS.lang)); };

const drawSkills = () => {
  const sk = arr(D.skills); if (!sk.length) { set('skillTabs', ''); set('skillGrid', ''); return; }
  if (tab >= sk.length) tab = 0;
  set('skillTabs', sk.map((s, i) => `<button type="button" role="tab" class="${i === tab ? 'on' : ''}" data-tab="${i}">${esc(s[0])}</button>`).join(''));
  $('#skillTabs').hidden = sk.length < 2;
  set('skillGrid', arr(sk[tab][1]).map(x => `<div class="row"><span class="tx"><b>${esc(x[0])}</b><small>${esc(x[1])}</small></span></div>`).join(''));
};

/* project sheet */
const dlg = $('#pd');
const open = i => {
  const p = P[i]; if (!p) return;
  const meta = [p.kind, p.when, p.st].filter(Boolean).join(' · ');
  const demo = demoOf(D);
  $('#pdBody').innerHTML = `${meta ? `<p class="kicker">${esc(meta)}</p>` : ''}<h3>${esc(p.name)}</h3>
   ${p.call || p.short ? `<p class="lead">${fmt(p.call || p.short)}</p>` : ''}
   ${arr(p.kpi).length ? `<div class="kv">${p.kpi.map(k => `<div><b>${esc(k[0])}</b><span>${esc(k[1])}</span></div>`).join('')}</div>` : ''}
   ${arr(p.sec).map(s => `<h4>${esc(s[0])}</h4>${li(s[1])}`).join('')}
   ${arr(p.tech).length ? `<h4>${esc(T('tech'))}</h4><p class="techs">${p.tech.map(esc).join(' · ')}</p>` : ''}
   ${p.note ? `<div class="note">${fmt(p.note)}</div>` : ''}
   ${p.demo && demo ? `<div class="acts"><button type="button" class="btn pri" data-demo>${esc(T('tryDemo'))}</button></div>` : ''}`;
  dlg.showModal(); dlg.querySelector('.sheet-scroll').scrollTop = 0;
};
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
const openFeat = () => {
  const f = D.featured || {}; const imgs = arr(f.images).map(safeUrl).filter(Boolean);
  $('#pdBody').innerHTML = `${f.kicker ? `<p class="kicker">${esc(f.kicker)}</p>` : ''}<h3>${esc(f.title || '').replace(/\n/g, '<br>')}</h3>
   ${f.body ? `<p class="lead">${esc(f.body)}</p>` : ''}
   ${imgs.length ? `<div class="gal">${imgs.map(u => `<img src="${esc(u)}" alt="" loading="lazy">`).join('')}</div>` : ''}
   <div class="board">${RSForm.sanitize(f.detail || '')}</div>
   ${demoOf(D) ? `<div class="acts"><button type="button" class="btn pri" data-demo>${esc(T('tryDemo'))}</button></div>` : ''}`;
  dlg.showModal(); dlg.querySelector('.sheet-scroll').scrollTop = 0;
};

/* drag the grab bar down to close a sheet (phones) */
document.querySelectorAll('.sheet .grab').forEach(g => {
  let y0 = null; const d = g.closest('dialog');
  g.addEventListener('touchstart', e => { y0 = e.touches[0].clientY; }, {passive: true});
  g.addEventListener('touchmove', e => { if (y0 != null) { const dy = Math.max(0, e.touches[0].clientY - y0); d.style.transform = `translateY(${dy}px)`; } }, {passive: true});
  g.addEventListener('touchend', e => { const dy = e.changedTouches[0].clientY - y0; d.style.transform = ''; y0 = null; if (dy > 90) d.close(); });
});

/* demo: same-site pages open in the big sheet, other sites in a new tab */
const ds = $('#demoSheet'), df = $('#demoFrame');
const openDemo = () => {
  const dm = demoOf(D); const u = dm && safeUrl(dm.url); if (!u) return;
  if (/^https?:/i.test(u) && new URL(u).origin !== location.origin) { window.open(u, '_blank', 'noopener'); return; }
  if (dlg.open) dlg.close();
  const src = u + (u.includes('?') ? '&' : '?') + 'embed=1';
  if (df.getAttribute('src') !== src) df.src = src;
  ds.showModal(); $('#shell').classList.remove('open');
};
ds.addEventListener('click', e => { if (e.target === ds) ds.close(); });
const ps = $('#phoneSheet');
ps.addEventListener('click', e => { if (e.target === ps) ps.close(); });
document.addEventListener('click', e => {
  if (e.target.closest('#phoneRow')) { ps.showModal(); return; }
  const cp = e.target.closest('[data-copy]'); if (cp) { RS.copy(cp.dataset.copy, cp.dataset.msg); return; }
  if (e.target.closest('[data-close-act]')) { setTimeout(() => ps.close(), 50); }
  if (PF.editing && e.target.closest('#doc [data-p], #doc [data-demo], #doc [data-feat]') && !e.target.closest('.edtools')) { e.preventDefault(); return; }
  const dm = e.target.closest('[data-demo]'); if (dm) { e.preventDefault(); openDemo(); return; }
  if (e.target.closest('[data-feat]')) { openFeat(); return; }
  const p = e.target.closest('[data-p]'); if (p) { open(+p.dataset.p); return; }
  const f = e.target.closest('[data-fold]'); if (f) { const box = f.previousElementSibling; box.hidden = !box.hidden; f.textContent = box.hidden ? f.dataset.t2 : T('fold'); return; }
  const tb = e.target.closest('[data-tab]'); if (tb) { tab = +tb.dataset.tab; drawSkills(); return; }
  if (e.target.closest('[data-close]')) $('#shell').classList.remove('open');
  if (e.target.closest('.nav a[href^="#"]')) $('#shell').classList.remove('open');
});
$('#ham').addEventListener('click', () => $('#shell').classList.add('open'));

/* active section */
let secs = [...document.querySelectorAll('.page section')];
const bar = $('.bar');
function onScroll() {
  bar.classList.toggle('sh', scrollY > 8);
  let cur = secs[0]; if (!cur) return;
  for (const s of secs) if (s.getBoundingClientRect().top < 120) cur = s;
  const tt = cur.dataset.tt; $('#barTitle').textContent = /\s/.test(tt) ? tt : T(tt);
  document.querySelectorAll('.nav a[data-sec]').forEach(a => a.classList.toggle('on', a.dataset.sec === cur.id));
}
addEventListener('scroll', onScroll, {passive: true});

/* states */
const docEl = $('#doc'), box = $('#stateBox');
const state = (title, sub, link) => {
  docEl.hidden = true; box.hidden = false;
  box.innerHTML = `<b>${esc(title)}</b>${sub ? `<p>${esc(sub)}</p>` : ''}${link ? `<a class="btn" href="/">${esc(T('toHome'))}</a>` : ''}`;
  document.title = title;
};
const show = doc => { PF.full = doc; PF.redraw(); };

let me = null;
const editBtn = () => {
  if (!me || me.status !== 'approved' || me.username !== who || document.getElementById('editBtn') || !PF.full) return;
  PF.me = me;
  $('.bar-r').insertAdjacentHTML('afterbegin', `<button type="button" class="btn sm" id="editBtn">${ic('pen')}<span>${esc(T('editShort'))}</span></button>`);
  $('#editBtn').addEventListener('click', () => PF.toggleEdit && PF.toggleEdit());
  if (new URLSearchParams(location.search).get('edit') === '1' && PF.toggleEdit) PF.toggleEdit(true);
};
RS.bindLang();
$('#pdfBtn').addEventListener('click', () => { if (PF.editing && PF.toggleEdit) PF.toggleEdit(false); setTimeout(() => window.print(), 60); });
addEventListener('beforeprint', () => { document.querySelectorAll('#timeline .fold').forEach(f => { f.dataset.wasHidden = f.hidden ? '1' : ''; f.hidden = false; }); });
addEventListener('afterprint', () => { document.querySelectorAll('#timeline .fold').forEach(f => { if (f.dataset.wasHidden) f.hidden = true; }); });
let meP;
const bindMe = () => RS.bindAccount({onMe: m => { me = m; editBtn(); }});

const start = async () => {
  meP = bindMe();
  const fallback = isOwner && window.PF_DEFAULT ? window.PF_DEFAULT : null;
  if (!RS.on) { if (fallback) show(fallback); else state(T('notFound'), T('notFoundSub'), true); return; }
  docEl.hidden = true; box.hidden = false; box.innerHTML = `<p class="muted">${esc(T('loading'))}</p>`;
  let row = null, failed = false;
  try { row = await Promise.race([RS.loadResume(who), new Promise((_, r) => setTimeout(() => r(new Error('timeout')), 6000))]); }
  catch (e) { failed = true; console.warn(e); }
  try { const {data} = await RS.sb.rpc('public_demo', {u: who}); if (data && data[0] && data[0].url) PF.demo = data[0]; } catch {}
  if (row && row.doc && (row.doc.ko || row.doc.en)) { PF.updated = row.updated_at; show(row.doc); }
  else if (fallback) { PF.updated = window.PF_DEFAULT_UPDATED || null; show(JSON.parse(JSON.stringify(fallback))); }
  else {
    await meP.catch(() => {});
    if (!failed && me && me.username === who && me.status === 'approved') { show({ko: {}, en: {}}); editBtn(); if (PF.toggleEdit) PF.toggleEdit(true); }
    else state(T('notFound'), failed ? RS.errMsg(new Error('Failed to fetch')) : T('notFoundSub'), true);
  }
  editBtn();
  const y = location.hash && document.getElementById(location.hash.slice(1)); if (y) y.scrollIntoView();
};
/* wait for every script (inline.js adds editing) before the first draw */
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
