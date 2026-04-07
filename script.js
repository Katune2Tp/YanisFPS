// NAV scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 50));

// Fade up
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => { if(e.isIntersecting) setTimeout(() => e.target.classList.add('visible'), i * 60); });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// Weapon bars
const wObs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if(e.isIntersecting) e.target.querySelectorAll('.weapon-bar-fill').forEach(b => b.style.width = b.dataset.width + '%'); });
}, { threshold: 0.3 });
const ws = document.querySelector('.weapons'); if(ws) wObs.observe(ws);

// FAQ
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const open = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if(!open) item.classList.add('open');
  });
});

// Counter
function counter(el, target, suffix) {
  let start = 0;
  const step = ts => {
    if(!start) start = ts;
    const p = Math.min((ts - start) / 1800, 1);
    el.textContent = Math.floor((1 - Math.pow(1-p, 3)) * target) + suffix;
    if(p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
const cObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if(e.isIntersecting) {
      e.target.querySelectorAll('[data-count]').forEach(el => counter(el, +el.dataset.count, el.dataset.suffix || ''));
      cObs.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
const hs = document.querySelector('.hero-stats'); if(hs) cObs.observe(hs);
