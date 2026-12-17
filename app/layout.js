import { Lilita_One, Fredoka } from 'next/font/google';
import { getSettings } from '@/lib/db';
import CookieBanner from './CookieBanner';
import './globals.css';

const title = Lilita_One({ weight: '400', subsets: ['latin'], variable: '--font-title' });
const body = Fredoka({ weight: ['500', '700'], subsets: ['latin'], variable: '--font-body' });

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const s = await getSettings();
  return {
    title: { default: s.title, template: `%s · ${s.title}` },
    description: s.subtitle,
    icons: s.logo || s.avatar ? { icon: s.logo || s.avatar } : undefined,
    openGraph: { title: s.title, description: s.subtitle, images: s.avatar ? [s.avatar] : undefined },
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${title.variable} ${body.variable}`}>
      <body>
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
