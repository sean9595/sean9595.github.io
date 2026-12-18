// Thumbnail plays only while visible, and not at all when the reader prefers reduced motion.
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && !calm ? e.target.play().catch(() => {}) : e.target.pause()), { threshold: .3 });
document.querySelectorAll('.thumb video').forEach(v => io.observe(v));
// Work in progress lives in local/research.html, which is not committed; only the local preview loads it.
if (document.documentElement.classList.contains('preview')) fetch('local/research.html').then(r => r.ok ? r.text() : '').then(t => {
  const w = document.getElementById('wip'); if (!w || !t) return; w.outerHTML = t;
  document.querySelectorAll('#research .thumb video').forEach(v => io.observe(v));
}).catch(() => {});
// The three most recently updated public repositories; the list written in index.html stays if GitHub does not answer.
fetch('https://api.github.com/users/sean9595/repos?sort=pushed&per_page=30').then(r => r.ok ? r.json() : Promise.reject(r.status)).then(all => {
  const top = all.filter(r => !r.fork && !r.archived).slice(0, 3); if (!top.length) return;
  document.getElementById('repos').replaceChildren(...top.map(r => {
    const li = document.createElement('li'), a = document.createElement('a'), s = document.createElement('span');
    a.href = r.html_url; a.textContent = r.name; s.textContent = [r.description, r.language, 'updated ' + new Date(r.pushed_at).toLocaleDateString('en', { year: 'numeric', month: 'short' })].filter(Boolean).join(' · '); li.append(a, s); return li;
  }));
}).catch(() => {});
