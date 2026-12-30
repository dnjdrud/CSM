/* Shared helpers: Supabase client, account, language, icons, theme, toasts. Used by every page. */
(() => {
'use strict';
const C = window.RS_CONFIG || {};
const RS = window.RS = {cfg: C};
RS.on = !!(C.url && C.anon && window.supabase);
RS.sb = RS.on ? window.supabase.createClient(C.url, C.anon, {auth: {persistSession: true, autoRefreshToken: true, detectSessionInUrl: false}}) : null;
RS.USER_RE = /^[a-z0-9_]{3,20}$/;
RS.RESERVED = ['admin','api','app','assets','demo','edit','login','logout','manage','signup','supabase','index','about','help','settings','account','static','www','root','null','undefined'];
RS.email = u => `${String(u).trim().toLowerCase()}@${C.emailDomain || 'users.myresume.app'}`;
RS.pageUrl = u => `/${u}`;

/* language */
const q = new URLSearchParams(location.search).get('lang');
if (q === 'en' || q === 'ko') localStorage.setItem('pf-lang', q);
RS.lang = localStorage.getItem('pf-lang') === 'en' ? 'en' : 'ko';
RS.EN = RS.lang === 'en';
const TK = {
  home:'홈', career:'경력', featured:'대표 프로젝트', projects:'프로젝트', gPortfolio:'이력서', gSkills:'역량', skills:'기술', gLinks:'바로가기',
  stack:'기술 스택', principles:'일하는 원칙', edu:'학력 · 수상 · 교육', decisions:'기술적 의사결정과 문제 해결', work:'이렇게 일해요', likes:'좋아하는 것', semiSub:'교육 · 팀 · 사이드', contact:'연락',
  closeMenu:'메뉴 닫기', openMenu:'메뉴 열기', lang:'언어', dark:'다크 모드', account:'계정', newWin:'새 창으로 열기', close:'닫기', copyNum:'번호 복사', call:'전화 걸기', cancel:'취소',
  rep:'대표 프로젝트:', demo:'데모 보기', detail:'자세히', detailMore:'자세히 보기', more: n => `${n}개 더 보기`, fold:'접기', tech:'기술 · 역할', tryDemo:'데모 써보기', pdf:'PDF로 저장', updated: d => `마지막 수정 ${d}`, call:'전화하기', mailTo:'메일 보내기',
  copied:'복사했어요', darkOn:'다크 모드로 바꿨어요', lightOn:'라이트 모드로 바꿨어요', langOn:'한국어로 바꿨어요',
  phone:'전화', email:'이메일', phoneCopied:'전화번호를 복사했어요', emailCopied:'이메일 주소를 복사했어요', phoneCopyA:'전화번호 복사', emailCopyA:'이메일 복사', photoAlt: n => `${n} 프로필 사진`,
  login:'로그인', signup:'회원가입', myPage:'내 이력서 보기', edit:'이력서 편집', editShort:'편집', manage:'관리 (승인 · 데모)', logout:'로그아웃', loggedOut:'로그아웃했어요',
  pendingMe:'가입 승인 대기 중', rejectedMe:'가입이 승인되지 않았어요',
  loading:'불러오는 중…', notFound:'이 주소의 이력서를 찾을 수 없어요', notFoundSub:'아이디가 맞는지 확인해 주세요. 가입 승인 전이거나 아직 저장하지 않은 이력서는 보이지 않아요.', toHome:'첫 화면으로',
  makeMine:'나도 이력서 페이지 만들기', emptyMine:'아직 이력서를 저장하지 않았어요', emptyMineSub:'편집 화면에서 내용을 채우고 저장하면 이 주소에 바로 보여요.', title: (n, t) => `${n} 이력서${t ? ' · ' + t : ''}`, resume:'이력서'
};
const TE = {
  home:'Home', career:'Experience', featured:'Featured project', projects:'Projects', gPortfolio:'Resume', gSkills:'Skills', skills:'Skills', gLinks:'Links',
  stack:'Tech stack', principles:'How I work', edu:'Education · Awards · Training', decisions:'Technical decisions and problem solving', work:'How I work', likes:'What I enjoy', semiSub:'Training · Team · Side', contact:'Contact',
  closeMenu:'Close menu', openMenu:'Open menu', lang:'Language', dark:'Dark mode', account:'Account', newWin:'Open in a new window', close:'Close', copyNum:'Copy number', call:'Call', cancel:'Cancel',
  rep:'Featured project:', demo:'View demo', detail:'Details', detailMore:'View details', more: n => `Show ${n} more`, fold:'Show less', tech:'Tech · Role', tryDemo:'Try the demo', pdf:'Save as PDF', updated: d => `Last updated ${d}`, call:'Call', mailTo:'Email',
  copied:'Copied', darkOn:'Switched to dark mode', lightOn:'Switched to light mode', langOn:'Switched to English',
  phone:'Phone', email:'Email', phoneCopied:'Phone number copied', emailCopied:'Email address copied', phoneCopyA:'Copy phone number', emailCopyA:'Copy email', photoAlt: n => `${n} profile photo`,
  login:'Log in', signup:'Sign up', myPage:'My resume', edit:'Edit resume', editShort:'Edit', manage:'Admin (approvals · demos)', logout:'Log out', loggedOut:'Logged out',
  pendingMe:'Waiting for approval', rejectedMe:'Sign-up not approved',
  loading:'Loading…', notFound:'No resume at this address', notFoundSub:'Check the ID. Resumes that are not approved or not saved yet are not shown.', toHome:'Go to the first page',
  makeMine:'Make your own resume page', emptyMine:'You have not saved a resume yet', emptyMineSub:'Fill it in on the edit page and save. It shows here right away.', title: (n, t) => `${n} · Resume${t ? ' · ' + t : ''}`, resume:'Resume'
};
RS.T = (k, ...a) => { const v = (RS.EN ? TE : TK)[k] ?? TK[k] ?? k; return typeof v === 'function' ? v(...a) : v; };
RS.fill = (root = document) => {
  root.querySelectorAll('[data-t]').forEach(e => { e.textContent = RS.T(e.dataset.t); });
  root.querySelectorAll('[data-ta]').forEach(e => { const v = RS.T(e.dataset.ta); e.setAttribute('aria-label', v); e.setAttribute('title', v); });
};

/* icons */
const S = {
 grip:'<circle cx="9" cy="6" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="18" r="1"/>',
 undo:'<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>',
 redo:'<path d="m15 14 5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13"/>',
 gear:'<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
 dup:'<rect width="13" height="13" x="9" y="9" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
 side:'<rect width="7" height="16" x="3" y="4" rx="1.5"/><rect width="7" height="16" x="14" y="4" rx="1.5"/>',
 shape:'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="18" height="7" x="3" y="14" rx="1"/>',
 file:'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
 menu:'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
 x:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
 moon:'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
 home:'<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
 brief:'<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
 star:'<path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>',
 folder:'<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
 target:'<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
 code:'<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>',
 user:'<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
 users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
 play:'<rect width="18" height="18" x="3" y="3" rx="2"/><path d="m10 8 6 4-6 4Z"/>',
 git:'<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
 mail:'<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
 right:'<path d="m9 18 6-6-6-6"/>',
 left:'<path d="m15 18-6-6 6-6"/>',
 phone:'<path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"/>',
 copy:'<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
 globe:'<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
 check:'<path d="M20 6 9 17l-5-5"/>',
 ext:'<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
 pen:'<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>',
 plus:'<path d="M5 12h14"/><path d="M12 5v14"/>',
 trash:'<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
 up:'<path d="m18 15-6-6-6 6"/>',
 down:'<path d="m6 9 6 6 6-6"/>',
 print:'<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
 out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
 img:'<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>'
};
RS.ic = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${S[k] || ''}</svg>`;
RS.icons = (root = document) => root.querySelectorAll('i[data-ic]').forEach(e => { const c = e.className; e.outerHTML = RS.ic(e.dataset.ic).replace('class="i"', `class="i ${c}"`); });
RS.esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
RS.fmt = s => RS.esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
RS.safeUrl = u => { u = String(u || '').trim(); if (!u) return ''; if (/^(https?:)?\/\//i.test(u) || /^mailto:|^tel:/i.test(u)) return /^\/\//.test(u) ? 'https:' + u : u; if (/^[a-z][a-z0-9+.-]*:/i.test(u)) return ''; return u; };

/* toasts / theme / copy */
RS.toast = msg => {
  let box = document.getElementById('toasts');
  if (!box) { box = document.createElement('div'); box.id = 'toasts'; box.className = 'toasts'; box.setAttribute('aria-live', 'polite'); document.body.appendChild(box); }
  const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; box.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; setTimeout(() => t.remove(), 400); }, 2800);
};
RS.copy = async (t, msg) => {
  try { await navigator.clipboard.writeText(t); }
  catch { const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); }
  RS.toast(msg || RS.T('copied'));
};
RS.dark = localStorage.getItem('pf-dark') === '1';
RS.applyTheme = () => {
  document.documentElement.classList.toggle('dk', RS.dark);
  const b = document.getElementById('theme'); if (b) b.innerHTML = RS.ic(RS.dark ? 'sun' : 'moon');
  const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = RS.dark ? '#000000' : '#f5f5f7';
};
RS.bindTheme = () => {
  RS.applyTheme();
  const b = document.getElementById('theme');
  if (b) b.addEventListener('click', () => { RS.dark = !RS.dark; localStorage.setItem('pf-dark', RS.dark ? '1' : '0'); RS.applyTheme(); RS.toast(RS.T(RS.dark ? 'darkOn' : 'lightOn')); });
};
RS.menu = (btn, menu) => {
  btn.addEventListener('click', e => { e.stopPropagation(); document.querySelectorAll('.lang-menu').forEach(m => { if (m !== menu) m.hidden = true; }); menu.hidden = !menu.hidden; btn.setAttribute('aria-expanded', !menu.hidden); });
  document.addEventListener('click', e => { if (!menu.hidden && !e.target.closest('.lang-menu')) { menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); } });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') menu.hidden = true; });
};
RS.bindLang = (onAfter) => {
  const lm = document.getElementById('langMenu'), lb = document.getElementById('langBtn'); if (!lm || !lb) return;
  lm.querySelectorAll('[data-lang]').forEach(b => { const on = (b.dataset.lang === 'en') === RS.EN; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); });
  RS.menu(lb, lm);
  lm.addEventListener('click', e => {
    const b = e.target.closest('[data-lang]'); if (!b) return;
    lm.hidden = true; if ((b.dataset.lang === 'en') === RS.EN) return;
    localStorage.setItem('pf-lang', b.dataset.lang); sessionStorage.setItem('pf-y', scrollY);
    const u = new URL(location.href); if (u.searchParams.has('lang')) { u.searchParams.delete('lang'); u.hash = ''; location.replace(u.href); } else location.reload();
  });
  const y0 = sessionStorage.getItem('pf-y');
  if (y0 != null) { sessionStorage.removeItem('pf-y'); setTimeout(() => { scrollTo(0, +y0); RS.toast(RS.T('langOn')); if (onAfter) onAfter(); }, 60); }
};

/* account */
RS.session = async () => { if (!RS.on) return null; const {data} = await RS.sb.auth.getSession(); return data.session; };
RS.me = async () => {
  const s = await RS.session(); if (!s) return null;
  const {data} = await RS.sb.from('profiles').select('id,username,display_name,status,is_admin').eq('id', s.user.id).maybeSingle();
  return data || {id: s.user.id, username: (s.user.user_metadata || {}).username, status: 'pending', missing: true};
};
const errMsg = e => {
  const m = (e && (e.message || e.error_description || e.msg)) || String(e);
  if (/Invalid login credentials/i.test(m)) return RS.EN ? 'Wrong ID or password.' : '아이디 또는 비밀번호가 맞지 않아요.';
  if (/already registered|already exists|duplicate|Database error saving new user/i.test(m)) return RS.EN ? 'This ID is already taken.' : '이미 쓰고 있는 아이디예요.';
  if (/Password should be|weak/i.test(m)) return RS.EN ? 'Use a longer password (at least 8 characters).' : '비밀번호를 더 길게 정해 주세요 (8자 이상).';
  if (/Email not confirmed/i.test(m)) return RS.EN ? 'Email confirmation is on in Supabase. Turn off "Confirm email".' : 'Supabase에서 이메일 인증이 켜져 있어요. "Confirm email"을 꺼 주세요.';
  if (/rate limit|too many/i.test(m)) return RS.EN ? 'Too many tries. Please wait a moment.' : '시도가 너무 많아요. 잠시 후 다시 해 주세요.';
  if (/Failed to fetch|NetworkError/i.test(m)) return RS.EN ? 'Could not reach the server.' : '서버에 연결하지 못했어요.';
  return m;
};
RS.errMsg = errMsg;
RS.signIn = async (u, pw) => {
  const {data, error} = await RS.sb.auth.signInWithPassword({email: RS.email(u), password: pw});
  if (error) throw new Error(errMsg(error)); return data;
};
RS.signUp = async (u, pw, name) => {
  u = String(u).trim().toLowerCase();
  const {data: ok, error: e1} = await RS.sb.rpc('username_available', {u});
  if (e1) throw new Error(errMsg(e1));
  if (!ok) throw new Error(RS.EN ? 'This ID is already taken.' : '이미 쓰고 있거나 쓸 수 없는 아이디예요.');
  const {data, error} = await RS.sb.auth.signUp({email: RS.email(u), password: pw, options: {data: {username: u, display_name: name || ''}}});
  if (error) throw new Error(errMsg(error));
  if (data && data.user && Array.isArray(data.user.identities) && !data.user.identities.length) throw new Error(RS.EN ? 'This ID is already taken.' : '이미 쓰고 있는 아이디예요.');
  return data;
};
RS.signOut = async () => { if (RS.on) await RS.sb.auth.signOut(); };

/* resumes */
RS.loadResume = async username => {
  const {data, error} = await RS.sb.from('resumes').select('doc,updated_at,username').eq('username', String(username).toLowerCase()).maybeSingle();
  if (error) throw error; return data;
};
RS.saveResume = async (me, doc) => {
  const {error} = await RS.sb.from('resumes').upsert({user_id: me.id, username: me.username, doc, updated_at: new Date().toISOString()}, {onConflict: 'user_id'});
  if (error) throw new Error(errMsg(error));
};
RS.uploadPhoto = async (me, file, max = 900) => {
  const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = URL.createObjectURL(file); });
  const r = Math.min(1, max / Math.max(img.width, img.height));
  const c = document.createElement('canvas'); c.width = Math.round(img.width * r); c.height = Math.round(img.height * r);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  const blob = await new Promise(res => c.toBlob(res, 'image/jpeg', 0.86));
  const path = `${me.id}/photo-${Date.now()}.jpg`;
  const {error} = await RS.sb.storage.from('photos').upload(path, blob, {contentType: 'image/jpeg', upsert: true});
  if (error) throw new Error(errMsg(error));
  return RS.sb.storage.from('photos').getPublicUrl(path).data.publicUrl;
};

/* merge: English falls back to Korean field by field */
const empty = v => v == null || v === '' || (Array.isArray(v) && !v.length);
RS.pick = (doc, lang) => {
  const ko = (doc && doc.ko) || {}, en = (doc && doc.en) || {};
  if (lang !== 'en' || !Object.keys(en).length) return ko;
  const out = {...ko};
  for (const k of Object.keys(en)) if (!empty(en[k])) out[k] = (k === 'featured' || k === 'demo' || k === 'groups') && ko[k] ? {...ko[k], ...Object.fromEntries(Object.entries(en[k]).filter(([, v]) => !empty(v)))} : en[k];
  return out;
};

/* account menu in the top bar (all pages that have #acct) */
RS.bindAccount = async (opts = {}) => {
  const box = document.getElementById('acct'), btn = document.getElementById('acctBtn'), menu = document.getElementById('acctMenu');
  if (!box || !RS.on) return null;
  box.hidden = false; RS.menu(btn, menu);
  let me = null; try { me = await RS.me(); } catch {}
  const T = RS.T, ic = RS.ic, esc = RS.esc;
  const item = (href, icon, label) => `<a href="${href}" role="menuitem">${ic(icon)}<span>${esc(label)}</span></a>`;
  if (!me) menu.innerHTML = item('/login.html', 'user', T('login')) + item('/login.html#signup', 'plus', T('signup'));
  else {
    const st = me.status === 'approved' ? '' : `<small class="acct-st">${esc(T(me.status === 'rejected' ? 'rejectedMe' : 'pendingMe'))}</small>`;
    menu.innerHTML = `<div class="acct-h"><b>${esc(me.display_name || me.username)}</b><small>@${esc(me.username)}</small>${st}</div>`
      + (me.status === 'approved' ? item(RS.pageUrl(me.username), 'home', T('myPage')) + item(RS.pageUrl(me.username) + '?edit=1', 'pen', T('edit')) : '')
      + (me.is_admin ? item('/manage.html', 'users', T('manage')) : '')
      + `<button type="button" data-logout role="menuitem">${ic('out')}<span>${esc(T('logout'))}</span></button>`;
    btn.classList.add('in');
  }
  menu.addEventListener('click', async e => { if (e.target.closest('[data-logout]')) { await RS.signOut(); RS.toast(T('loggedOut')); setTimeout(() => location.reload(), 500); } });
  if (opts.onMe) opts.onMe(me);
  return me;
};
})();
