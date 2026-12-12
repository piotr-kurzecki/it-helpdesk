import { withDb } from '../../../../lib/db.mjs';
import { json, missing, readTicket } from '../../../../lib/api.mjs';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function GET(request,{params}) {
  const {id} = await params; const ticket = withDb(db=>db.prepare('SELECT * FROM tickets WHERE id=?').get(id)); return ticket ? json(ticket) : missing();
}
export async function PUT(request,{params}) {
  const {id} = await params; const {response,values} = await readTicket(request); if(response) return response;
  const ticket = withDb(db=>{const r=db.prepare('UPDATE tickets SET title=?,description=?,reporter=?,priority=?,status=? WHERE id=?').run(...values,id); return r.changes ? db.prepare('SELECT * FROM tickets WHERE id=?').get(id) : null;}); return ticket ? json(ticket) : missing();
}
export async function DELETE(request,{params}) {
  const {id}=await params; return withDb(db=>db.prepare('DELETE FROM tickets WHERE id=?').run(id).changes) ? new Response(null,{status:204}) : missing();
}
