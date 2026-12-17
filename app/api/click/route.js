import { q } from '@/lib/db';

// Cuenta un clic. Público a propósito (lo llama sendBeacon); solo suma 1 a un bloque visible.
export async function POST(req) {
  const { id } = await req.json().catch(() => ({}));
  if (Number.isInteger(id)) await q('UPDATE blocks SET clicks = clicks + 1 WHERE id = $1 AND visible', [id]);
  return new Response(null, { status: 204 });
}
