import fs from 'node:fs';
import assert from 'node:assert/strict';
import {demoCatalog} from '../lib/demos.mjs';
import {demoExperience} from '../lib/demo-experience.mjs';
const home=fs.readFileSync('.next/server/app/index.html','utf8');
for(const demo of demoCatalog){
 const html=fs.readFileSync(`.next/server/app/demo/${demo.id}.html`,'utf8');
 assert.ok(html.includes(demo.name),`${demo.id}: named page`);
 const experience=demoExperience(demo.id);assert.ok(html.includes(experience.workspace),`${demo.id}: dedicated seeded scenario`);
 for(const role of demo.roles)assert.ok(html.includes(experience.actors[role].name),`${demo.id}: role persona`);
 assert.ok(html.includes('noindex'),`${demo.id}: search indexing disabled`);
 assert.ok(html.includes('No real payments'),`${demo.id}: sample-only notice`);
 assert.ok(home.includes(`/demo/${demo.id}`)||home.includes(`demo-${demo.key}.realtanishqtiwari.in`),`${demo.id}: portfolio demo CTA`);
 const study=fs.readFileSync(`.next/server/app/work/${demo.id}.html`,'utf8');
 assert.ok(study.includes('Explore demo'),`${demo.id}: case-study CTA`);
 assert.ok(study.replace(/<!--[\s\S]*?-->/g,'').includes('Try '+demo.name+' yourself.'),`${demo.id}: product-specific demo section`);
}
for(const file of fs.readdirSync('components/demos')){
 const source=fs.readFileSync(`components/demos/${file}`,'utf8');
 assert.ok(!/\bfetch\s*\(|XMLHttpRequest|sendBeacon|axios\./.test(source),`${file}: no production network calls`);
}
console.log('Demo delivery verified: 8 rendered sandbox routes, personas, seeded entry previews, product demo sections, noindex and no production API calls.');
