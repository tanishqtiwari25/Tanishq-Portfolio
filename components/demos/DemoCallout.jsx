import Link from 'next/link';
import {demoFor,demoHref,demoLaunchHref} from '@/lib/demos.mjs';
import {demoExperience} from '@/lib/demo-experience.mjs';
export default function DemoCallout({projectId}){
 const demo=demoFor(projectId),experience=demoExperience(projectId);if(!demo||!experience)return null;
 return <section className="project-demo-callout" aria-label={`${demo.name} interactive demo`}>
  <p className="project-demo-eyebrow">STEP INSIDE THE PRODUCT</p>
  <h2>Try {demo.name} yourself.</h2><p>{experience.story}</p>
  <Link className="project-demo-launch" href={demoHref(projectId)} target="_blank" rel="noopener noreferrer">Open interactive demo ↗</Link>
  <small>No signup · Fictional sample data · Changes reset on reload</small>
  {demo.roles.length>1&&<div className="project-demo-perspectives">{demo.roles.map(role=><Link key={role} href={demoLaunchHref(projectId,role)} target="_blank" rel="noopener noreferrer"><strong>See it as the {role.toLowerCase()} ↗</strong><span>{experience.actors[role].detail}</span></Link>)}</div>}
 </section>;
}
