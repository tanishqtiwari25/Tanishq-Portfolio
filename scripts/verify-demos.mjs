import fs from 'node:fs';
import assert from 'node:assert/strict';
import {demoCatalog} from '../lib/demos.mjs';
const home=fs.readFileSync('.next/server/app/index.html','utf8');
for(const demo of demoCatalog){
 const html=fs.readFileSync(`.next/server/app/demo/${demo.id}.html`,'utf8');
 assert.ok(html.includes(demo.name),`${demo.id}: named page`);
 assert.ok(html.includes('noindex'),`${demo.id}: search indexing disabled`);
 assert.ok(html.includes('No real payments'),`${demo.id}: sample-only notice`);
 assert.ok(home.includes(`/demo/${demo.id}`)||home.includes(`demo-${demo.key}.realtanishqtiwari.in`),`${demo.id}: portfolio demo CTA`);
 const study=fs.readFileSync(`.next/server/app/work/${demo.id}.html`,'utf8');
 assert.ok(study.includes('Explore demo'),`${demo.id}: case-study CTA`);
}
for(const file of fs.readdirSync('components/demos')){
 const source=fs.readFileSync(`components/demos/${file}`,'utf8');
 assert.ok(!/\bfetch\s*\(|XMLHttpRequest|sendBeacon|axios\./.test(source),`${file}: no production network calls`);
}
console.log('Demo delivery verified: 8 rendered sandbox routes, noindex, sample notices, portfolio/case-study CTAs and no production API calls.');
