import { validate } from './validation.mjs';
export const json = (data,status=200) => Response.json(data,{status});
export const missing = () => json({error:'Nie znaleziono zgłoszenia.'},404);
export async function readTicket(request) {
  let data; try { data = await request.json(); } catch { return {response:json({error:'Niepoprawny JSON.'},400)}; }
  const errors = validate(data);
  if (Object.keys(errors).length) return {response:json({error:'Niepoprawne dane.',errors},400)};
  return {values:[data.title.trim(),data.description.trim(),data.reporter.trim(),data.priority,data.status]};
}
