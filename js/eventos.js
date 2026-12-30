/* ═══════════════════════════════════════════
   Diseños por fechas señaladas.
   Cada evento sale solo entre "desde" y "hasta" (los dos días incluidos)
   y se repite todos los años. En esas fechas se ven sus adornos de fondo;
   la pestaña con los diseños solo sale si el evento tiene 6 fotos.

   Fechas: [mes, día]. Las que cambian cada año se calculan solas.
   Fotos:  [archivo de images/gallery sin .webp, título, publicación de Instagram]
   ═══════════════════════════════════════════ */

/* Domingo de Pascua (algoritmo gregoriano anónimo) */
function pascua(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451), n = h + l - 7 * m + 114;
  return new Date(y, Math.floor(n / 31) - 1, n % 31 + 1);
}

/* Primer domingo de mayo */
const diaMadre = y => new Date(y, 4, 1 + (7 - new Date(y, 4, 1).getDay()) % 7);

const desdeFecha = (fecha, dias) => y => {
  const d = fecha(y);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + dias);
};

/* Dibujos de fondo de la galería. Cada evento elige ocho, que ocupan los huecos 1 a 8 de styles.css */
const ADORNOS = {
  'copo': '<svg viewBox="-50 -50 100 100"><g class="a-linea"><g transform="rotate(0)"><path d="M0 0V-42M0-28l-10-9M0-28l10-9M0-15l-7-6M0-15l7-6"/></g><g transform="rotate(60)"><path d="M0 0V-42M0-28l-10-9M0-28l10-9M0-15l-7-6M0-15l7-6"/></g><g transform="rotate(120)"><path d="M0 0V-42M0-28l-10-9M0-28l10-9M0-15l-7-6M0-15l7-6"/></g><g transform="rotate(180)"><path d="M0 0V-42M0-28l-10-9M0-28l10-9M0-15l-7-6M0-15l7-6"/></g><g transform="rotate(240)"><path d="M0 0V-42M0-28l-10-9M0-28l10-9M0-15l-7-6M0-15l7-6"/></g><g transform="rotate(300)"><path d="M0 0V-42M0-28l-10-9M0-28l10-9M0-15l-7-6M0-15l7-6"/></g></g></svg>',
  'gorro-noel': '<svg viewBox="0 0 120 100"><path class="a-rosa" d="M20 78C28 50 40 20 62 8c22-6 42 14 48 46-9-13-19-20-31-22 10 14 15 28 15 46z"/><path class="a-pliegue" d="M79 32c-6-4-13-5-20-3M42 62c4-10 10-18 18-24"/><rect class="a-blanco" x="10" y="71" width="94" height="20" rx="10"/><circle class="a-blanco" cx="110" cy="60" r="9"/></svg>',
  'bola': '<svg viewBox="0 0 80 100"><path class="a-linea" d="M40 0v18"/><circle class="a-oro" cx="40" cy="60" r="32"/><path class="a-pliegue" d="M10 52c10 8 20-6 30 0s20 8 30 0M10 66c10 8 20-6 30 0s20 8 30 0"/><rect class="a-oro" x="32" y="18" width="16" height="12" rx="2"/></svg>',
  'telarana': '<svg viewBox="0 0 100 100"><path class="a-linea" d="M0 0L100.0 0.0M0 0L92.4 38.3M0 0L70.7 70.7M0 0L38.3 92.4M0 0L0.0 100.0M24.0 0.0Q20.2 4.0 22.2 9.2Q17.2 11.5 17.0 17.0Q11.5 17.2 9.2 22.2Q4.0 20.2 0.0 24.0M44.0 0.0Q37.1 7.4 40.7 16.8Q31.5 21.0 31.1 31.1Q21.0 31.5 16.8 40.7Q7.4 37.1 0.0 44.0M66.0 0.0Q55.7 11.1 61.0 25.3Q47.2 31.5 46.7 46.7Q31.5 47.2 25.3 61.0Q11.1 55.7 0.0 66.0M90.0 0.0Q75.9 15.1 83.1 34.4Q64.4 43.0 63.6 63.6Q43.0 64.4 34.4 83.1Q15.1 75.9 0.0 90.0"/></svg>',
  'murcielago': '<svg viewBox="0 0 120 60"><path class="a-granate" d="M60 18l5-9 3 9c8-2 16-8 20-16 4 8 14 14 28 16-8 6-10 14-9 22-8-5-16-4-21 2-5-6-12-5-16 1-3 5-7 10-10 14-3-4-7-9-10-14-4-6-11-7-16-1-5-6-13-7-21-2 1-8-1-16-9-22 14-2 24-8 28-16 4 8 12 14 20 16l3-9z"/></svg>',
  'gorro-bruja': '<svg viewBox="0 0 120 106"><ellipse class="a-granate" cx="60" cy="90" rx="54" ry="12"/><path class="a-granate" d="M32 88C42 62 48 34 72 8c4 10-3 18 1 27 6 16 11 35 15 53-16 7-40 7-56 0z"/><path class="a-oro" d="M35 77c14 7 36 7 50 0l3 11c-16 7-40 7-56 0z"/></svg>',
  'calabaza': '<svg viewBox="0 0 100 90"><path class="a-linea" d="M50 26c-1-8 2-14 9-18"/><ellipse class="a-calabaza" cx="24" cy="55" rx="20" ry="26"/><ellipse class="a-calabaza" cx="76" cy="55" rx="20" ry="26"/><ellipse class="a-calabaza" cx="38" cy="55" rx="19" ry="30"/><ellipse class="a-calabaza" cx="62" cy="55" rx="19" ry="30"/><ellipse class="a-calabaza" cx="50" cy="55" rx="15" ry="31"/></svg>',
  'hoja': '<svg viewBox="0 0 100 110"><path class="a-calabaza" d="M50 6C76 26 80 56 50 90 20 56 24 26 50 6z"/><path class="a-pliegue" d="M50 22v84M50 46l14-11M50 46L36 35M50 64l14-11M50 64L36 53"/></svg>',
  'corazon': '<svg viewBox="0 0 100 94"><path class="a-rosa" d="M50 88C14 62 2 40 13 22 25 5 45 11 50 28 55 11 75 5 87 22 98 40 86 62 50 88z"/><path class="a-pliegue" d="M22 42c-2-9 3-17 11-18"/></svg>',
  'corazon-linea': '<svg viewBox="0 0 100 94"><path class="a-linea" d="M50 88C14 62 2 40 13 22 25 5 45 11 50 28 55 11 75 5 87 22 98 40 86 62 50 88z"/></svg>',
  'carta': '<svg viewBox="0 0 120 84"><rect class="a-blanco" x="4" y="4" width="112" height="76" rx="5"/><path class="a-linea a-rosada" d="M6 8l54 40 54-40M6 77l38-40M114 77L76 37"/><path class="a-rosa" d="M60 64C44 53 41 44 45 38c5-6 13-3 15 3 2-6 10-9 15-3 4 6 1 15-15 26z"/></svg>',
  'antifaz': '<svg viewBox="0 0 130 84"><path class="a-oro" d="M96 40c-2-16 4-30 16-38 4 14 0 28-10 40z"/><path class="a-rosa" d="M104 44c2-14 10-24 22-28 0 14-6 24-18 32z"/><path class="a-granate" fill-rule="evenodd" d="M6 34c20-10 40-6 56 4 16-10 36-14 56-4 2 26-8 42-27 42-15 0-21-13-29-13s-14 13-29 13C14 76 4 60 6 34zM22 50c8-9 20-9 27 2-9 8-20 7-27-2zM102 50c-8-9-20-9-27 2 9 8 20 7 27-2z"/></svg>',
  'confeti': '<svg viewBox="0 0 100 100"><circle class="a-oro" cx="14" cy="20" r="5"/><circle class="a-rosa" cx="70" cy="12" r="4"/><circle class="a-granate" cx="46" cy="52" r="4"/><circle class="a-oro" cx="86" cy="66" r="5"/><circle class="a-rosa" cx="18" cy="82" r="5"/><rect class="a-rosa" x="34" y="18" width="12" height="6" rx="1" transform="rotate(30 40 21)"/><rect class="a-oro" x="62" y="36" width="12" height="6" rx="1" transform="rotate(-40 68 39)"/><rect class="a-granate" x="10" y="48" width="12" height="6" rx="1" transform="rotate(-20 16 51)"/><rect class="a-rosa" x="60" y="82" width="12" height="6" rx="1" transform="rotate(20 66 85)"/><path class="a-linea" d="M84 26c8 2 2 8 8 12M36 72c-6 4 2 8-4 14"/></svg>',
  'serpentina': '<svg viewBox="0 0 60 110"><path class="a-linea a-gruesa" d="M12 6c24-4 40 8 22 16S8 30 26 38s36 4 22 16-38 6-24 18 34 4 24 18-18 6-22 14"/></svg>',
  'conejo': '<svg viewBox="0 0 100 120"><path class="a-blanco" d="M32 60C18 40 16 10 28 6s18 26 16 48M68 60c14-20 16-50 4-54S54 32 56 54"/><path class="a-rosa" d="M33 46c-6-14-6-28-3-30s8 14 8 28zM67 46c6-14 6-28 3-30s-8 14-8 28z"/><ellipse class="a-blanco" cx="50" cy="82" rx="33" ry="31"/><circle class="a-granate" cx="38" cy="78" r="3"/><circle class="a-granate" cx="62" cy="78" r="3"/><path class="a-rosa" d="M45 87h10l-5 6z"/><path class="a-linea a-rosada" d="M50 93v4M50 97c-3 4-8 4-10 1M50 97c3 4 8 4 10 1"/></svg>',
  'huevo': '<svg viewBox="0 0 80 100"><path class="a-oro" d="M40 4c20 0 34 34 34 56S60 96 40 96 6 82 6 60 20 4 40 4z"/><path class="a-pliegue" d="M11 40l10 8 10-8 9 8 9-8 10 8 10-8M7 66c8 8 14-6 22 0s14 8 22 0 14-6 22 0"/></svg>',
  'huevo-rosa': '<svg viewBox="0 0 80 100"><path class="a-rosa" d="M40 4c20 0 34 34 34 56S60 96 40 96 6 82 6 60 20 4 40 4z"/><g class="a-claro"><circle cx="40" cy="26" r="5"/><circle cx="24" cy="46" r="5"/><circle cx="56" cy="46" r="5"/><circle cx="40" cy="64" r="5"/><circle cx="20" cy="72" r="4"/><circle cx="60" cy="72" r="4"/></g></svg>',
  'flor': '<svg viewBox="0 0 100 100"><ellipse class="a-rosa" cx="50" cy="26" rx="13" ry="20" transform="rotate(0 50 50)"/><ellipse class="a-rosa" cx="50" cy="26" rx="13" ry="20" transform="rotate(60 50 50)"/><ellipse class="a-rosa" cx="50" cy="26" rx="13" ry="20" transform="rotate(120 50 50)"/><ellipse class="a-rosa" cx="50" cy="26" rx="13" ry="20" transform="rotate(180 50 50)"/><ellipse class="a-rosa" cx="50" cy="26" rx="13" ry="20" transform="rotate(240 50 50)"/><ellipse class="a-rosa" cx="50" cy="26" rx="13" ry="20" transform="rotate(300 50 50)"/><circle class="a-oro" cx="50" cy="50" r="12"/></svg>',
  'tulipan': '<svg viewBox="0 0 80 130"><path class="a-linea a-verde" d="M40 54v72"/><path class="a-hoja" d="M40 118C18 108 12 90 12 72c18 8 28 24 28 46zM40 118c22-10 28-28 28-46-18 8-28 24-28 46z"/><path class="a-rosa" d="M16 12c8 2 12 8 14 14 2-10 6-18 10-22 4 4 8 12 10 22 2-6 6-12 14-14 4 26-4 46-24 46S12 38 16 12z"/></svg>',
  'sol': '<svg viewBox="0 0 100 100"><circle class="a-oro" cx="50" cy="50" r="22"/><path class="a-linea a-gruesa" d="M50 4v14M50 82v14M4 50h14M82 50h14M17.5 17.5l10 10M72.5 72.5l10 10M82.5 17.5l-10 10M27.5 72.5l-10 10"/></svg>',
  'concha': '<svg viewBox="0 0 100 92"><path class="a-rosa" d="M38 80C10 66 0 44 8 28c4-8 12-8 16-4 2-12 14-16 20-8 2-8 10-8 12 0 6-8 18-4 20 8 4-4 12-4 16 4 8 16-2 38-30 52l4 8H34z"/><path class="a-pliegue" d="M42 78L20 34M47 78L38 24M53 78l9-54M58 78l22-44"/></svg>',
  'ola': '<svg viewBox="0 0 120 44"><path class="a-linea" d="M4 14c10-12 18-12 28 0s18 12 28 0 18-12 28 0 18 12 28 0M4 32c10-12 18-12 28 0s18 12 28 0 18-12 28 0 18 12 28 0"/></svg>',
  'helado': '<svg viewBox="0 0 70 120"><path class="a-calabaza" d="M16 54h38L35 114z"/><path class="a-pliegue" d="M22 72l22-18M28 90l22-24M48 72L30 54"/><path class="a-rosa" d="M10 50C6 24 18 8 35 8s29 16 25 42c-4 8-12 8-15 2-4 8-16 8-20 0-3 6-11 6-15-2z"/><path class="a-pliegue" d="M20 34c0-8 4-14 10-16"/></svg>'
};

