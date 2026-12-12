import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
export function db() {
  const path = resolve(process.env.HELPDESK_DB || 'data/helpdesk.sqlite');
  mkdirSync(dirname(path), { recursive: true });
  const conn = new DatabaseSync(path);
  conn.exec(`CREATE TABLE IF NOT EXISTS tickets (
    id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL,
    description TEXT NOT NULL, reporter TEXT NOT NULL,
    priority TEXT NOT NULL CHECK(priority IN ('Niski','Średni','Wysoki')),
    status TEXT NOT NULL CHECK(status IN ('Otwarte','W trakcie','Zamknięte')),
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`);
  return conn;
}
export function withDb(fn) { const conn = db(); try { return fn(conn); } finally { conn.close(); } }
