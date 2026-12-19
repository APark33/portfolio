/* Interactive layer: scroll reveals, card tilt, hero cursor light.
   Everything degrades quietly — if this file fails, the site works as before. */
(function () {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Rise-in on scroll */
  const targets = document.querySelectorAll('.section, .tile, .models');
  if (!reduced && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    targets.forEach(t => { t.classList.add('fx-reveal'); io.observe(t); });
  }

  /* Hero cursor light */
  const hero = document.querySelector('.hero');
  const area = document.querySelector('.sheet-area');
  if (hero && area && !reduced) {
    hero.addEventListener('pointermove', e => {
      const r = area.getBoundingClientRect();
      area.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
      area.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
    });
  }

  /* 3D tilt + shine on project cards */
  if (!reduced) {
    document.querySelectorAll('.tile').forEach(tile => {
      tile.addEventListener('pointermove', e => {
        const r = tile.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        tile.style.transform = `perspective(900px) rotateY(${(x - 0.5) * 7}deg) rotateX(${(0.5 - y) * 7}deg) translateY(-5px)`;
        tile.style.setProperty('--gx', (x * 100) + '%');
        tile.style.setProperty('--gy', (y * 100) + '%');
      });
      tile.addEventListener('pointerleave', () => { tile.style.transform = ''; });
    });
  }
})();
