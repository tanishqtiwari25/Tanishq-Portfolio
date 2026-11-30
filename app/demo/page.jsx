import Link from 'next/link';
import {demoCatalog,demoHref} from '@/lib/demos.mjs';
import './demos.css';
export const metadata={title:'Project demo collection',robots:{index:false,follow:false},alternates:{canonical:null}};
export default function DemoIndex(){return <main className="demo-hub"><Link href="/#projects">← Portfolio</Link><p className="demo-kicker">THE INTERACTIVE COLLECTION</p><h1>Get a feel for the work.</h1><p>Eight independent sample-data sandboxes. No signup. No real payments or messages. Reload to start fresh.</p><div className="demo-hub-grid">{demoCatalog.map((d,i)=><Link key={d.id} href={demoHref(d.id)} style={{'--demo-accent':d.color}}><span>0{i+1} / {d.kind}</span><h2>{d.name}</h2><p>{d.tagline}</p><strong>Explore demo ↗</strong></Link>)}</div></main>;}
