'use client';

import { useState } from 'react';

// Enlace normal (la persona hace clic) que además cuenta el clic sin frenar la navegación.
export function Tracked({ id, href, className, style, children, label }) {
  const external = /^https?:/i.test(href);
  return (
    <a href={href} className={className} style={style} aria-label={label}
      target={external ? '_blank' : undefined} rel={external ? 'noopener' : undefined}
      onClick={() => navigator.sendBeacon?.('/api/click', JSON.stringify({ id }))}>
      {children}
    </a>
  );
}

// YouTube: muestra la miniatura y solo carga el reproductor al pulsar (rápido y sin cookies antes de tiempo).
export function YouTube({ id, title }) {
  const [on, setOn] = useState(false);
  return (
    <div className="yt">
      <div className="yt-frame">
        {on ? (
          <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={title || 'Video de YouTube'}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
        ) : (
          <button onClick={() => setOn(true)} aria-label={`Reproducir ${title || 'video'}`}
            style={{ backgroundImage: `url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)` }}>
            <span className="yt-play" aria-hidden />
          </button>
        )}
      </div>
      {title && <div className="yt-title">▶ {title}</div>}
    </div>
  );
}
