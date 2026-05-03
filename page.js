/* =============================================================
   CONCORD — page.js
   Shared page-level behaviours: nav state, mobile menu,
   reveal-on-scroll. Loaded by all inner pages.
   ============================================================= */

(() => {
  /* ---------- Mobile menu ---------- */
  const mb = document.getElementById('mb');
  const nm = document.getElementById('nm');
  if (mb && nm) {
    mb.addEventListener('click', () => {
      mb.classList.toggle('open');
      nm.classList.toggle('open');
    });
    nm.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        mb.classList.remove('open');
        nm.classList.remove('open');
      });
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('in');
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -10% 0px' }
  );
  document.querySelectorAll('.rv, .rv-stagger, .rv-scale').forEach((el) => io.observe(el));

  /* ---------- Counter animation ---------- */
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const animate = (el) => {
      const target = parseInt(el.dataset.count, 10);
      const start = performance.now();
      const dur = 1400;
      const ease = (t) => 1 - Math.pow(1 - t, 3);
      const tick = (now) => {
        const t = Math.min(1, (now - start) / dur);
        el.textContent = Math.round(ease(t) * target);
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };
    const cio = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !e.target.dataset.done) {
            e.target.dataset.done = '1';
            animate(e.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((c) => cio.observe(c));
  }
})();
