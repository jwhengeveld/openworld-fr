// Landpakket Frankrijk: bronnen die OpenStreetMap aanvullen. Vorm (zonder invoer uit de engine):
// bronnen = [{ id, naam, licentie, gebied: [zuid, west, noord, oost] of null (hele land), soort: 'gebouwen' | 'bomen', haal(kader, hulp) }];
// gebouwen: [{ lat, lon (zwaartepunt), hoogte?, verdiepingen?, dakvorm?, kleur?, ring?: [[lon, lat]] }], bomen: [{ lat, lon, hoogte?, soort? }]; hulp.json(adres) haalt JSON op.
const WFS =
  'https://data.geopf.fr/wfs/ows?SERVICE=WFS&VERSION=2.0.0&REQUEST=GetFeature&TYPENAMES=BDTOPO_V3:batiment&OUTPUTFORMAT=application/json&COUNT=5000&PROPERTYNAME=geometrie,hauteur,nombre_d_etages,construction_legere';
const gebouw = ({ geometry: g, properties: p }) => {
  const ring = (g.type === 'MultiPolygon' ? g.coordinates[0][0] : g.coordinates[0]).slice(0, -1).map(q => [q[0], q[1]]),
    som = i => ring.reduce((s, q) => s + q[i], 0) / ring.length;
  return { lat: som(1), lon: som(0), hoogte: p.hauteur, verdiepingen: p.nombre_d_etages, ring };
};
export const bronnen = [
  {
    id: 'bdtopo',
    naam: 'BD TOPO',
    licentie: 'Gebouwen: IGN, BD TOPO (Licence Ouverte 2.0)',
    gebied: null,
    soort: 'gebouwen',
    async haal([z, w, n, o], hulp) {
      const L = [];
      for (let van = 0; van < 15000; van += 5000) {
        const F = (await hulp.json(`${WFS}&STARTINDEX=${van}&BBOX=${z},${w},${n},${o},urn:ogc:def:crs:EPSG::4326`))
          .features;
        L.push(...F.filter(f => f.geometry && !f.properties.construction_legere).map(gebouw));
        if (F.length < 5000) break;
      }
      return L;
    },
  },
];
