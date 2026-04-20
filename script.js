document.addEventListener('DOMContentLoaded', () => {

  // ===== PRINT / PDF MODE =====
  // When rendered via ?print=1 or a real print, skip animations and show final values.
  const isPrintMode = /[?&]print=1/.test(location.search);
  if (isPrintMode) {
    document.body.classList.add('print-mode');
    document.querySelectorAll('[data-count]').forEach(el => {
      el.textContent = (+el.dataset.count).toLocaleString();
    });
    document.querySelectorAll('[data-anim]').forEach(el => el.classList.add('visible'));
    return; // skip observers & animations entirely
  }

  // ===== SCROLL REVEAL =====
  const reveals = document.querySelectorAll('[data-anim]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => io.observe(el));

  // stagger siblings inside grids
  document.querySelectorAll('.cards-grid, .vision-row, .partners-grid, .stats-row, .media-grid').forEach(grid => {
    Array.from(grid.children).forEach((child, i) => {
      child.style.transitionDelay = `${i * 80}ms`;
    });
  });

  document.querySelectorAll('.tl-item').forEach((item, i) => {
    item.style.transitionDelay = `${i * 120}ms`;
  });

  // ===== COUNTER ANIMATION =====
  let counted = false;
  const counters = document.querySelectorAll('[data-count]');

  function runCounters() {
    if (counted) return;
    counted = true;
    counters.forEach(el => {
      const target = +el.dataset.count;
      const dur = 2200;
      const steps = 70;
      const inc = target / steps;
      let cur = 0, step = 0;
      const t = setInterval(() => {
        step++;
        cur = Math.min(Math.round(inc * step), target);
        el.textContent = cur.toLocaleString();
        if (step >= steps) { clearInterval(t); el.textContent = target.toLocaleString(); }
      }, dur / steps);
    });
  }

  const statsEl = document.getElementById('impact');
  if (statsEl) {
    new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) runCounters();
    }, { threshold: 0.3 }).observe(statsEl);
  }

  // ===== RANK COUNTER =====
  const ranks = document.querySelectorAll('.rank-n');
  const footerEl = document.querySelector('.footer');
  if (footerEl) {
    new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        ranks.forEach(r => {
          const txt = r.textContent;
          const num = parseInt(txt);
          const suffix = txt.replace(/\d/g, '');
          let c = 0;
          const t = setInterval(() => {
            c++;
            r.textContent = c + suffix;
            if (c >= num) clearInterval(t);
          }, 70);
        });
      }
    }, { threshold: 0.5 }).observe(footerEl);
  }

  // ===== HERO PARALLAX =====
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      if (window.scrollY < 700) {
        heroBg.style.transform = `translateY(${window.scrollY * 0.25}px)`;
      }
    }, { passive: true });
  }
});
