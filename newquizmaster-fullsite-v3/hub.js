async function loadJSON(path) {
  const res = await fetch(path, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to load ' + path);
  return await res.json();
}

(async function initHub() {
  try {
    const [settings, quizzes] = await Promise.all([
      loadJSON('/data/settings.json'),
      loadJSON('/data/quizzes.json')
    ]);

    // Title / tagline (optional, your HTML already has defaults)
    const headerH1 = document.querySelector('header h1');
    const headerP  = document.querySelector('header p');
    if (headerH1 && settings.site_title) headerH1.textContent = settings.site_title;
    if (headerP  && settings.tagline)    headerP.textContent  = settings.tagline;

    // Render quiz cards
    const container = document.querySelector('.quiz-list');
    if (container) {
      container.innerHTML = '';
      (quizzes.items || [])
        .filter(q => q.published !== false)
        .forEach(q => {
          const card = document.createElement('div');
          card.className = 'quiz-card';
          const a = document.createElement('a');
          a.href = q.href;
          a.textContent = q.label;
          card.appendChild(a);
          container.appendChild(card);
        });
    }

    // Inject AdSense from settings
    if (settings.adsense && settings.adsense.client) {
      // Load script once
      (function(){
        const s = document.createElement('script');
        s.async = true;
        s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + encodeURIComponent(settings.adsense.client);
        s.crossOrigin = "anonymous";
        document.head.appendChild(s);
      })();

      function placeAd(containerSel, slot) {
        if (!slot) return;
        const el = document.querySelector(containerSel);
        if (!el) return;
        const ins = document.createElement('ins');
        ins.className = 'adsbygoogle';
        ins.style.display = 'block';
        ins.setAttribute('data-ad-client', settings.adsense.client);
        ins.setAttribute('data-ad-slot', slot);
        ins.setAttribute('data-ad-format', 'auto');
        ins.setAttribute('data-full-width-responsive', 'true');
        el.innerHTML = '';
        el.appendChild(ins);
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      }

      placeAd('.ad-box:first-of-type',  settings.adsense.home_top_slot);
      placeAd('.ad-box:last-of-type',   settings.adsense.home_bottom_slot);
    }
  } catch (e) {
    console.error('Hub init error:', e);
  }
})();