// Generates evenly spaced points that sit on land, used by the 3D globe.
// Run once: node scripts/gen-land.mjs  -> src/data/landPoints.json
import { readFileSync, writeFileSync } from 'node:fs'
import { feature } from 'topojson-client'
import { geoContains } from 'd3-geo'

const topo = JSON.parse(readFileSync(new URL('../node_modules/world-atlas/land-110m.json', import.meta.url)))
const land = feature(topo, topo.objects.land)
const countries = JSON.parse(readFileSync(new URL('../node_modules/world-atlas/countries-110m.json', import.meta.url)))
const india = feature(countries, countries.objects.countries).features.find((f) => f.id === '356')

const N = 16000
const golden = Math.PI * (3 - Math.sqrt(5))
const out = []
for (let i = 0; i < N; i++) {
  const y = 1 - (i / (N - 1)) * 2
  const theta = golden * i
  const lat = (Math.asin(y) * 180) / Math.PI
  const lng = ((((theta * 180) / Math.PI) % 360) + 540) % 360 - 180
  if (lat < -60) continue // skip Antarctica for a cleaner look
  if (geoContains(land, [lng, lat])) out.push([+lat.toFixed(2), +lng.toFixed(2), geoContains(india, [lng, lat]) ? 1 : 0])
}
writeFileSync(new URL('../src/data/landPoints.json', import.meta.url), JSON.stringify(out))
console.log('land points:', out.length)
