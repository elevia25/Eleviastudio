'use client';
import { useState } from 'react';
import { type ReactNode } from 'react';
export default function Filters({items,label}:{items:{category:string;key:string;card:ReactNode}[];label:string}){const [active,setActive]=useState('');const categories=[...new Set(items.map(x=>x.category))];return <><div className="filters" role="group" aria-label={label}>{['',...categories].map(c=><button key={c} type="button" aria-pressed={active===c} onClick={()=>setActive(c)}>{c||'All '+(label==='Filter projects'?'Work':'Insights')}</button>)}</div><div className={label==='Filter projects'?'project-grid':'article-grid'}>{items.filter(x=>!active||x.category===active).map(x=><div key={x.key}>{x.card}</div>)}</div>{!items.length&&<p>More content is being prepared.</p>}</>}
