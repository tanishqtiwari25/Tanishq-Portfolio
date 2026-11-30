import {notFound} from 'next/navigation';
import {demoCatalog,demoFor} from '@/lib/demos.mjs';
import DemoWorkspace from '@/components/demos/DemoWorkspace';
export function generateStaticParams(){return demoCatalog.map(d=>({slug:d.id}));}
export function generateMetadata({params}){const demo=demoFor(params.slug);return {title:demo?`${demo.name} — Interactive Demo`:'Demo not found',description:'Explore a session-only sample-data sandbox. No signup or real transactions.',robots:{index:false,follow:false},alternates:{canonical:null}};}
export default function DemoPage({params}){const demo=demoFor(params.slug);if(!demo)notFound();return <DemoWorkspace demo={demo}/>;}
