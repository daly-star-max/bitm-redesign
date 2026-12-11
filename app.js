(() => {
  const head = document.getElementById('head');
  const heroEl = document.querySelector('[data-hero]');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* header state + hero parallax */
  let ticking = false;
  const onFrame = () => {
    ticking = false;
    const y = window.scrollY;
    head.classList.toggle('is-scrolled', y > 24);

    if (heroEl && !reduce && window.innerWidth > 900) {
      heroEl.style.setProperty('--py', Math.min(y * 0.12, 110).toFixed(1) + 'px');
    }
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onFrame);
    }
  };
  onFrame();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  /* announcement */
  document.querySelector('[data-close-announce]')?.addEventListener('click', (e) => {
    const bar = e.currentTarget.closest('.announce');
    bar.style.height = '0px';
    bar.style.opacity = '0';
    setTimeout(() => bar.remove(), 450);
  });

  /* mobile menu */
  const menu = document.getElementById('mobileMenu');
  const openBtn = document.querySelector('[data-menu-open]');
  const closeBtn = document.querySelector('[data-menu-close]');

  const setMenu = (open) => {
    menu.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    openBtn?.setAttribute('aria-expanded', String(open));
  };
  openBtn?.addEventListener('click', () => setMenu(true));
  closeBtn?.addEventListener('click', () => setMenu(false));
  menu?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) setMenu(false);
  });

  /* hero slider */
  const hero = document.querySelector('[data-hero]');
  if (hero) {
    const slides = [...hero.querySelectorAll('.hero__slide')];
    const marks = [...hero.querySelectorAll('[data-hero-go]')];
    const counter = hero.querySelector('[data-hero-index]');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let current = 0;
    let timer = null;

    const go = (i) => {
      current = (i + slides.length) % slides.length;
      slides.forEach((s, n) => s.classList.toggle('is-active', n === current));
      marks.forEach((m, n) => {
        m.classList.toggle('is-active', n === current);
        m.setAttribute('aria-current', n === current ? 'true' : 'false');
      });
      if (counter) counter.textContent = String(current + 1).padStart(2, '0');
    };

    const play = () => {
      if (reduce) return;
      stop();
      timer = setInterval(() => go(current + 1), 7200);
    };
    const stop = () => { if (timer) { clearInterval(timer); timer = null; } };

    marks.forEach((m) => {
      m.addEventListener('click', () => {
        go(Number(m.dataset.heroGo));
        play();
      });
    });

    hero.addEventListener('mouseenter', stop);
    hero.addEventListener('mouseleave', play);
    hero.addEventListener('focusin', stop);
    hero.addEventListener('focusout', play);
    document.addEventListener('visibilitychange', () => {
      document.hidden ? stop() : play();
    });

    go(0);
    play();
  }

  /* product filter */
  const chips = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('[data-grid] .card')];

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const f = chip.dataset.filter;
      chips.forEach((c) => {
        const on = c === chip;
        c.classList.toggle('is-active', on);
        c.setAttribute('aria-pressed', String(on));
      });
      cards.forEach((card) => {
        card.hidden = !(f === 'all' || card.dataset.cat === f);
      });
    });
  });

  /* reveal on scroll */
  const targets = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    targets.forEach((t) => io.observe(t));
  } else {
    targets.forEach((t) => t.classList.add('is-in'));
  }
})();

