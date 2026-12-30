/* Serves /<id> with share-preview tags (title, description, picture) of that person's resume.
   Anything that goes wrong falls back to the plain page, so the resume itself always opens. */
const fs = require('fs');
const path = require('path');

const read = async (req, file) => {
  try { return fs.readFileSync(path.join(process.cwd(), file), 'utf8'); }
  catch { const r = await fetch(`https://${req.headers.host}/${file}`); if (!r.ok) throw new Error(file + ' ' + r.status); return r.text(); }
};
const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const clip = (s, n) => { s = String(s || '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1) + '…' : s; };
const setMeta = (html, attr, key, val) => {
  const re = new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`);
  return re.test(html) ? html.replace(re, `$1${esc(val)}$2`) : html.replace('</head>', `<meta ${attr}="${key}" content="${esc(val)}">\n</head>`);
};

module.exports = async (req, res) => {
  let html = '';
  try {
    html = await read(req, 'index.html');
    const id = String((req.query && req.query.id) || '').toLowerCase();
    const cfg = await read(req, 'config.js');
    const url = (cfg.match(/url:\s*'([^']+)'/) || [])[1], key = (cfg.match(/anon:\s*'([^']+)'/) || [])[1], owner = (cfg.match(/owner:\s*'([^']+)'/) || [])[1];
    if (/^[a-z0-9_]{3,20}$/.test(id) && url && key) {
      const r = await fetch(`${url}/rest/v1/resumes?select=doc,updated_at&username=eq.${id}&limit=1`, {headers: {apikey: key, Authorization: `Bearer ${key}`}, signal: AbortSignal.timeout(2500)});
      const rows = r.ok ? await r.json() : [];
      let doc = rows[0] && rows[0].doc && (rows[0].doc.ko || rows[0].doc.en);
      /* block pages: take name, role, intro and photo from the first 사진+소개 or 표지 block */
      if (doc && doc.v === 2 && Array.isArray(doc.pages)) {
        const bl = doc.pages.flatMap(pg => Array.isArray(pg.blocks) ? pg.blocks : []);
        const pr = bl.find(x => x.t === 'profile') || {}, cv = bl.find(x => x.t === 'cover') || {};
        doc = {name: pr.name || cv.title || '', headline: pr.kicker || cv.kicker || '', title: pr.title || '', intro: pr.intro || cv.text || '', photo: pr.photo || ''};
      }
      if (doc && doc.name) {
        const role = doc.headline || doc.title || '';
        const title = `${doc.name} 이력서${role ? ' · ' + role : ''}`;
        const desc = clip(doc.intro || (doc.featured && doc.featured.title) || `${doc.name}의 경력과 프로젝트`, 150);
        const host = `https://${req.headers.host}`;
        const photo = doc.photo && /^https:\/\//.test(doc.photo) ? doc.photo : (doc.photo && doc.photo.startsWith('/') ? host + doc.photo : '');
        html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
        html = setMeta(html, 'name', 'description', desc);
        html = setMeta(html, 'property', 'og:title', title);
        html = setMeta(html, 'property', 'og:description', desc);
        html = setMeta(html, 'property', 'og:url', `${host}/${id}`);
        html = setMeta(html, 'property', 'og:image:alt', title);
        if (photo && id !== owner) html = setMeta(html, 'property', 'og:image', photo);
      } else if (id !== owner) {
        html = html.replace(/<title>[^<]*<\/title>/, '<title>이력서</title>');
        html = setMeta(html, 'property', 'og:title', '이력서');
        html = setMeta(html, 'property', 'og:description', '경력과 프로젝트를 한 페이지에서 볼 수 있는 이력서');
        html = setMeta(html, 'name', 'description', '경력과 프로젝트를 한 페이지에서 볼 수 있는 이력서');
      }
    }
  } catch (e) { console.error('u.js', e && e.message); }
  if (!html) { res.statusCode = 302; res.setHeader('Location', '/index.html'); return res.end(); }
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=60, stale-while-revalidate=300');
  res.end(html);
};
