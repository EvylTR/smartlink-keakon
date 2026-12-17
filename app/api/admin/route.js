import { q, getSettings, getBlocks, DEFAULTS } from '@/lib/db';
import { isAdmin, passwordOk, setAdminCookie } from '@/lib/auth';
import { cleanBlock, safeUrl, TYPES } from '@/lib/blocks';
import { lookupUser } from '@/lib/roblox';

export const dynamic = 'force-dynamic';
const deny = () => Response.json({ error: 'No autorizado' }, { status: 401 });
const bad = (m) => Response.json({ error: m }, { status: 400 });

export async function GET() {
  if (!(await isAdmin())) return deny();
  return Response.json({ settings: await getSettings(), blocks: await getBlocks({ all: true }) });
}

const LIMITS = { title: 40, name: 40, subtitle: 140, ribbon: 30, about: 2000, owner_name: 80, country: 60 };

function cleanSettings(input) {
  const out = {};
  for (const k of Object.keys(DEFAULTS)) {
    if (input[k] == null || k.startsWith('roblox_')) continue;
    const v = String(input[k]).trim();
    if (k === 'logo' || k === 'avatar') {
      if (v && !/^https?:/i.test(safeUrl(v) || '')) return `El ${k === 'logo' ? 'logo' : 'avatar'} debe ser un enlace https:// a una imagen.`;
      out[k] = v;
    } else if (k === 'contact_email') {
      if (v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return 'El correo de contacto no es válido.';
      out[k] = v;
    } else out[k] = v.slice(0, LIMITS[k] ?? 200);
  }
  if (out.title === '') return 'El título no puede quedar vacío.';
  return out;
}

export async function POST(req) {
  const b = await req.json().catch(() => ({}));

  if (b.action === 'login') {
    if (!passwordOk(b.password)) {
      await new Promise((r) => setTimeout(r, 800)); // frena a quien prueba contraseñas
      return Response.json({ error: 'Contraseña incorrecta' }, { status: 401 });
    }
    await setAdminCookie(true);
    return Response.json({ ok: true });
  }
  if (!(await isAdmin())) return deny();

  switch (b.action) {
    case 'logout':
      await setAdminCookie(false);
      break;
    case 'saveSettings': {
      const s = cleanSettings(b.settings || {});
      if (typeof s === 'string') return bad(s);
      for (const [k, v] of Object.entries(s)) {
        await q('INSERT INTO settings (key, value) VALUES ($1, $2) ON CONFLICT (key) DO UPDATE SET value = $2', [k, v]);
      }
      break;
    }
    case 'setRoblox': {
      const u = String(b.username ?? '').trim();
      let user = null;
      if (u) {
        if (!/^[A-Za-z0-9_]{3,20}$/.test(u)) return bad('Usuario de Roblox no válido (3 a 20 letras, números o _).');
        try { user = await lookupUser(u); } catch { return bad('Roblox no responde ahora mismo. Inténtalo en un momento.'); }
        if (!user) return bad('Ese usuario no existe en Roblox.');
      }
      const vals = user ? { roblox_user: user.name, roblox_id: String(user.id), name: user.displayName } : { roblox_user: '', roblox_id: '' };
      for (const [k, v] of Object.entries(vals)) {
        await q('INSERT INTO settings (key, value) VALUES ($1, $2) ON CONFLICT (key) DO UPDATE SET value = $2', [k, v]);
      }
      break;
    }
    case 'saveBlock': {
      if (!TYPES[b.type]) return bad('Tipo de bloque desconocido.');
      const data = cleanBlock(b.type, b.data || {});
      if (typeof data === 'string') return bad(data);
      if (b.id) await q('UPDATE blocks SET type = $1, data = $2 WHERE id = $3', [b.type, JSON.stringify(data), b.id]);
      else await q(`INSERT INTO blocks (type, data, position) VALUES ($1, $2, (SELECT COALESCE(max(position), -1) + 1 FROM blocks))`,
        [b.type, JSON.stringify(data)]);
      break;
    }
    case 'toggleBlock':
      await q('UPDATE blocks SET visible = NOT visible WHERE id = $1', [b.id]);
      break;
    case 'deleteBlock':
      await q('DELETE FROM blocks WHERE id = $1', [b.id]);
      break;
    case 'resetClicks':
      await q('UPDATE blocks SET clicks = 0 WHERE id = $1', [b.id]);
      break;
    case 'moveBlock': {
      // Reordena todos para que las posiciones queden 0,1,2… sin huecos.
      const ids = (await getBlocks({ all: true })).map((x) => x.id);
      const i = ids.indexOf(b.id);
      const j = i + (b.dir === 'up' ? -1 : 1);
      if (i < 0 || j < 0 || j >= ids.length) break;
      [ids[i], ids[j]] = [ids[j], ids[i]];
      for (const [pos, id] of ids.entries()) await q('UPDATE blocks SET position = $1 WHERE id = $2', [pos, id]);
      break;
    }
    default:
      return bad('Acción desconocida');
  }
  return Response.json({ ok: true });
}
