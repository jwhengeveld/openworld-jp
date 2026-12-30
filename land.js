// Japan: links rijden, borden met Japanse tekst, blauwe cijfers op de snelheidsborden, en lichtgrijze verkeerslichten aan een arm. Wat elk veld doet staat in docs/LANDEN.md.

/** tekent bord k; geeft niets terug als het bord hetzelfde is als in de rest van de wereld. Zelf getekend naar de officiële vorm */
function teken(g, k, { circ, rr, tri, tx, man, bike, vlak, BL, RD }) {
  const kader = (y, h) => {
    rr(6, y, 244, h, 10, '#111');
    rr(10, y + 4, 236, h - 8, 7, '#fff');
  };
  const snel = n => {
      circ(120, RD);
      circ(94, '#fff');
      tx(n, 140, 122, BL);
    },
    ruit = () => {
      vlak('#111', [128, 2], [254, 128], [128, 254], [2, 128]);
      vlak('#f7b500', [128, 12], [244, 128], [128, 244], [12, 128]);
    };
  switch (k) {
    case 'a30':
      return (snel('30'), true);
    case 'a50':
    case 'b1':
      return (snel('40'), true);
    case 'b7': // stoppen
      tri(118, false, '#fff');
      tri(108, false, RD);
      tx('止まれ', 98, 46, '#fff');
      return true;
    case 'b6': // langzaam
      tri(112, false, RD);
      tri(76, false, '#fff');
      tx('徐行', 104, 46, BL);
      return true;
    case 'c3':
      rr(4, 80, 248, 96, 6, '#fff');
      rr(8, 84, 240, 88, 4, BL);
      vlak('#fff', [236, 128], [186, 94], [186, 114], [24, 114], [24, 142], [186, 142], [186, 162]);
      return true;
    case 'g7':
      circ(120, '#fff');
      circ(115, BL);
      man(128, 134, 1.2);
      return true;
    case 'g12':
      circ(120, '#fff');
      circ(115, BL);
      man(128, 78, 0.8);
      bike(128, 174, 1.15);
      return true;
    case 'l2': // oversteekplaats: een blauw huisje
      vlak('#fff', [128, 8], [246, 104], [246, 240], [10, 240], [10, 104]);
      vlak(BL, [128, 16], [240, 107], [240, 234], [16, 234], [16, 107]);
      man(128, 142, 0.95);
      for (let i = 0; i < 6; i++) rr(38 + i * 31, 206, 20, 12, 0, '#fff');
      return true;
    case 'j8':
      ruit();
      vlak('#111', [116, 62], [140, 62], [140, 194], [116, 194]);
      vlak('#111', [62, 116], [194, 116], [194, 140], [62, 140]);
      return true;
    case 'zone30':
    case 'z30e':
      rr(30, 4, 196, 248, 10, '#0b7a3e');
      rr(36, 10, 184, 236, 6, '#fff');
      tx('ゾーン', 60, 52, '#0b7a3e');
      tx('30', 160, 130, '#0b7a3e');
      return true;
    case 'ob54':
      kader(74, 108);
      tx('自転車を', 108, 44, '#111');
      tx('除く', 152, 44, '#111');
      return true;
  }
}

export default {
  id: 'jp',
  rijdt: 'links',
  borden: { teken },
  kenteken: { maat: 'kort', vlak: '#f1f1ee', letter: '#0c5a34', patronen: ['DD-DD'] },
  lichten: { paal: '#b4b8ba', kast: '#c6cacc', arm: 3.5 },
  naambord: { vlak: '#1c4f9c', letter: '#ffffff', rand: '#ffffff' },
  politie: { lak: '#f4f5f6', onder: '#121316', woord: 'POLICE', letter: '#121316' },
  ambulance: { lak: '#f4f5f6', woord: '救急車', letter: '#d3121e', band: '#d3121e', nummer: '119' },
};
