/* ═══════════════════════════════════════════
   IreNailsArt — main.js
   ═══════════════════════════════════════════ */

/* ── NAV: add shadow on scroll ── */
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
});

/* ── MOBILE MENU ── */
function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

/* ── GALERÍA: categorías ── */
const workTabs = [...document.querySelectorAll('.works-tab')];

function showWorks(tab) {
  workTabs.forEach(t => {
    const active = t === tab;
    t.setAttribute('aria-selected', active);
    t.tabIndex = active ? 0 : -1;
    document.getElementById(t.getAttribute('aria-controls')).hidden = !active;
  });
}

workTabs.forEach((tab, i) => {
  tab.addEventListener('click', () => showWorks(tab));
  tab.addEventListener('keydown', e => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = workTabs[(i + step + workTabs.length) % workTabs.length];
    showWorks(next);
    next.focus();
  });
});
