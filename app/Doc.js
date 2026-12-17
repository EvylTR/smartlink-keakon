import Link from 'next/link';
import { getSettings } from '@/lib/db';
import Shell from './Shell';
import { avatarUrl } from '@/lib/roblox';

// Página de texto (legales). `render(s)` recibe los ajustes para rellenar nombre, correo y país.
export function docPage(title, render) {
  return {
    metadata: { title },
    Page: async function DocPage() {
      const s = await getSettings();
      const avatar = s.avatar || (s.roblox_id ? await avatarUrl(s.roblox_id) : '');
      return (
        <Shell s={s} wide>
          <Link href="/" className="btn mini blue back">← Volver</Link>
          <article className="doc">
            <h2>{title}</h2>
            {render(s, avatar)}
          </article>
        </Shell>
      );
    },
  };
}

export const who = (s) => s.owner_name || s.name;
export const Email = ({ s }) => s.contact_email
  ? <a href={`mailto:${s.contact_email}`}>{s.contact_email}</a>
  : <>los enlaces de contacto de esta página</>;
export const updated = '17 de diciembre de 2026';
