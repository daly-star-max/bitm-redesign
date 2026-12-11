(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* KST clock (AM/PM hh:mm) */
  const ampmEl = document.getElementById('clockAmpm');
  const timeEl = document.getElementById('clockTime');
  if (ampmEl && timeEl) {
    const tick = () => {
      const now = new Date();
      let h = now.getHours();
      const ampm = h < 12 ? 'AM' : 'PM';
      h = h % 12 || 12;
      const m = String(now.getMinutes()).padStart(2, '0');
      ampmEl.textContent = ampm;
      timeEl.textContent = `${String(h).padStart(2, '0')}:${m}`;
    };
    tick();
    setInterval(tick, 20000);
  }

  /* rotating hero word */
  const rotator = document.getElementById('rotator');
  if (rotator && !reduce) {
    const words = ['켜보고', '비교하고', '골라보고'];
    let i = 0;
    setInterval(() => {
      rotator.classList.add('is-out');
      setTimeout(() => {
        i = (i + 1) % words.length;
        rotator.textContent = words[i];
        rotator.classList.remove('is-out');
      }, 460);
    }, 2800);
  }

  /* mobile menu */
  const menu = document.getElementById('mobileMenu');
  const openBtn = document.querySelector('[data-menu-open]');
  const closeMenu = () => {
    if (!menu) return;
    menu.hidden = true;
    openBtn?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };
  openBtn?.addEventListener('click', () => {
    if (!menu) return;
    menu.hidden = false;
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  });
  document.querySelector('[data-menu-close]')?.addEventListener('click', closeMenu);
  menu?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

  /* product filters */
  const chips = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('[data-grid] .card');
  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => { c.classList.remove('is-active'); c.setAttribute('aria-pressed', 'false'); });
      chip.classList.add('is-active');
      chip.setAttribute('aria-pressed', 'true');
      const f = chip.dataset.filter;
      cards.forEach(card => {
        card.classList.toggle('is-hidden', f !== 'all' && card.dataset.cat !== f);
      });
    });
  });

  /* reveal on scroll */
  const revealEls = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    revealEls.forEach(el => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(el => io.observe(el));
  }
})();
