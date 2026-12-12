import { withDb } from '../../../lib/db.mjs';
import { json, readTicket } from '../../../lib/api.mjs';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export function GET(request) {
  const q = new URL(request.url).searchParams;
  const search = q.get('search') || ''; const status = q.get('status') || '';
  return json(withDb(db => db.prepare(`SELECT * FROM tickets WHERE (title LIKE ? OR reporter LIKE ?) AND (? = '' OR status = ?) ORDER BY id DESC`).all(`%${search}%`,`%${search}%`,status,status)));
}
export async function POST(request) {
  const {response,values} = await readTicket(request); if(response) return response;
  return json(withDb(db => {const result = db.prepare('INSERT INTO tickets(title,description,reporter,priority,status) VALUES(?,?,?,?,?)').run(...values); return db.prepare('SELECT * FROM tickets WHERE id=?').get(result.lastInsertRowid);}),201);
}
