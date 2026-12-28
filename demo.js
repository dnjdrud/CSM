(() => {
const z = document.getElementById('zoom'), zi = document.getElementById('zoomImg');
document.addEventListener('click', e => { const t = e.target.closest('[data-zoom]'); if (t) { zi.src = t.src; zi.alt = t.alt; z.showModal(); } });
z.addEventListener('click', e => { if (e.target === z) z.close(); });
})();
