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
