"use client";
import {useEffect,useState} from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import {ArrowUpRight,RotateCcw,ChevronRight,Check,Menu,X} from 'lucide-react';
import {demoCollectionHref} from '@/lib/demos.mjs';
import {trackEvent} from '@/lib/analytics.mjs';
import '@/app/demo/demos.css';
const loading=()=> <div className="demo-empty" role="status">Opening the sample workspace…</div>;
const Diamond=dynamic(()=>import('./Diamond'),{loading});
const Wealth=dynamic(()=>import('./Wealth'),{loading});
const Sole=dynamic(()=>import('./Sole'),{loading});
const Orbit=dynamic(()=>import('./Orbit'),{loading});
const Store=dynamic(()=>import('./Store'),{loading});
const Growth=dynamic(()=>import('./Growth'),{loading});
const Research=dynamic(()=>import('./Research'),{loading});
const Game=dynamic(()=>import('./Game'),{loading});
const modules={'data-scraper-system':Diamond,'wealth-pilot':Wealth,'sole-track':Sole,'orbit-crm':Orbit,'ecommerce-platform':Store,'truly-grow':Growth,instock:Research,'2d-browser-game':Game};
export default function DemoWorkspace({demo}){
 const [role,setRole]=useState(''),[tab,setTab]=useState(demo.tabs[0]),[run,setRun]=useState(0),[step,setStep]=useState(0),[guide,setGuide]=useState(true),[notice,setNotice]=useState(''),[menu,setMenu]=useState(false);
 useEffect(()=>{trackEvent('demo_open',{project_id:demo.id});},[demo.id]);
 useEffect(()=>{if(!notice)return;const timer=setTimeout(()=>setNotice(''),6000);return()=>clearTimeout(timer);},[notice]);
 const Module=modules[demo.id];
 const tabs=demo.id==='sole-track'&&role==='Staff'?demo.tabs.filter(t=>t!=='Purchases'):demo.id==='orbit-crm'&&role==='Member'?demo.tabs.filter(t=>t!=='Leads'):demo.tabs;
 const changeRole=value=>{setRole(value);setTab(demo.tabs[0]);setNotice('Demo perspective changed. Sample records stay in this session.');};
 const reset=()=>{setRun(x=>x+1);setTab(demo.tabs[0]);setStep(0);setGuide(true);setNotice('Sample workspace restored.');};
 return <main className="demo-app" style={{'--demo-accent':demo.color}}>
  {!role?<div className="demo-entry"><Link href={demoCollectionHref()} className="demo-back">← All project demos</Link><div className="demo-entry-grid"><section><p className="demo-kicker">INTERACTIVE DEMO / {demo.kind}</p><h1>{demo.name}<span>{demo.tagline}</span></h1><p>Step into a sample workspace. Explore the interface and try the core workflows, without creating an account.</p><div className="demo-role-list">{demo.roles.map(r=><button key={r} onClick={()=>{setRole(r);setNotice('Welcome. All changes last only for this visit.');}}><span><strong>{demo.roles.length>1?`Explore as ${r}`:'Open the demo'}</strong><small>{demo.roles.length>1?'A different view of the same sample workspace':'Ready-to-use sample data. No login needed.'}</small></span><ArrowUpRight size={20}/></button>)}</div><p className="demo-disclaimer">Sample-data recreation of selected project workflows. Not a production account. No real payments, scraping, AI calls or messages. Changes reset on reload.</p></section><aside><span className="demo-monogram">{demo.name.slice(0,1)}</span><p className="demo-kicker">MADE TO BE EXPLORED</p><h2>A few minutes.<br/>A clearer picture.</h2><ol>{demo.tour.map((text,i)=><li key={text}><span>0{i+1}</span>{text}</li>)}</ol><div className="demo-entry-note"><Check size={16}/> Sample records included · No credentials needed</div></aside></div></div>:<>
   <div className="demo-banner"><span><i/> SAMPLE DATA · SESSION ONLY</span><span>No production services connected</span><button onClick={reset}><RotateCcw size={13}/> Reset demo</button></div>
   <aside className={`demo-sidebar ${menu?'is-open':''}`}><div className="demo-brand"><b>{demo.name.slice(0,1)}</b><span>{demo.name}<small>{demo.kind}</small></span><button className="demo-close-menu" aria-label="Close navigation" onClick={()=>setMenu(false)}><X size={20}/></button></div><p className="demo-kicker">WORKSPACE</p><nav aria-label="Demo navigation">{tabs.map((t,i)=><button aria-current={tab===t?'page':undefined} key={t} onClick={()=>{setTab(t);setMenu(false);}}><span>{String(i+1).padStart(2,'0')}</span>{t}<ChevronRight size={14}/></button>)}</nav><div className="demo-sidebar-bottom"><p>Try it. Change it.<br/><strong>Make yourself at home.</strong></p><a href="https://realtanishqtiwari.in/#projects">Back to portfolio <ArrowUpRight size={15}/></a><Link href={demoCollectionHref()}>All project demos ↗</Link></div></aside>
   <div className="demo-main"><header className="demo-topbar"><button className="demo-menu-button" aria-label="Open navigation" onClick={()=>setMenu(true)}><Menu size={20}/></button><p>{demo.name}<span>/</span><strong>{tab}</strong></p><label className="demo-role-switch"><span>Perspective</span><select aria-label="Demo role" value={role} onChange={e=>changeRole(e.target.value)}>{demo.roles.map(r=><option key={r}>{r}</option>)}</select></label></header><div className="demo-content"><div className="demo-page-heading"><div><p className="demo-kicker">{demo.kind} / SAMPLE WORKSPACE</p><h1>{tab==='Overview'?`A little clarity, at a glance.`:tab}</h1></div><span className="demo-visit">Guest session · {role}</span></div><Module key={run} tab={tab} setTab={setTab} role={role} notify={setNotice}/></div></div>
   <div className="demo-tour"><button className="demo-tour-toggle" aria-expanded={guide} onClick={()=>setGuide(x=>!x)}>YOUR DEMO GUIDE <span>{guide?'−':'+'}</span></button>{guide&&<><p>{demo.tour[step]}</p><div className="demo-tour-actions"><button disabled={step===0} onClick={()=>setStep(x=>x-1)}>Back</button><small>{step+1} / {demo.tour.length}</small><button onClick={()=>step===demo.tour.length-1?setGuide(false):setStep(x=>x+1)}>{step===demo.tour.length-1?'Explore freely':'Next'} <ChevronRight size={14}/></button></div></>}</div>
  </>}
  <div className="demo-notice" role="status" aria-live="polite">{notice}</div>
 </main>;
}
