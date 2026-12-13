// Builds public/x/geo.json from Natural Earth (world-atlas). Run: npm run build:geo
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { feature } from 'topojson-client';
const require = createRequire(import.meta.url);
const topo = JSON.parse(fs.readFileSync(require.resolve('world-atlas/countries-110m.json'), 'utf8'));
const fc = feature(topo, topo.objects.countries);
const EU = ['Albania','Austria','Belarus','Belgium','Bosnia and Herz.','Bulgaria','Croatia','Czechia','Denmark','Estonia','Finland','France','Germany','Greece','Hungary','Iceland','Ireland','Italy','Kosovo','Latvia','Lithuania','Luxembourg','Moldova','Montenegro','N. Macedonia','Netherlands','Norway','Poland','Portugal','Romania','Serbia','Slovakia','Slovenia','Spain','Sweden','Switzerland','Ukraine','United Kingdom'];
const r = (n) => Math.round(n * 20) / 20;
const rings = [];
for (const f of fc.features) {
  const name = f.properties.name; const g = f.geometry; if (!g) continue;
  const tag = name === 'Nigeria' ? 'n' : name === 'South Africa' ? 's' : EU.includes(name) ? 'e' : 'x';
  const polys = g.type === 'Polygon' ? [g.coordinates] : g.coordinates;
  for (const poly of polys) rings.push({ t: tag, r: poly[0].map(([x, y]) => [r(x), r(y)]) });
}
fs.mkdirSync('public/x', { recursive: true });
fs.writeFileSync('public/x/geo.json', JSON.stringify(rings));
console.log('rings', rings.length, (fs.statSync('public/x/geo.json').size / 1024).toFixed(0) + ' KB');
