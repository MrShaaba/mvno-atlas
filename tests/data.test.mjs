import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const data=JSON.parse(await readFile(new URL('../public/data/countries.json',import.meta.url),'utf8'));
const boundaries=JSON.parse(await readFile(new URL('../public/data/boundaries.geojson',import.meta.url),'utf8'));
test('snapshot excludes aggregates and preserves missing values and units',()=>{
 assert(data.countries.length>150);assert.equal(new Set(data.countries.map(c=>c.iso3)).size,data.countries.length);
 for(const c of data.countries){assert.notEqual(c.region,'Aggregates');for(const [key,m] of Object.entries(c.metrics)){if(m.value===null){assert.equal(m.year,null);continue;}assert(Number.isFinite(m.value)&&m.value>=0,`${c.iso3} ${key}`);assert(m.year>=2016&&m.year<=2025);if(key==='internet')assert(m.value<=100);}}
 assert(data.countries.some(c=>c.metrics.mobile.value>100),'SIM subscriptions can exceed 100 per 100 people');
 assert(data.countries.some(c=>c.metrics.internet.value===null),'Missing data is retained');
});
test('every map join resolves or explicitly remains unknown, with source provenance',()=>{
 const codes=new Set(data.countries.map(c=>c.iso3));for(const feature of boundaries.features)assert(feature.properties.iso3===null||codes.has(feature.properties.iso3));
 assert(boundaries.features.some(f=>f.properties.iso3===null));
 for(const source of data.sources){assert(source.url.startsWith('https://'));assert.match(source.sha256,/^[a-f0-9]{64}$/);}
});
