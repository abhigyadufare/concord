/* =============================================================
   CONCORD PLUMBING & HEATING — main.js
   Carousel, scroll choreography, counters, micro-interactions
   ============================================================= */

(() => {
  'use strict';

  /* ---------- Mobile menu ---------- */
  const mb = document.getElementById('mb');
  const nm = document.getElementById('nm');
  if (mb && nm) {
    mb.addEventListener('click', () => {
      mb.classList.toggle('open');
      nm.classList.toggle('open');
    });
    nm.querySelectorAll('a').forEach((a) =>
      a.addEventListener('click', () => {
        mb.classList.remove('open');
        nm.classList.remove('open');
      })
    );
  }

  /* ---------- Nav scroll state ---------- */
  const nav = document.getElementById('nav');
  const heroEl = document.getElementById('hero');
  const onScroll = () => {
    const heroBottom = heroEl ? heroEl.getBoundingClientRect().bottom : 0;
    if (nav) nav.classList.toggle('scrolled', heroBottom < 80);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Hero carousel ---------- */
  (function carousel() {
    const slides = document.querySelectorAll('.hero-bg .slide');
    const dots = document.querySelectorAll('.hero-dot');
    if (!slides.length) return;

    let i = 0;
    const interval = 6000;
    let timer = null;

    function go(next) {
      if (next === i) return;
      const cur = slides[i];
      const nxt = slides[next];
      cur.classList.add('leaving');
      cur.classList.remove('active');
      nxt.classList.add('active');
      dots.forEach((d) => d.classList.remove('active'));
      if (dots[next]) dots[next].classList.add('active');
      setTimeout(() => cur.classList.remove('leaving'), 1500);
      i = next;
    }

    function cycle() {
      go((i + 1) % slides.length);
    }

    function start() {
      stop();
      timer = setInterval(cycle, interval);
    }
    function stop() {
      if (timer) clearInterval(timer);
      timer = null;
    }

    dots.forEach((d) => {
      d.addEventListener('click', () => {
        const target = parseInt(d.dataset.i, 10);
        go(target);
        start();
      });
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else start();
    });

    start();
  })();

  /* ---------- Hero parallax (mouse) ---------- */
  (function heroParallax() {
    const hero = document.getElementById('hero');
    const bg = document.getElementById('heroBg');
    if (!hero || !bg) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let raf = null;
    hero.addEventListener('mousemove', (e) => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        bg.style.transform = `translate3d(${x * -16}px, ${y * -16}px, 0)`;
      });
    });
    hero.addEventListener('mouseleave', () => {
      if (raf) cancelAnimationFrame(raf);
      bg.style.transform = '';
    });
  })();

  /* ---------- Scroll reveal (entry + exit) ---------- */
  (function reveal() {
    const els = document.querySelectorAll('.rv, .rv-stagger, .rv-scale');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
          } else if (e.boundingClientRect.top > window.innerHeight * 0.5) {
            // Element scrolled below viewport — reset for re-entry on scroll-up
            e.target.classList.remove('in');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -10% 0px' }
    );
    els.forEach((el) => io.observe(el));
  })();

  /* ---------- Counter animation for stats ---------- */
  (function counters() {
    const targets = document.querySelectorAll('[data-count]');
    if (!targets.length) return;

    const animate = (el) => {
      const target = parseInt(el.dataset.count, 10) || 0;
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

    const io = new IntersectionObserver(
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
    targets.forEach((c) => io.observe(c));
  })();

  /* ---------- Sector card cursor light ---------- */
  document.querySelectorAll('.sec-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%');
      card.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%');
    });
  });
})();
