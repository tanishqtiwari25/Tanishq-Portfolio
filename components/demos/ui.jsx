export const money=n=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
export function Stats({items}){return <div className="demo-stats">{items.map(([label,value,note])=><div key={label}><span>{label}</span><strong>{value}</strong><small>{note}</small></div>)}</div>;}
export function Panel({title,description,children,action}){return <section className="demo-panel"><header><div><h2>{title}</h2>{description&&<p>{description}</p>}</div>{action}</header>{children}</section>;}
export function Field({label,children}){return <label className="demo-field"><span>{label}</span>{children}</label>;}
export function Empty({children}){return <div className="demo-empty">{children}</div>;}
export function Badge({children,tone=''}){return <span className={`demo-badge ${tone}`}>{children}</span>;}
export function downloadCsv(name,text){const blob=new Blob([text],{type:'text/csv;charset=utf-8'}),url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download=name;link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
