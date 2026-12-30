/* Resume page: draws one person's pages (from Supabase, or the owner's built-in copy). Every page is a stack of blocks (blocks.js). */
(() => {
'use strict';
const {T, ic, esc, safeUrl} = RS;
const $ = s => document.querySelector(s);
const arr = v => Array.isArray(v) ? v : [];

RS.icons(); RS.fill(); RS.bindTheme();

/* who: /<id>, ?u=<id>, else the owner */
const seg = location.pathname.replace(/^\/+|\/+$/g, '');
const fromPath = seg && !/\.html?$/i.test(seg) && !seg.includes('/') ? decodeURIComponent(seg) : '';
const who = (fromPath || new URLSearchParams(location.search).get('u') || RS.cfg.owner || '').toLowerCase();
const isOwner = who === String(RS.cfg.owner || '').toLowerCase();

const PF = window.PF = {full: null, who, isOwner, me: null, editing: false, demo: null, onDraw: null, view: 'home', tab: {}};
/* the document in the language on screen; English falls back to Korean until it has its own */
PF.doc = () => { const f = PF.full || {}; return (RS.EN && f.en && RB.isV2(f.en)) ? f.en : (f.ko || RB.emptyDoc()); };
const demoOf = d => PF.demo || (d && d.demo && safeUrl(d.demo.url) ? d.demo : null);
const ctx = (ed = false) => ({ed, en: RS.EN, demo: demoOf(PF.doc()), T, tab: PF.tab});

const docEl = $('#doc'), box = $('#stateBox');
const draw = () => {
  const d = PF.doc(); const ed = PF.editing;
  const page = ed ? (RB.pageById(d, PF.view) || d.pages[0]) : d.pages[0];
  if (!ed) PF.view = 'home';
  const pr = RB.profileOf(d), cv = RB.coverOf(d), con = RB.contactOf(d);
  const name = pr.name || cv.title || '';
  document.documentElement.lang = RS.lang;
  document.title = name ? T('title', name, pr.kicker || pr.title || '') : T('resume');
  document.querySelectorAll('[data-f=name]').forEach(e => { e.textContent = name; });
  document.querySelectorAll('[data-f=title]').forEach(e => { e.textContent = pr.title || pr.kicker || ''; });
  document.querySelectorAll('[data-f=location]').forEach(e => { e.textContent = pr.location || ''; });
  document.querySelectorAll('.mk[data-f=mark],.av[data-f=mark]').forEach(e => { e.textContent = pr.mark || (name || '?').trim().charAt(0); });

  /* the page itself */
  const c = ctx(ed);
  docEl.innerHTML = (ed && page.id !== 'home' ? `<div class="pg-head" data-page="${esc(page.id)}"><button type="button" class="more back" data-view="home">${ic('left')}홈으로</button>${RB.head(page, c)}<div class="pg-meta"><button type="button" class="ed-add" data-pageset>${ic('gear')}<span>목록 정보 · 대표 이미지</span></button><span class="ed-hint">목록에는 "${esc(page.short || '한 줄 소개')}"로 보여요</span></div></div>` : '')
    + RB.draw(d, page, c);
  document.querySelectorAll('#doc .tl .lab').forEach(l => { l.style.whiteSpace = innerWidth > 600 ? 'pre-line' : 'normal'; });

  /* side menu: 홈 + every big heading */
  const heads = arr(d.pages[0].blocks).filter(b => b.t === 'heading' && (b.size || 'big') === 'big' && b.text);
  $('#navSecs').innerHTML = `<a href="#home" data-sec="home">${ic('home')}<span>${esc(T('home'))}</span></a>` + heads.map(b => `<a href="#s-${esc(b.id)}" data-sec="s-${esc(b.id)}">${ic(b.icon || 'right')}<span>${esc(b.text)}</span></a>`).join('');
  $('#navSecs').hidden = ed;

  /* quick buttons, extra links */
  const gh = safeUrl(con.github);
  $('#quick').innerHTML = (con.phone ? `<button type="button" data-copy="${esc(con.phone)}" data-msg="${esc(T('phoneCopied'))}" aria-label="${esc(T('phoneCopyA'))}" title="${esc(T('phoneCopyA'))}">${ic('phone')}</button>` : '')
    + (con.email ? `<button type="button" data-copy="${esc(con.email)}" data-msg="${esc(T('emailCopied'))}" aria-label="${esc(T('emailCopyA'))}" title="${esc(T('emailCopyA'))}">${ic('mail')}</button>` : '')
    + (gh ? `<a href="${esc(gh)}" target="_blank" rel="noopener" aria-label="GitHub" title="GitHub">${ic('git')}</a>` : '');
  $('#quick').hidden = ed || !(con.phone || con.email || gh);
  document.querySelectorAll('.nav .xl').forEach(e => e.remove());
  const demo = demoOf(d); const foot = $('.nav-foot'), add = h => foot.insertAdjacentHTML('beforebegin', h);
  if (!ed && (demo || gh)) add(`<p class="grp xl">${esc(T('gLinks'))}</p>`);
  if (!ed && demo) add(`<a class="xl" href="${esc(safeUrl(demo.url))}" data-demo>${ic('play')}${esc(demo.title || T('demo'))}</a>`);
  if (!ed && gh) add(`<a class="xl" href="${esc(gh)}" target="_blank" rel="noopener">${ic('git')}GitHub</a>`);
  if (demo) { $('#demoTitle').textContent = demo.title || T('demo'); $('#demoSub').textContent = demo.sub || ''; $('#demoNew').href = safeUrl(demo.url); }

  /* footer, last updated, phone contact bar */
  const upd = PF.updated ? new Date(PF.updated) : null;
  $('#foot').innerHTML = (upd && !isNaN(upd) ? `<span class="upd">${esc(T('updated', `${upd.getFullYear()}.${String(upd.getMonth() + 1).padStart(2, '0')}.${String(upd.getDate()).padStart(2, '0')}`))}</span>` : '')
    + `© ${new Date().getFullYear()} ${esc(name)}${d.footer ? ' · ' + esc(d.footer) : ''}${RS.on && !ed ? `<a class="mine" href="/login.html#signup">${esc(T('makeMine'))}</a>` : ''}`;
  $('#foot').hidden = ed;
  const cb = $('#cbar'); cb.innerHTML = (con.phone ? `<a class="btn" href="tel:${esc(con.phone.replace(/[^0-9+]/g, ''))}">${ic('phone')}<span>${esc(T('call'))}</span></a>` : '') + (con.email ? `<a class="btn pri" href="mailto:${esc(con.email)}">${ic('mail')}<span>${esc(T('mailTo'))}</span></a>` : '');
  cb.hidden = !(con.phone || con.email) || ed; document.body.classList.toggle('has-cbar', !cb.hidden);
  if (con.phone) { $('#phoneT').textContent = con.phone; $('#phoneCall').href = 'tel:' + con.phone.replace(/[^0-9+]/g, ''); $('#phoneCopy').onclick = () => { RS.copy(con.phone, T('phoneCopied')); ps.close(); }; }

  if (PF.onDraw) PF.onDraw(d, page);
  onScroll();
};
PF.redraw = () => { box.hidden = true; docEl.hidden = false; draw(); };

/* project page in a sheet */
const dlg = $('#pd');
const openPage = id => {
  const d = PF.doc(); const p = RB.pageById(d, id); if (!p) return;
  dlg.dataset.pg = id;
  $('#pdBody').innerHTML = RB.head(p, ctx(false)) + `<div class="pg-blocks">${RB.draw(d, p, ctx(false))}</div>`;
  if (!dlg.open) { dlg.showModal(); dlg.querySelector('.sheet-scroll').scrollTop = 0; }
};
PF.openPage = openPage;
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });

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
  const dm = demoOf(PF.doc()); const u = dm && safeUrl(dm.url); if (!u) return;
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
  const tb = e.target.closest('[data-tab]');
  if (tb && !PF.editing) { const [bid, i] = tb.dataset.tab.split(':'); if (PF.tab[bid] !== +i) { PF.tab[bid] = +i; if (dlg.open) openPage(dlg.dataset.pg); else PF.redraw(); } return; }
  if (PF.editing && (e.target.closest('#doc') || !document.contains(e.target))) return; /* the editor handles clicks on the page */
  if (e.target.closest('[data-phone]')) { ps.showModal(); return; }
  const cp = e.target.closest('[data-copy]'); if (cp) { RS.copy(cp.dataset.copy, cp.dataset.msg); return; }
  if (e.target.closest('[data-close-act]')) { setTimeout(() => ps.close(), 50); }
  const dm = e.target.closest('[data-demo]'); if (dm) { e.preventDefault(); openDemo(); return; }
  const p = e.target.closest('[data-pg]'); if (p) { openPage(p.dataset.pg); return; }
  const f = e.target.closest('[data-fold]'); if (f) { const b = f.previousElementSibling; b.hidden = !b.hidden; f.textContent = b.hidden ? f.dataset.t2 : T('fold'); return; }
  if (e.target.closest('[data-close]')) $('#shell').classList.remove('open');
  if (e.target.closest('.nav a[href^="#"]')) $('#shell').classList.remove('open');
});
$('#ham').addEventListener('click', () => $('#shell').classList.add('open'));

