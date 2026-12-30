// Frankrijk: borden met 'sauf', kentekens met twee blauwe stroken, en blauwe straatnaamborden met een groene rand. Wat elk veld doet staat in docs/LANDEN.md.

/** tekent bord k; geeft niets terug als het bord hetzelfde is als in de rest van de wereld. Zelf getekend naar de officiële vorm */
function teken(g, k, { tri, rr, tx, bike, vlak, RD }) {
  const kader = (y, h) => {
    rr(6, y, 244, h, 10, '#111');
    rr(10, y + 4, 236, h - 8, 7, '#fff');
  };
  switch (k) {
    case 'd1': // carrefour à sens giratoire
      tri(118, true, RD);
      tri(78, true, '#fff');
      g.strokeStyle = '#111';
      g.lineWidth = 11;
      for (let i = 0; i < 3; i++) {
        const a = i * 2.094;
        g.beginPath();
        g.arc(128, 140, 27, a + 0.45, a + 1.9);
        g.stroke();
        g.save();
        g.translate(128 + Math.cos(a + 0.4) * 27, 140 + Math.sin(a + 0.4) * 27);
        g.rotate(a + 0.4 - Math.PI / 2);
        vlak('#111', [17, 0], [-3, -14], [-3, 14]);
        g.restore();
      }
      return true;
    case 'ob54':
      kader(74, 108);
      tx('SAUF', 132, 46, '#111', 800, 78);
      bike(184, 128, 0.84, '#111');
      return true;
  }
}

export default {
  id: 'fr',
  rijdt: 'rechts',
  borden: { teken },
  kenteken: { vlak: '#f3f3f0', letter: '#101010', strook: 'F', strookRechts: true, patronen: ['LL-DDD-LL'] },
  lichten: { paal: '#8f9396', kast: '#17181a', schild: '#17181a' },
  naambord: { vlak: '#1f3f8f', letter: '#ffffff', rand: '#2c6e49', randDikte: 8 },
  politie: { lak: '#f4f5f6', baan: '#1d3f94', woord: 'POLICE', letter: '#1d3f94' },
  ambulance: { lak: '#f4f5f6', woord: 'AMBULANCE', letter: '#1d3f94', band: '#1d3f94', nummer: '15' },
};
