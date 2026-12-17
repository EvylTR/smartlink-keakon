'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

// Aviso de cookies. Este sitio no pone cookies de publicidad; los videos de YouTube solo cargan al pulsarlos.
export default function CookieBanner() {
  const [show, setShow] = useState(false);
  useEffect(() => { setShow(!localStorage.getItem('cookies')); }, []);
  if (!show) return null;
  const choose = (v) => { localStorage.setItem('cookies', v); setShow(false); };
  return (
    <div className="cookie" role="dialog" aria-label="Aviso de cookies">
      <span>🍪 Usamos solo lo necesario para que la página funcione. Los videos de YouTube pueden usar cookies cuando los reproduces. <Link href="/privacidad">Más info</Link></span>
      <div>
        <button className="btn mini" onClick={() => choose('ok')}>Aceptar</button>
        <button className="btn mini gray" onClick={() => choose('no')}>Rechazar</button>
      </div>
    </div>
  );
}