/* active section from the big headings */
const bar = $('.bar');
function onScroll() {
  bar.classList.toggle('sh', scrollY > 8);
  if (PF.editing) return;
  const hs = [...document.querySelectorAll('#doc h2.h.big[id]')];
  let cur = null; for (const s of hs) if (s.getBoundingClientRect().top < 120) cur = s;
  $('#barTitle').textContent = cur ? cur.textContent : T('home');
  document.querySelectorAll('.nav a[data-sec]').forEach(a => a.classList.toggle('on', a.dataset.sec === (cur ? cur.id : 'home')));
}
addEventListener('scroll', onScroll, {passive: true});

const state = (title, sub, link) => {
  docEl.hidden = true; box.hidden = false;
  box.innerHTML = `<b>${esc(title)}</b>${sub ? `<p>${esc(sub)}</p>` : ''}${link ? `<a class="btn" href="/">${esc(T('toHome'))}</a>` : ''}`;
  document.title = title;
};
const show = doc => { PF.full = RB.normalize(doc); PF.redraw(); };

let me = null;
const editBtn = () => {
  if (!me || me.status !== 'approved' || me.username !== who || document.getElementById('editBtn') || !PF.full) return;
  PF.me = me;
  $('.bar-r').insertAdjacentHTML('afterbegin', `<button type="button" class="btn sm" id="editBtn">${ic('pen')}<span>${esc(T('editShort'))}</span></button>`);
  $('#editBtn').addEventListener('click', () => PF.toggleEdit && PF.toggleEdit());
  if (new URLSearchParams(location.search).get('edit') === '1' && PF.toggleEdit && !PF.editing) PF.toggleEdit(true);
};
RS.bindLang();
$('#pdfBtn').addEventListener('click', () => { if (PF.editing && PF.toggleEdit) PF.toggleEdit(false); setTimeout(() => window.print(), 60); });
addEventListener('beforeprint', () => { document.querySelectorAll('#doc .fold').forEach(f => { f.dataset.wasHidden = f.hidden ? '1' : ''; f.hidden = false; }); });
addEventListener('afterprint', () => { document.querySelectorAll('#doc .fold').forEach(f => { if (f.dataset.wasHidden) f.hidden = true; }); });
let meP;

