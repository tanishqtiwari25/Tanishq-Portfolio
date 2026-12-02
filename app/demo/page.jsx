import Link from 'next/link';
import {demoCatalog,demoHref} from '@/lib/demos.mjs';
import {demoExperience} from '@/lib/demo-experience.mjs';
import './demos.css';
export const metadata={title:'Project demo collection',robots:{index:false,follow:false},alternates:{canonical:null}};
export default function DemoIndex(){return <main className="demo-hub">
 <Link href="/#projects">← Portfolio</Link>
 <p className="demo-kicker">EIGHT PRODUCTS. EIGHT WAYS TO EXPLORE.</p>
 <h1>Step inside the work.</h1>
 <p>Choose a project. Meet its fictional workspace, follow a short tour, then try the workflows yourself. No signup or production account needed.</p>
 <div className="demo-hub-grid">{demoCatalog.map((d,i)=>{const experience=demoExperience(d.id);return <article key={d.id} style={{'--demo-accent':d.color}}>
  <span>0{i+1} / {d.kind}</span><h2>{d.name}</h2><p>{d.tagline}</p>
  <div className="demo-hub-scenario"><small>YOUR SAMPLE WORKSPACE</small><strong>{experience.workspace}</strong></div>
  <div className="demo-hub-flow">{d.tabs.map(tab=><small key={tab}>{tab}</small>)}</div>
  <div className="demo-hub-actions"><Link className="demo-hub-open" href={demoHref(d.id)}>Try the demo ↗</Link><Link href={`/work/${d.id}`}>Read case study</Link></div>
 </article>;})}</div>
 <p className="demo-hub-disclosure">These are independent sample-data recreations of selected workflows. No real payments, scraping, AI calls or messages. Reset or reload starts fresh.</p>
 </main>;}
