"use client";
import {useEffect,useRef,useState} from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import {ArrowUpRight,RotateCcw,ChevronRight,Check,Menu,X,Play} from 'lucide-react';
import {demoCollectionHref} from '@/lib/demos.mjs';
import {availableDemoTabs,demoExperience,demoTour,demoView} from '@/lib/demo-experience.mjs';
import {trackEvent} from '@/lib/analytics.mjs';
import '@/app/demo/demos.css';
const loading=()=> <div className="demo-empty" role="status">Opening the sample workspace…</div>;
const modules={
 'data-scraper-system':dynamic(()=>import('./Diamond'),{loading}),
 'wealth-pilot':dynamic(()=>import('./Wealth'),{loading}),
 'sole-track':dynamic(()=>import('./Sole'),{loading}),
 'orbit-crm':dynamic(()=>import('./Orbit'),{loading}),
 'ecommerce-platform':dynamic(()=>import('./Store'),{loading}),
 'truly-grow':dynamic(()=>import('./Growth'),{loading}),
 instock:dynamic(()=>import('./Research'),{loading}),
 '2d-browser-game':dynamic(()=>import('./Game'),{loading}),
};
export default function DemoWorkspace({demo}){
 const [role,setRole]=useState(''),[tab,setTab]=useState(demo.tabs[0]);
 const [run,setRun]=useState(0),[step,setStep]=useState(0),[guide,setGuide]=useState(true);
 const [notice,setNotice]=useState(''),[menu,setMenu]=useState(false);
 const content=useRef(null),heading=useRef(null);
 const experience=demoExperience(demo.id),actor=experience.actors[role];
 const tabs=availableDemoTabs(demo.id,role),tour=demoTour(demo.id,role),current=tour[step]||tour[0];
 const Module=modules[demo.id];
 useEffect(()=>{
  trackEvent('demo_open',{project_id:demo.id});
  const restore=()=>{
   const query=new URL(window.location.href).searchParams;
   const view=demoView(demo.id,query.get('as'),query.get('view'));
   setRole(view.role);setTab(view.tab);setMenu(false);
   setStep(Math.max(0,demoTour(demo.id,view.role).findIndex(s=>s.tab===view.tab)));
  };
  restore();window.addEventListener('popstate',restore);
  return()=>window.removeEventListener('popstate',restore);
 },[demo.id]);
 useEffect(()=>{if(!notice)return;const timer=setTimeout(()=>setNotice(''),6000);return()=>clearTimeout(timer);},[notice]);
 useEffect(()=>{if(!menu)return;const escape=e=>{if(e.key==='Escape')setMenu(false);};window.addEventListener('keydown',escape);return()=>window.removeEventListener('keydown',escape);},[menu]);
 function saveView(nextRole,nextTab,replace=false){
  const url=new URL(window.location.href);url.searchParams.set('as',nextRole);url.searchParams.set('view',nextTab);
  window.history[replace?'replaceState':'pushState'](window.history.state,'',url);
 }
 function navigate(nextTab,{tourStep,focus=false}={}){
  if(!tabs.includes(nextTab))return;
  setTab(nextTab);setMenu(false);saveView(role,nextTab);
  setStep(tourStep??Math.max(0,tour.findIndex(s=>s.tab===nextTab)));
  if(focus)heading.current?.focus({preventScroll:true});
  content.current?.scrollIntoView({block:'start',behavior:'auto'});
 }
 function enter(nextRole){
  const first=availableDemoTabs(demo.id,nextRole)[0];setRole(nextRole);setTab(first);setStep(0);setGuide(!matchMedia('(max-width:767px)').matches);
  saveView(nextRole,first,true);setNotice(`Welcome to ${experience.workspace}. All records are fictional.`);
 }
 function changeRole(nextRole){
  const view=demoView(demo.id,nextRole,tab);setRole(view.role);setTab(view.tab);setMenu(false);
  setStep(Math.max(0,demoTour(demo.id,nextRole).findIndex(s=>s.tab===view.tab)));
  saveView(nextRole,view.tab);setNotice('Perspective changed. This visit’s sample changes are preserved.');
 }
 function reset(){
  setRun(x=>x+1);const first=tabs[0];setTab(first);setStep(0);setGuide(!matchMedia('(max-width:767px)').matches);setMenu(false);
  saveView(role,first,true);setNotice('Prepared sample records restored.');
 }
 function goToStep(index){const next=tour[index];if(next)navigate(next.tab,{tourStep:index});}
 return <main className={`demo-app demo-project-${demo.key}`} style={{'--demo-accent':demo.color}}>
  {!role?<div className="demo-entry">
   <Link href={demoCollectionHref()} className="demo-back">← All project demos</Link>
   <div className="demo-entry-grid">
    <section>
     <p className="demo-kicker">{demo.name} / LIVE INTERACTIVE DEMO</p>
     <h1>{demo.name}<span>{demo.tagline}</span></h1>
     <p>{experience.story}</p>
     <div className="demo-role-list">{demo.roles.map(r=>{
      const person=experience.actors[r];
      return <button key={r} onClick={()=>enter(r)}>
       <span><strong>{demo.roles.length>1?`See it as the ${r.toLowerCase()}`:'Step inside the demo'}</strong>
        <small className="demo-persona-name">{person.name} · {person.title}</small>
        <small>{person.detail}</small>
       </span><ArrowUpRight size={20} aria-hidden="true"/>
      </button>;
     })}</div>
     <div className="demo-entry-promises"><span><Check size={14} aria-hidden="true"/> No signup</span><span><Check size={14} aria-hidden="true"/> Prepared sample data</span><span><Check size={14} aria-hidden="true"/> Guided walkthrough</span></div>
     <p className="demo-disclaimer">Sample-data recreation of selected project workflows. Not a production account. No real payments, scraping, AI calls or messages. Changes reset on reload.</p>
    </section>
    <aside className="demo-entry-preview">
     <div className="demo-preview-chrome"><span><i/><i/><i/></span><small>{demo.name} / sample workspace</small></div>
     <div className="demo-preview-body">
      <p className="demo-kicker">{experience.workspace}</p><h2>{experience.welcome}</h2>
      <div className="demo-preview-stats">{experience.metrics.map(([label,value])=><div key={label}><small>{label}</small><strong>{value}</strong></div>)}</div>
      <div className="demo-preview-rows">{experience.rows.map(([name,value],i)=><div key={name}><span>0{i+1}</span><p><strong>{name}</strong><small>{value}</small></p><Check size={14} aria-hidden="true"/></div>)}</div>
      <div className="demo-entry-note"><Play size={14} aria-hidden="true"/> Preview of the prepared scenario. Choose a role to interact.</div>
     </div>
    </aside>
   </div>
  </div>:<>
   <div className="demo-banner"><span><i/> LIVE DEMO · FICTIONAL DATA</span><span>{experience.workspace}</span><button onClick={reset}><RotateCcw size={13} aria-hidden="true"/> Start over</button></div>
   {menu&&<button className="demo-menu-scrim" aria-label="Close demo navigation" onClick={()=>setMenu(false)}/>}
   <aside className={`demo-sidebar ${menu?'is-open':''}`}>
    <div className="demo-brand"><b>{demo.name.slice(0,1)}</b><span>{demo.name}<small>{demo.kind}</small></span><button className="demo-close-menu" aria-label="Close navigation" onClick={()=>setMenu(false)}><X size={20}/></button></div>
    <p className="demo-kicker">{experience.workspace}</p>
    <nav aria-label="Demo navigation">{tabs.map((t,i)=><button aria-current={tab===t?'page':undefined} key={t} onClick={()=>navigate(t,{focus:true})}><span>{String(i+1).padStart(2,'0')}</span>{t}<ChevronRight size={14} aria-hidden="true"/></button>)}</nav>
    <div className="demo-sidebar-bottom">
     <div className="demo-active-persona"><span>{actor.name.split(' ').map(n=>n[0]).slice(0,2).join('')}</span><p><strong>{actor.name}</strong><small>{actor.title}</small></p></div>
     <button onClick={()=>{goToStep(0);setGuide(true);}}>Restart walkthrough</button>
     <a href="https://realtanishqtiwari.in/#projects">Back to portfolio <ArrowUpRight size={15} aria-hidden="true"/></a><Link href={demoCollectionHref()}>All project demos ↗</Link>
    </div>
   </aside>
   <div className="demo-main">
    <header className="demo-topbar"><button className="demo-menu-button" aria-label="Open navigation" aria-expanded={menu} onClick={()=>setMenu(true)}><Menu size={20}/></button><p>{demo.name}<span>/</span><strong>{tab}</strong></p>
     <label className="demo-role-switch"><span>See it as</span><select aria-label="Demo role" value={role} onChange={e=>changeRole(e.target.value)}>{demo.roles.map(r=><option key={r}>{r}</option>)}</select></label>
    </header>
    <div className="demo-content" ref={content}>
     <div className="demo-page-heading"><div><p className="demo-kicker">{experience.workspace}</p><h1 ref={heading} tabIndex={-1}>{tab===demo.tabs[0]?experience.welcome:tab}</h1></div><span className="demo-visit">{actor.name} · {role}</span></div>
     <Module key={run} tab={tab} setTab={navigate} role={role} notify={setNotice}/>
    </div>
   </div>
   <section className="demo-tour" aria-label="Interactive demo guide">
    <button className="demo-tour-toggle" aria-expanded={guide} aria-controls="demo-guide-content" onClick={()=>setGuide(x=>!x)}>YOUR DEMO GUIDE <span>{guide?'−':'+'}</span></button>
    {guide&&<div id="demo-guide-content">
     <div className="demo-guide-persona"><small>{experience.workspace}</small><strong>You are {actor.name}</strong></div>
     <div className="demo-guide-step"><span>0{step+1} / {current.tab}</span><h2>{current.title}</h2><p>{current.body}</p></div>
     <div className="demo-tour-progress" aria-label="Walkthrough steps">{tour.map((s,i)=><button key={s.tab} aria-label={`Step ${i+1}: ${s.title}`} aria-current={step===i?'step':undefined} onClick={()=>goToStep(i)}><span/></button>)}</div>
     <div className="demo-tour-actions"><button disabled={step===0} onClick={()=>goToStep(step-1)}>Back</button><small>{step+1} of {tour.length}</small><button onClick={()=>step===tour.length-1?setGuide(false):goToStep(step+1)}>{step===tour.length-1?'Explore freely':'Next'} <ChevronRight size={14} aria-hidden="true"/></button></div>
     {demo.roles.length>1&&<div className="demo-guide-roles"><span>See it as</span>{demo.roles.map(r=><button aria-pressed={r===role} key={r} onClick={()=>changeRole(r)}>{r}</button>)}</div>}
     <p className="demo-guide-footer">Nothing leaves this sample workspace. Reload or Start over restores the scenario.</p>
    </div>}
   </section>
  </>}
  <div className="demo-notice" role="status" aria-live="polite">{notice}</div>
 </main>;
}
