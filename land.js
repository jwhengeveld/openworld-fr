// Frankrijk: modulair landpakket. Wat elk veld doet staat in docs/LANDEN.md.
import { borden } from './borden.js';
import { kenteken } from './kenteken.js';
import { politie } from './politie.js';
import { ambulance } from './ambulance.js';
import { gevels } from './gevels.js';
import { snelwegen } from './snelwegen.js';
import { treinen, ov } from './treinen.js';
import { automix } from './automix.js';
import { modellen } from './modellen.js';

export default {
  id: 'fr',
  rijdt: 'rechts',
  borden,
  kenteken,
  politie,
  ambulance,
  gevels,
  snelwegen,
  treinen,
  ov,
  automix,
  modellen,
  lichten: { paal: '#8f9396', kast: '#17181a', schild: '#17181a' },
  naambord: { vlak: '#1f3f8f', letter: '#ffffff', rand: '#2c6e49', randDikte: 8 },
};
