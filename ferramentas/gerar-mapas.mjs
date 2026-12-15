// Gera ../mapas.js: o desenho dos países e do litoral de cada prancha,
// já projetado e simplificado na escala dela. A página só pinta o que está pronto.
// Rodar de novo sempre que uma prancha nova entrar ou um enquadramento (box) mudar:
//   cd ferramentas && npm install && npm run mapas
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { geoMercator, geoPath, geoBounds, geoArea, geoCentroid } from 'd3-geo';
import { feature, mesh } from 'topojson-client';
import { presimplify, simplify, sphericalTriangleArea } from 'topojson-simplify';

const require = createRequire(import.meta.url);
const raiz = new URL('..', import.meta.url);
const html = readFileSync(new URL('index.html', raiz), 'utf8');
const bloco = html.split('// DADOS:inicio')[1]?.split('// DADOS:fim')[0];
if (!bloco) throw new Error('Não achei os marcadores DADOS:inicio / DADOS:fim no index.html');
const { S } = new Function(bloco.replace(/^.*\n/, '') + '\nreturn { S };')();

// Mesmas medidas da página.
const VW = 1000, VH = 780, IN = 30;
const TOL = 1;                                     // área mínima de um vértice, em px² da prancha
const isDetail = box => box[1][0] - box[0][0] < 6; // pranchas muito aproximadas usam o contorno 1:10m

const bases = {};
function base(hi){
  const k = hi ? '10m' : '50m';
  if (bases[k]) return bases[k];
  const topo = require(`world-atlas/countries-${k}.json`);
  const pre = presimplify(topo, sphericalTriangleArea);
  // Fora: Antártida e polígonos com o sentido invertido (cobririam o globo inteiro).
  const ok = feature(topo, topo.objects.countries).features.map(f =>
    geoCentroid(f)[1] > -60 && geoArea(f) < 2 * Math.PI ? geoBounds(f) : null);
  return (bases[k] = { pre, ok });
}

const saida = {};
for (const s of S){
  const chave = JSON.stringify(s.box);
  if (saida[chave]) continue;
  const proj = geoMercator().clipExtent([[-60, -60], [1060, 840]]);
  proj.fitExtent([[IN + 6, IN + 6], [VW - IN - 6, VH - IN - 6]],
    { type: 'MultiPoint', coordinates: [s.box[0], [s.box[1][0], s.box[0][1]], s.box[1], [s.box[0][0], s.box[1][1]]] });
  const path = geoPath(proj).digits(1);
  const { pre, ok } = base(isDetail(s.box));

  // Um vértice some quando o triângulo que ele forma fica menor que TOL px² nesta escala.
  const latC = (s.box[0][1] + s.box[1][1]) / 2 * Math.PI / 180;
  const k = proj.scale() / Math.cos(latC);
  const topo = simplify(pre, TOL / (k * k));

  const [vL, vT] = proj.invert([0, 0]), [vR, vB] = proj.invert([VW, VH]);
  const geoms = topo.objects.countries.geometries;
  const vis = geoms.filter((g, j) => {
    const b = ok[j]; if (!b) return false;
    const [[l, bo], [r, t]] = b;
    if (t < vB - 3 || bo > vT + 3) return false;
    return l > r ? (r >= vL - 3 || l <= vR + 3) : (r >= vL - 3 && l <= vR + 3);
  });
  const set = new Set(vis);
  const c = vis.map(g => [g.properties.name, path(feature(topo, g))]).filter(([, d]) => d);
  const coast = path(mesh(topo, topo.objects.countries, (a, b) => a === b && set.has(a))) || '';
  saida[chave] = { c, coast };
  const kb = (JSON.stringify(saida[chave]).length / 1024).toFixed(0);
  console.log(`${s.short.padEnd(34)} ${String(c.length).padStart(3)} países  ${kb.padStart(4)} KB`);
}

// Um .js comum (e não .json) para o atlas abrir também com dois cliques, fora de um servidor.
const txt = '// Gerado por ferramentas/gerar-mapas.mjs. Não editar à mão.\nwindow.MAPAS=' + JSON.stringify(saida) + ';\n';
writeFileSync(new URL('mapas.js', raiz), txt);
console.log(`\nmapas.js: ${Object.keys(saida).length} enquadramentos, ${(txt.length / 1024).toFixed(0)} KB`);
