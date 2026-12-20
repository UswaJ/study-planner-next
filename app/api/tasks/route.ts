import tasks from '../../../data/tasks.json';
export async function GET() {return Response.json({tasks});}
export async function POST(request:Request) {
 let data:unknown;try {data=await request.json()} catch {return Response.json({error:'INVALID_JSON'},{status:400})}
 if(!data||typeof data!=='object'||!('title' in data)||typeof data.title!=='string'||!data.title.trim()||data.title.trim().length>100) return Response.json({error:'INVALID_TITLE'},{status:400});
 // This endpoint validates input only; it does not save data.
 return Response.json({title:data.title.trim(),saved:false},{status:201});
}
