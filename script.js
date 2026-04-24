/* ================================================
   Chef Portfolio — interactions
   ================================================ */

// Current year in footer
document.getElementById('yr').textContent = new Date().getFullYear();

// Scroll-aware navbar
const nav = document.getElementById('nav');
const onScroll = () => {
  nav.classList.toggle('is-scrolled', window.scrollY > 40);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu toggle
const burger = document.getElementById('burger');
const links  = document.querySelector('.nav__links');
burger.addEventListener('click', () => {
  links.classList.toggle('is-open');
});
links.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => links.classList.remove('is-open'));
});

// Reveal-on-scroll
const revealTargets = document.querySelectorAll(
  '.section__head, .about__grid, .menu__card, .tl-item, .award, .edu__card, .edu__extra, .ct-card, .contact__title'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealTargets.forEach(el => io.observe(el));

// Stat counters
const counters = document.querySelectorAll('.stat__num');
const counted = new WeakSet();
const counterIO = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting || counted.has(entry.target)) return;
    counted.add(entry.target);

    const el    = entry.target;
    const end   = parseInt(el.dataset.count, 10) || 0;
    const dur   = 1400;
    const start = performance.now();

    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * eased) + (p === 1 && end >= 9 ? '+' : '');
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}, { threshold: 0.5 });

counters.forEach(c => counterIO.observe(c));
