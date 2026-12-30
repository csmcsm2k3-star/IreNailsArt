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

/* ── GALERÍA: diseños de temporada (fechas y fotos en eventos.js) ── */
(() => {
  /* Para ver otra fecha: añadir ?fecha=2027-10-20 a la dirección */
  const test = /^\d{4}-\d\d-\d\d$/.exec(new URLSearchParams(location.search).get('fecha') || '');
  const today = test ? new Date(test[0] + 'T12:00') : new Date();
  const tabs = document.querySelector('.works-tabs');

  const el = (tag, props, ...children) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children);
    return node;
  };

  const activos = eventosActivos(today);

  if (activos.length) {
    const fondo = el('div', { className: 'adornos' });
    fondo.setAttribute('aria-hidden', 'true');
    fondo.innerHTML = activos[0].adornos
      .map((dibujo, i) => `<span class="adorno adorno-${i + 1} adorno-${dibujo}">${ADORNOS[dibujo]}</span>`).join('');
    document.getElementById('gallery').prepend(fondo);
  }

  activos.filter(ev => ev.fotos.length === 6).reverse().forEach(ev => {
    const tab = el('button', { className: 'works-tab', type: 'button', id: 'tab-' + ev.id }, ev.nombre);
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', 'panel-' + ev.id);
    tabs.prepend(tab);

    const cards = ev.fotos.map(([slug, titulo, post]) => {
      const img = el('img', { width: 800, height: 1000, alt: `${ev.nombre}: ${titulo}`, loading: 'lazy' });
      img.src = `images/gallery/${slug}.webp`;
      return el('a', {
        className: 'work-card', href: `https://www.instagram.com/${post}/`,
        target: '_blank', rel: 'noopener noreferrer'
      }, img, el('span', { className: 'work-name' }, titulo));
    });

    const panel = el('div', { className: 'works-panel', id: 'panel-' + ev.id },
      el('p', { className: 'works-note' }, ev.nota),
      el('div', { className: 'works-grid' }, ...cards));
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    tabs.after(panel);
  });
})();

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

showWorks(workTabs[0]);