const NOTA_EVENTO = 'Trabajamos con los esmaltes en gel de Purple Professional, una marca de uso profesional: color intenso, buen acabado y una base de calidad para que cada dibujo a mano luzca como debe.';

const EVENTOS = [
  {
    id: 'san-valentin', nombre: 'San Valentín', desde: [1, 20], hasta: [2, 14],
    nota: NOTA_EVENTO,
    adornos: ['corazon', 'carta', 'corazon-linea', 'corazon', 'corazon-linea', 'corazon', 'corazon', 'corazon-linea'],
    fotos: []
  },
  {
    id: 'carnaval', nombre: 'Carnaval',
    desde: desdeFecha(pascua, -53), hasta: desdeFecha(pascua, -47), /* martes de Carnaval */
    nota: NOTA_EVENTO,
    adornos: ['antifaz', 'serpentina', 'confeti', 'serpentina', 'confeti', 'antifaz', 'serpentina', 'confeti'],
    fotos: []
  },
  {
    id: 'pascua', nombre: 'Pascua',
    desde: desdeFecha(pascua, -28), hasta: desdeFecha(pascua, 1), /* lunes de Pascua */
    nota: NOTA_EVENTO,
    adornos: ['conejo', 'tulipan', 'huevo', 'huevo-rosa', 'flor', 'huevo', 'tulipan', 'flor'],
    fotos: []
  },
  {
    id: 'dia-madre', nombre: 'Día de la Madre',
    desde: desdeFecha(diaMadre, -21), hasta: diaMadre,
    nota: NOTA_EVENTO,
    adornos: ['tulipan', 'flor', 'corazon-linea', 'corazon', 'flor', 'tulipan', 'corazon-linea', 'flor'],
    fotos: []
  },
  {
    id: 'verano', nombre: 'Verano', desde: [6, 15], hasta: [8, 31],
    nota: NOTA_EVENTO,
    adornos: ['sol', 'helado', 'concha', 'ola', 'concha', 'sol', 'helado', 'ola'],
    fotos: []
  },
  {
    id: 'halloween', nombre: 'Otoño y Halloween', desde: [9, 22], hasta: [11, 2],
    nota: NOTA_EVENTO,
    adornos: ['gorro-bruja', 'murcielago', 'telarana', 'hoja', 'calabaza', 'murcielago', 'hoja', 'murcielago'],
    fotos: [
      ['calabaza-fantasma', 'Calabaza con fantasma', 'reel/DehrCGTsw1a'],
      ['calavera-rayas', 'Calavera y rayas', 'p/DewcNQGCEXz'],
      ['globos-rojos', 'Payaso y globos rojos', 'p/DfAQFAMCmBn'],
      ['calabaza-hojas', 'Calabaza y hojas de otoño', 'reel/Ddq2uqLCswF'],
      ['naranja-hojas', 'Naranja con hojas doradas', 'reel/DeeFU4BColq'],
      ['francesa-otono', 'Francesa dorada de otoño', 'reel/DePit2mCLB6']
    ]
  },
  {
    id: 'navidad', nombre: 'Navidad', desde: [11, 15], hasta: [1, 6],
    nota: NOTA_EVENTO,
    adornos: ['gorro-noel', 'copo', 'copo', 'bola', 'copo', 'gorro-noel', 'bola', 'copo'],
    fotos: [
      ['arbol-dorado', 'Árbol dorado en relieve', 'p/DhGRo4qymxH'],
      ['renos-rojo', 'Renos y rojo con purpurina', 'p/DhN-2P5x251'],
      ['verde-gnomos', 'Verde con gnomos', 'reel/Dgf07zgtc0x'],
      ['rojo-copos', 'Rojo con copos de nieve', 'reel/Dght0BHiwpM'],
      ['francesa-navidad', 'Francesa roja con reno', 'reel/DhVKXENx3NV'],
      ['rojo-caramelo', 'Rojo con rayas de caramelo', 'p/Dg2pM-zik65']
    ]
  }
];

/* Eventos en fecha. Si coinciden dos, primero el que antes termina */
function eventosActivos(hoy) {
  const dia = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  const y = dia.getFullYear();
  const fecha = (f, año) => typeof f === 'function' ? f(año) : new Date(año, f[0] - 1, f[1]);
  return EVENTOS
    .map(ev => {
      const desde = fecha(ev.desde, y), hasta = fecha(ev.hasta, y);
      if (desde <= hasta) return { ev, hasta, activo: dia >= desde && dia <= hasta };
      /* pasa de un año a otro, como Navidad */
      return { ev, hasta: dia >= desde ? fecha(ev.hasta, y + 1) : hasta, activo: dia >= desde || dia <= hasta };
    })
    .filter(x => x.activo)
    .sort((a, b) => a.hasta - b.hasta)
    .map(x => x.ev);
}
