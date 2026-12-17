import Link from 'next/link';

// Marco común: header (logo + título, sin menú) y footer con las páginas legales.
export default function Shell({ s, wide, children }) {
  return (
    <main className={`wrap${wide ? ' wide' : ''}`}>
      <div className="window">
        <Link href="/" className="window-head" aria-label={`${s.title} — inicio`}>
          {s.logo && <img className="logo" src={s.logo} alt="" />}
          <h1 className="toon">{s.title}</h1>
        </Link>
        <div className="window-body">{children}</div>
      </div>
      <footer className="footer">
        <nav aria-label="Información legal">
          <Link href="/privacidad">Privacidad</Link>
          <Link href="/terminos">Términos</Link>
          <Link href="/contacto">Contacto</Link>
          <Link href="/sobre-mi">Sobre mí</Link>
        </nav>
        <small>© {new Date().getFullYear()} {s.owner_name || s.name}. Sitio no afiliado a Roblox Corporation.</small>
      </footer>
    </main>
  );
}