const start = async () => {
  meP = RS.bindAccount({onMe: m => { me = m; editBtn(); }}) || Promise.resolve(null);
  const fallback = isOwner && window.PF_DEFAULT ? window.PF_DEFAULT : null;
  if (!RS.on) { if (fallback) show(JSON.parse(JSON.stringify(fallback))); else state(T('notFound'), T('notFoundSub'), true); return; }
  docEl.hidden = true; box.hidden = false; box.innerHTML = `<p class="muted">${esc(T('loading'))}</p>`;
  let row = null, failed = false;
  try { row = await Promise.race([RS.loadResume(who), new Promise((_, r) => setTimeout(() => r(new Error('timeout')), 6000))]); }
  catch (e) { failed = true; console.warn(e); }
  try { const {data} = await RS.sb.rpc('public_demo', {u: who}); if (data && data[0] && data[0].url) PF.demo = data[0]; } catch {}
  const hasDoc = row && row.doc && ((row.doc.ko && Object.keys(row.doc.ko).length) || (row.doc.en && Object.keys(row.doc.en).length));
  if (hasDoc) { PF.updated = row.updated_at; show(row.doc); }
  else if (fallback) { PF.updated = window.PF_DEFAULT_UPDATED || null; show(JSON.parse(JSON.stringify(fallback))); }
  else {
    await Promise.resolve(meP).catch(() => {});
    if (!failed && me && me.username === who && me.status === 'approved') { show({ko: {}, en: {}}); editBtn(); if (PF.toggleEdit && !PF.editing) PF.toggleEdit(true); }
    else state(T('notFound'), failed ? RS.errMsg(new Error('Failed to fetch')) : T('notFoundSub'), true);
  }
  editBtn();
  const y = location.hash && document.getElementById(location.hash.slice(1)); if (y) y.scrollIntoView();
};
/* wait for every script (editor.js adds editing) before the first draw */
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
