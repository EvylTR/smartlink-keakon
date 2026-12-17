// APIs públicas de Roblox (sin clave).

// Busca un usuario por nombre. null si no existe; lanza error si Roblox no responde.
export async function lookupUser(username) {
  const r = await fetch('https://users.roblox.com/v1/usernames/users', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, cache: 'no-store', signal: AbortSignal.timeout(6000),
    body: JSON.stringify({ usernames: [String(username).trim()], excludeBannedUsers: true }),
  });
  if (!r.ok) throw new Error('roblox ' + r.status);
  const u = (await r.json()).data?.[0];
  return u ? { id: u.id, name: u.name, displayName: u.displayName } : null;
}

// Avatar actual. Los enlaces de Roblox caducan, así que se pide en cada visita (con caché de 1 hora).
export async function avatarUrl(id) {
  if (!/^\d+$/.test(String(id))) return '';
  try {
    const r = await fetch(`https://thumbnails.roblox.com/v1/users/avatar-headshot?userIds=${id}&size=420x420&format=Png&isCircular=false`,
      { next: { revalidate: 3600 }, signal: AbortSignal.timeout(5000) });
    return (await r.json()).data?.[0]?.imageUrl || '';
  } catch {
    return ''; // sin avatar se muestra el emoji
  }
}

export const profileUrl = (id) => `https://www.roblox.com/users/${id}/profile`;
