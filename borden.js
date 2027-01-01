// Franse verkeersborden (Code de la route).
function teken(g, k, { tri, rr, tx, bike, vlak, BL, RD }) {
  const kader = (y, h) => {
    rr(6, y, 244, h, 10, '#111');
    rr(10, y + 4, 236, h - 8, 7, '#fff');
  };
  switch (k) {
    case 'd1': // carrefour à sens giratoire
      tri(118, true, RD);
      tri(78, true, '#fff');
      g.strokeStyle = '#111'; g.lineWidth = 11;
      for (let i = 0; i < 3; i++) {
        const a = i * 2.094;
        g.beginPath(); g.arc(128, 140, 27, a + 0.45, a + 1.9); g.stroke();
        g.save(); g.translate(128 + Math.cos(a + 0.4) * 27, 140 + Math.sin(a + 0.4) * 27);
        g.rotate(a + 0.4 - Math.PI / 2); vlak('#111', [17, 0], [-3, -14], [-3, 14]); g.restore();
      }
      return true;
    case 'c3': // sens unique
      rr(18, 56, 220, 144, 10, '#fff'); rr(24, 62, 208, 132, 8, BL);
      vlak('#fff', [128, 78], [166, 118], [144, 118], [144, 180], [112, 180], [112, 118], [90, 118]);
      return true;
    case 'ob54':
      kader(74, 108); tx('SAUF', 132, 46, '#111', 800, 78); bike(184, 128, 0.84, '#111');
      return true;
  }
}
export const borden = { teken };
