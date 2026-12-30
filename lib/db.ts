import { Pool } from "pg";
import crypto from "crypto";
const pool = new Pool({ connectionString: process.env.DATABASE_URL, ssl: process.env.DATABASE_URL?.includes("localhost") ? undefined : { rejectUnauthorized: false } });
let ready: Promise<void> | null = null;
export function db() {
  if (!ready) ready = (async () => {
    await pool.query(`CREATE TABLE IF NOT EXISTS settings(k TEXT PRIMARY KEY, v TEXT);
    CREATE TABLE IF NOT EXISTS products(id SERIAL PRIMARY KEY, name TEXT, category TEXT, description TEXT, price INT, mrp INT, stock INT DEFAULT 0, image TEXT, live BOOLEAN DEFAULT true, created_at TIMESTAMPTZ DEFAULT now());
    CREATE TABLE IF NOT EXISTS customers(id SERIAL PRIMARY KEY, name TEXT, email TEXT UNIQUE, pass TEXT, google_sub TEXT, photo TEXT);
    CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, customer_id INT, created_at TIMESTAMPTZ DEFAULT now());
    CREATE TABLE IF NOT EXISTS admin_users(id SERIAL PRIMARY KEY, username TEXT UNIQUE, pass TEXT);
    CREATE TABLE IF NOT EXISTS admin_sessions(token TEXT PRIMARY KEY, created_at TIMESTAMPTZ DEFAULT now());
    CREATE TABLE IF NOT EXISTS orders(id SERIAL PRIMARY KEY, code TEXT UNIQUE, customer_name TEXT, phone TEXT, email TEXT, address TEXT, items JSONB, total INT, payment TEXT, payment_status TEXT, utr TEXT, status TEXT DEFAULT 'harvesting', created_at TIMESTAMPTZ DEFAULT now());`);
  })();
  return ready.then(() => pool);
}
export const hash = (p: string) => { const s = crypto.randomBytes(16).toString("hex"); return s + ":" + crypto.scryptSync(p, s, 64).toString("hex"); };
export const verify = (p: string, h?: string | null) => { if (!h) return false; const [s, x] = h.split(":"); return !!x && crypto.timingSafeEqual(Buffer.from(x, "hex"), crypto.scryptSync(p, s, 64)); };
export const token = () => crypto.randomBytes(32).toString("hex");
export const pwOk = (p: string) => p.length >= 8 && p.length <= 64 && /[A-Z]/.test(p) && /[a-z]/.test(p) && /[0-9]/.test(p) && /[^A-Za-z0-9]/.test(p);
