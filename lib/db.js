// Postgres: Neon en Vercel (DATABASE_URL), PGlite en local para probar sin cuenta.
export const DEFAULTS = {
  title: 'Mi Mundo Roblox',
  logo: '',
  avatar: '',
  name: 'TuNombre',
  subtitle: '¡Bienvenido! Aquí están todos mis enlaces 🎮',
  ribbon: '¡HOLA!',
  about: 'Soy creador de contenido de Roblox. Hago videos, retos y eventos para mi comunidad. ¡Gracias por pasarte!',
  roblox_user: '',
  roblox_id: '',
  owner_name: '',
  contact_email: '',
  country: '',
};

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS blocks (
    id SERIAL PRIMARY KEY, type TEXT NOT NULL, data JSONB NOT NULL DEFAULT '{}',
    position INT NOT NULL DEFAULT 0, visible BOOLEAN NOT NULL DEFAULT TRUE, clicks INT NOT NULL DEFAULT 0)`,
];

// Contenido de ejemplo: imágenes arriba, botones debajo.
const SEED = [
  ['image', { image: '/banner-ejemplo.svg', url: 'https://example.com', alt: 'Banner de ejemplo' }],
  ['button', { label: 'VISITA MI PÁGINA WEB', url: 'https://example.com', emoji: '🌐', color: '#5fe03a' }],
  ['button', { label: 'MI CANAL DE YOUTUBE', url: 'https://youtube.com', emoji: '📺', color: '#ff3b3b' }],
  ['button', { label: 'ÚNETE A DISCORD', url: 'https://discord.com', emoji: '💬', color: '#5865f2' }],
];

async function connect() {
  if (process.env.DATABASE_URL) {
    const { neon } = await import('@neondatabase/serverless');
    const sql = neon(process.env.DATABASE_URL);
    return (text, params) => sql.query(text, params);
  }
  if (process.env.VERCEL) throw new Error('Falta DATABASE_URL: conecta una base Neon en Vercel → Storage.');
  const { PGlite } = await import('@electric-sql/pglite');
  (await import('node:fs')).mkdirSync('./.data', { recursive: true });
  const db = new PGlite('./.data/pglite');
  return async (text, params) => (await db.query(text, params)).rows;
}

async function init() {
  const run = await connect();
  for (const s of SCHEMA) await run(s, []);
  for (const [k, v] of Object.entries(DEFAULTS)) {
    await run('INSERT INTO settings (key, value) VALUES ($1, $2) ON CONFLICT (key) DO NOTHING', [k, v]);
  }
  const [{ n }] = await run('SELECT count(*)::int AS n FROM blocks', []);
  if (!n) {
    for (const [i, [type, data]] of SEED.entries()) {
      await run('INSERT INTO blocks (type, data, position) VALUES ($1, $2, $3)', [type, JSON.stringify(data), i]);
    }
  }
  return run;
}

// globalThis: sobrevive a las recargas en modo dev (PGlite no admite dos aperturas).
export async function q(text, params = []) {
  globalThis.__db ??= init().catch((e) => { globalThis.__db = null; throw e; });
  return (await globalThis.__db)(text, params);
}

export async function getSettings() {
  const rows = await q('SELECT key, value FROM settings');
  return { ...DEFAULTS, ...Object.fromEntries(rows.map((r) => [r.key, r.value])) };
}

export async function getBlocks({ all = false } = {}) {
  return q(`SELECT * FROM blocks ${all ? '' : 'WHERE visible'} ORDER BY position, id`);
}
