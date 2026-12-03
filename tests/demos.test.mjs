import test from 'node:test';
import assert from 'node:assert/strict';
import {demoCatalog,projectFromHost,allocateGoals,completeSale,saveLead,csvText} from '../lib/demos.mjs';
import {demoExperience,availableDemoTabs,demoTour,demoView} from '../lib/demo-experience.mjs';
import {demoLaunchHref,demoHref} from '../lib/demos.mjs';
test('eight unique demo hosts route only to known projects',()=>{assert.equal(demoCatalog.length,8);assert.equal(new Set(demoCatalog.map(d=>d.key)).size,8);assert.equal(projectFromHost('demo-orbit.realtanishqtiwari.in:3000'),'orbit-crm');assert.equal(projectFromHost('demo-orbit.realtanishqtiwari.in.attacker.test'),null);assert.equal(projectFromHost('realtanishqtiwari.in'),null);});
test('goal allocations never reuse the same pool',()=>{const plan=allocateGoals([{target:20000},{target:20000}],25000);assert.deepEqual(plan.map(g=>g.allocated),[20000,5000]);assert.equal(allocateGoals([{target:10}],-1)[0].allocated,0);});
test('billing combines repeated variants and never partially mutates stock on failure',()=>{const stock=[{id:'a',stock:3},{id:'b',stock:4}];assert.throws(()=>completeSale(stock,[{id:'a',quantity:2},{id:'a',quantity:2}]));assert.equal(stock[0].stock,3);assert.throws(()=>completeSale(stock,[{id:'b',quantity:0}]));assert.throws(()=>completeSale(stock,[]));assert.deepEqual(completeSale(stock,[{id:'a',quantity:1},{id:'a',quantity:1}]),[{id:'a',stock:1},{id:'b',stock:4}]);});
test('only a newly saved listing consumes a credit',()=>{const lead={id:'a'},first=saveLead([],lead,2),again=saveLead(first.saved,lead,first.credits);assert.equal(first.credits,1);assert.equal(again.credits,1);assert.equal(again.saved.length,1);assert.throws(()=>saveLead([],lead,0));});
test('sample CSV quotes delimiters and neutralizes spreadsheet formulas',()=>{assert.equal(csvText([['a,b','a"b','=SUM(1,2)']]),'"a,b","a""b","\'=SUM(1,2)"');});
test('every project role has an actionable walkthrough covering its available sections',()=>{
 for(const demo of demoCatalog){
  assert.ok(demoExperience(demo.id)?.workspace);
  for(const role of demo.roles){
   assert.ok(demoExperience(demo.id).actors[role]?.detail);
   const tabs=availableDemoTabs(demo.id,role),tour=demoTour(demo.id,role);
   assert.equal(tour[0].tab,tabs[0]);
   assert.deepEqual(new Set(tour.map(s=>s.tab)),new Set(tabs));
  }
 }
});
test('role switching and shared demo URLs cannot open unavailable sections',()=>{
 assert.deepEqual(demoView('orbit-crm','Member','Leads'),{role:'Member',tab:'Overview'});
 assert.deepEqual(demoView('sole-track','Staff','Purchases'),{role:'Staff',tab:'Overview'});
 assert.equal(demoView('orbit-crm','administrator','Leads').role,'');
 const url=new URL(demoLaunchHref('orbit-crm','Manager'),'https://example.test');
 assert.equal(url.searchParams.get('as'),'Manager');assert.equal(url.searchParams.get('view'),'Overview');
 assert.ok(!demoLaunchHref('orbit-crm','invalid&as=Owner').includes('?'));
});
test('a portfolio project without a demo does not generate a broken demo link',()=>{
 assert.equal(demoHref('school-ledger'),null);
 assert.equal(demoLaunchHref('school-ledger','Admin'),null);
 assert.ok(demoHref('sole-track'));
});
