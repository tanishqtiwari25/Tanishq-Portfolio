import {demoFor} from './demos.mjs';

const experiences={
 'data-scraper-system':{
  workspace:'Oakline Research',welcome:'Make your next search a useful one.',story:'A small research team is finding businesses for its next campaign. Eight fictional listings, a saved shortlist and a sample credit balance are ready to explore.',
  actors:{Researcher:{name:'Aarav Shah',title:'Business researcher',detail:'Discover businesses, save a shortlist and export results.'}},
  metrics:[['Listings','8'],['Saved','2'],['Credits','38']],rows:[['Cedar Dental clinic','Kanpur · saved'],['Maple Dental clinic','Kanpur · saved'],['Juniper Dental clinic','Kanpur · new']],
  steps:[{tab:'Discover',title:'Start with the right businesses',body:'Eight illustrative listings are already loaded. Change the city or category, then load another sample search.'},{tab:'Saved leads',title:'Keep the promising conversations',body:'Inspect the prepared shortlist. Save a new business from Discover, return here and export your selection.'},{tab:'Credits',title:'Charge once, keep the record',body:'Only a newly saved listing uses a demo credit. Saving the same business again and exporting do not use another credit.'}]
 },
 'wealth-pilot':{
  workspace:'Aditi’s personal workspace',welcome:'Your money, with a little more clarity.',story:'Meet Aditi, a fictional professional balancing everyday expenses, a laptop upgrade and a weekend away. Her sample transactions and savings plan are already in place.',
  actors:{'Personal workspace':{name:'Aditi Rao',title:'Personal workspace',detail:'Record an expense, reorder goals and reserve savings pockets.'}},
  metrics:[['Balance','₹1,21,000'],['Goal pool','₹87,000'],['Goals','2']],rows:[['Monthly income','+ ₹65,000'],['Rent & utilities','− ₹18,000'],['Annual subscriptions','₹4,000 reserved']],
  steps:[{tab:'Overview',title:'See the whole picture',body:'See the sample account balance, protected reserve and flexible goal pool. Try Hide amounts for a more private view.'},{tab:'Transactions',title:'Record a real interaction with sample money',body:'Add the prepared coffee expense. The journal, balance and shared goal pool update together.'},{tab:'Goals',title:'Give the important things priority',body:'Move a goal up the plan or add another. The same pool is allocated once, in priority order.'},{tab:'Pockets',title:'Set money aside without adding income',body:'Reserve a new pocket, or release the subscriptions pocket. The account balance stays the same; the flexible pool changes.'}]
 },
 'truly-grow':{
  workspace:'Your next business chapter',welcome:'Turn a vague idea into a useful brief.',story:'Explore a sample digital studio, choose the work your business needs and build an illustrative scope. A prepared enquiry shows how the brief comes together.',
  actors:{Visitor:{name:'Guest founder',title:'Business visitor',detail:'Explore services, build a scope and save a sample enquiry.'}},
  metrics:[['Services','3'],['Sample scope','₹50,000'],['Timeline','3 weeks']],rows:[['Website + search visibility','Prepared enquiry'],['Focused scope','Website & SEO'],['Delivery approach','Discover → build → review']],
  steps:[{tab:'Studio',title:'Get a feel for the studio',body:'Explore the positioning and the discovery, delivery and review process.'},{tab:'Services',title:'Choose a meaningful next step',body:'Compare the three sample services. Add one to the project planner.'},{tab:'Plan builder',title:'Shape a project, before a proposal',body:'Change services and scope to see the sample estimate update. Save a brief without providing contact details.'},{tab:'Enquiries',title:'See the brief come together',body:'Open the prepared enquiry and the one you just saved. Nothing is emailed or booked.'}]
 },
 'ecommerce-platform':{
  workspace:'The Pickk sample collection',welcome:'Find something for your everyday.',story:'Six illustrated everyday products, a prepared basket and a sample order make this shop ready to try. Search, compare and complete a simulated checkout.',
  actors:{Shopper:{name:'Guest shopper',title:'Sample shopping visit',detail:'Explore products, change a basket and place a simulated order.'}},
  metrics:[['Products','6'],['Basket','1 item'],['Sample orders','1']],rows:[['Studio headphones','₹3,490 · in basket'],['Everyday backpack','₹1,890'],['PICKK-1','Prepared sample order']],
  steps:[{tab:'Collection',title:'Find your everyday favourite',body:'Search by name, filter by category or sort by price. Add an illustrated product to the sample basket.'},{tab:'Cart',title:'Make the basket your own',body:'The prepared headphones are ready to inspect. Change quantities, remove items and compare delivery options.'},{tab:'Orders',title:'Close the loop',body:'See the prepared order and any simulated order you place. There is no payment, shipping or personal-data form.'}]
 },
 '2d-browser-game':{
  workspace:'Skybound flight deck',welcome:'Ready for one more flight?',story:'A standalone arcade demo: a small bird, moving gates and an instant restart. You can play with the keyboard or the on-screen Flap button.',
  actors:{Player:{name:'Guest pilot',title:'Arcade session',detail:'Play a round, pause when needed and try to beat your own visit score.'}},
  metrics:[['Score','0'],['Input','Space / ↑'],['Mode','Playable']],rows:[['Start flight','A fresh round'],['Flap','Space, ↑ or button'],['Pause & restart','You set the pace']],
  steps:[{tab:'Play',title:'Find your first opening',body:'Start the flight. Focus the game area and use Space or Arrow Up, or tap the Flap button. Pause is always available.'},{tab:'How to play',title:'A rhythm, not a race',body:'Read the controls and collision rules. Your best score lasts for this visit, then resets on reload.'}]
 },
 'sole-track':{
  workspace:'Cedar Footwear · Sample shop',welcome:'A clear counter. A better day.',story:'Step behind the counter at a fictional footwear shop. Size and colour variants, a purchase receipt and an invoice are ready, so you can try the full stock-to-bill workflow.',
  actors:{Owner:{name:'Ananya Mehta',title:'Shop owner',detail:'Manage stock, receive purchases, create bills and review invoices.'},Staff:{name:'Rahul Verma',title:'Counter staff',detail:'Check variants, make a bill and preview invoice sharing.'}},
  metrics:[['Pairs','42'],['Variants','6'],['Sample invoice','1']],rows:[['Stride Runner · Cloud','Size 8 · 12 pairs'],['Everyday Classic · Black','Size 7 · low stock'],['DEMO-001','₹3,480 · sample invoice']],
  steps:[{tab:'Overview',title:'Open the shop with a clear picture',body:'Review remaining pairs, low-stock variants and the prepared invoice total.'},{tab:'Inventory',title:'Find the exact pair',body:'Search an article, size or colour. Unsorted pairs remain explicit rather than being assigned a guessed size.'},{tab:'Purchases',title:'Receive a sample purchase',body:'Choose a variant and receive a quantity. Inventory and purchase receipts update together. No slip-reading service is connected.',roles:['Owner']},{tab:'New bill',title:'Turn the pair into a bill',body:'Add a known size and quantity, then save the sample invoice. Stock deducts from the selected variants.'},{tab:'Invoices',title:'Finish with a clear invoice',body:'Open the prepared invoice or the one you created. Preview its WhatsApp message without sending anything.'}]
 },
 'orbit-crm':{
  workspace:'Cedar Studio · Sample team',welcome:'See the work. Know the next step.',story:'A fictional four-person studio has leads to move, assignments to finish and one overdue deadline. Choose a perspective and explore the same sample team.',
  actors:{Owner:{name:'Aarav Suri',title:'Studio founder',detail:'Explore the pipeline, assign work and review the whole sample team.'},Manager:{name:'Zoe Ellis',title:'Account manager',detail:'Move leads, manage assignments and inspect the team room.'},Member:{name:'Maya Kapoor',title:'Product designer',detail:'See Maya’s assignments and complete her work, with no lead-management view.'}},
  metrics:[['Teammates','4'],['Assignments','3'],['Pipeline leads','3']],rows:[['Maya Kapoor','Design review · assigned'],['Arjun Mehta','Reporting view · assigned'],['Zoe Ellis','Client proposal · overdue']],
  steps:[{tab:'Overview',title:'A shared view of the day',body:'Review sample assignments and the overdue task. Use the perspective selector to see how the interface changes.'},{tab:'Leads',title:'Keep the next conversation moving',body:'Move a prepared lead between stages or add a fictional company to the pipeline.',roles:['Owner','Manager']},{tab:'Assignments',title:'Give the next step a clear owner',body:'Review tasks, deadlines and completion. Owners and managers can assign work; a member sees only Maya’s assignments.'},{tab:'Team room',title:'See assignments around one table',body:'Select a teammate. Completing an assignment stops its work indicator. The animation represents the assignment period, not real employee monitoring.'}]
 },
 instock:{
  workspace:'The InStock sample research desk',welcome:'Make room for a second question.',story:'Three fictional companies, prepared reports and a saved research snapshot let you explore the analysis workflow. There are no live quotes or investment recommendations.',
  actors:{Analyst:{name:'Kiran Shah',title:'Research guest',detail:'Compare prepared evidence, change the research lens and save a watchlist snapshot.'}},
  metrics:[['Companies','3'],['Prepared brief','1'],['Watchlist','1']],rows:[['Cedar Systems','Balanced sample brief'],['Northstar Manufacturing','Saved for review'],['Evidence sources','Fictional report fixtures']],
  steps:[{tab:'Research',title:'Start with evidence, not certainty',body:'Cedar Systems has a prepared brief. Change the fictional company and research lens to compare a different scenario.'},{tab:'Watchlist',title:'Keep the questions worth revisiting',body:'Inspect the saved Northstar snapshot, then save a brief from Research. Nothing here is a live quote or a buy/sell instruction.'},{tab:'Methodology',title:'Know what a signal cannot tell you',body:'Review the limitations. This demo does not retrieve markets, execute an LLM or train a prediction model.'}]
 }
};

export const demoExperience=id=>experiences[id];
export function availableDemoTabs(id,role){const demo=demoFor(id);if(!demo)return [];return demo.tabs.filter(tab=>!(id==='sole-track'&&role==='Staff'&&tab==='Purchases')&&!(id==='orbit-crm'&&role==='Member'&&tab==='Leads'));}
export function demoTour(id,role){const tabs=availableDemoTabs(id,role);return (experiences[id]?.steps||[]).filter(step=>tabs.includes(step.tab)&&(!step.roles||step.roles.includes(role)));}
export function demoView(id,role,tab){const demo=demoFor(id),validRole=demo?.roles.includes(role)?role:'';const tabs=availableDemoTabs(id,validRole);return {role:validRole,tab:tabs.includes(tab)?tab:tabs[0]||''};}
