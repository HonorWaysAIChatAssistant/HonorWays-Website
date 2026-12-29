(() => {
  const banner = document.querySelector('[data-announcement]');
  if (!banner) return;
  const language = document.documentElement.lang.startsWith('en') ? 'en' : 'nl';
  let announcements = [];
  const pause = banner.querySelector('[data-announcement-pause]');
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let paused = !!reduced;
  function updateMotion() {
    banner.classList.toggle('is-paused', paused);
    if (!pause) return;
    const label = paused ? (language === 'en' ? 'Play fireworks' : 'Speel vuurwerk af') : (language === 'en' ? 'Pause fireworks' : 'Pauzeer vuurwerk');
    pause.setAttribute('aria-pressed', String(paused)); pause.setAttribute('aria-label', label); pause.title = label; pause.textContent = paused ? '▶' : 'Ⅱ';
  }
  if (pause) pause.addEventListener('click', () => { paused = !paused; updateMotion(); });
  updateMotion();
  function refresh() {
    const now = Date.now();
    const item = announcements.find(a => Date.parse(a.start) <= now && now < Date.parse(a.end));
    if (!item || !item[language]) { banner.hidden = true; return; }
    const text = item[language];
    banner.dataset.phase = item.phase || "";
    banner.querySelector('[data-announcement-kicker]').textContent = text.kicker;
    banner.querySelector('[data-announcement-title]').textContent = text.title;
    banner.querySelector('[data-announcement-message]').textContent = text.message;
    const year = banner.querySelector('[data-announcement-year]');
    if (year.dataset.renderedPhase !== item.phase) {
      year.replaceChildren();
      if (item.phase === 'year-end') {
        for (const [className, value] of [['year-from','2026'],['year-to','2027']]) {
          const el = document.createElement('span'); el.className = className; el.textContent = value; year.append(el);
        }
      } else year.textContent = item.year || '';
      year.dataset.renderedPhase = item.phase;
    }
    banner.hidden = false;
  }
  fetch('/assets/announcements.json', {cache:'no-cache'}).then(r => {if (!r.ok) throw new Error('announcement not available'); return r.json();}).then(d => {announcements = Array.isArray(d.announcements) ? d.announcements : []; refresh(); setInterval(refresh, 30000);}).catch(() => {banner.hidden = true;});
})();
