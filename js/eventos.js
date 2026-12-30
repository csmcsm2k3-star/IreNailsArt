/* ═══════════════════════════════════════════
   Diseños por fechas señaladas.
   Cada evento sale solo entre "desde" y "hasta" (los dos días incluidos)
   y se repite todos los años. Si no tiene 6 fotos, no se enseña.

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

const EVENTOS = [
  {
    id: 'san-valentin', nombre: 'San Valentín', desde: [1, 20], hasta: [2, 14],
    nota: '', fotos: []
  },
  {
    id: 'carnaval', nombre: 'Carnaval',
    desde: desdeFecha(pascua, -61), hasta: desdeFecha(pascua, -47), /* martes de Carnaval */
    nota: '', fotos: []
  },
  {
    id: 'pascua', nombre: 'Pascua',
    desde: desdeFecha(pascua, -28), hasta: desdeFecha(pascua, 1), /* lunes de Pascua */
    nota: '', fotos: []
  },
  {
    id: 'dia-madre', nombre: 'Día de la Madre',
    desde: desdeFecha(diaMadre, -21), hasta: diaMadre,
    nota: '', fotos: []
  },
  {
    id: 'verano', nombre: 'Verano', desde: [6, 15], hasta: [8, 31],
    nota: '', fotos: []
  },
  {
    id: 'halloween', nombre: 'Otoño y Halloween', desde: [9, 22], hasta: [11, 2],
    nota: 'Calabazas, fantasmas y hojas de otoño pintados a mano por Irene, trazo a trazo. Elige uno de estos o trae tu idea y la adaptamos a tus uñas.',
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
    nota: 'Renos, copos y dorados pintados a mano por Irene, con relieves y brillos. Elige uno de estos o trae tu idea y la adaptamos a tus uñas.',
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

/* Eventos que toca enseñar en una fecha */
function eventosActivos(hoy) {
  const dia = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate());
  const fecha = (f, y) => typeof f === 'function' ? f(y) : new Date(y, f[0] - 1, f[1]);
  return EVENTOS.filter(ev => {
    const y = dia.getFullYear();
    const desde = fecha(ev.desde, y), hasta = fecha(ev.hasta, y);
    const enFecha = desde <= hasta ? dia >= desde && dia <= hasta
      : dia >= desde || dia <= hasta; /* pasa de un año a otro, como Navidad */
    return enFecha && ev.fotos.length === 6;
  });
}
