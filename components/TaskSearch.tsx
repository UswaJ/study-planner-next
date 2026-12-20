'use client';
import {useState} from 'react';
import Link from 'next/link';
type Task={id:string;title:string;subject:string;details:string};
export default function TaskSearch({tasks}:{tasks:Task[]}) {const [search,setSearch]=useState('');const filtered=tasks.filter(t=>(t.title+' '+t.subject).toLowerCase().includes(search.toLowerCase()));return <><label htmlFor="search">Search tasks</label><input id="search" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by topic or subject"/><div className="grid">{filtered.map(task=><article key={task.id}><p className="tag">{task.subject}</p><h2>{task.title}</h2><p>{task.details}</p><Link href={'/tasks/'+task.id}>View task →</Link></article>)}</div>{filtered.length===0&&<p>No tasks found.</p>}</>}
