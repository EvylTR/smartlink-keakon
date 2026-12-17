import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

const PW = () => process.env.ADMIN_PASSWORD || '';
const token = () => createHmac('sha256', PW()).update('smartlink-admin-v1').digest('hex');
const sha = (s) => createHash('sha256').update(s).digest('hex');
const eq = (a, b) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

export const passwordOk = (p) => !!PW() && typeof p === 'string' && eq(sha(p), sha(PW()));

export async function isAdmin() {
  const c = (await cookies()).get('adm')?.value;
  return !!PW() && !!c && eq(c, token());
}

export async function setAdminCookie(on) {
  const jar = await cookies();
  if (on) jar.set('adm', token(), { httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: 60 * 60 * 24 * 7 });
  else jar.delete('adm');
}
