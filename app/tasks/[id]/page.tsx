import tasks from '../../../data/tasks.json';
import {notFound} from 'next/navigation';
import Link from 'next/link';
export default async function Task({params}:{params:Promise<{id:string}>}) {const {id}=await params;const task=tasks.find(t=>t.id===id);if(!task) notFound();return <article><p className="tag">{task.subject}</p><h1>{task.title}</h1><p>{task.details}</p><Link href="/tasks">← Back to tasks</Link></article>}
