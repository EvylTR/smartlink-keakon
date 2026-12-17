// Validación de lo que el admin escribe. Todo enlace pasa por aquí: nada de `javascript:` en un href.

export const TYPES = {
  image: 'Imagen con enlace',
  button: 'Botón',
  youtube: 'Video de YouTube',
  heading: 'Título de sección',
  text: 'Texto',
};

export function safeUrl(u) {
  const s = String(u ?? '').trim();
  return /^(https?:\/\/[^\s]+|mailto:[^\s]+)$/i.test(s) && s.length <= 500 ? s : null;
}

export function youtubeId(u) {
  const m = String(u ?? '').match(/(?:youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

const str = (v, max) => String(v ?? '').trim().slice(0, max);
const color = (c, d) => (/^#[0-9a-fA-F]{6}$/.test(c) ? c : d);

// Devuelve los datos limpios del bloque, o un texto de error.
export function cleanBlock(type, d = {}) {
  switch (type) {
    case 'button': {
      const label = str(d.label, 60);
      const url = safeUrl(d.url);
      if (!label) return 'El botón necesita un texto.';
      if (!url) return 'El enlace debe empezar por https:// (o mailto:).';
      return { label, url, emoji: str(d.emoji, 8), color: color(d.color, '#5fe03a') };
    }
    case 'image': {
      const raw = str(d.image, 500);
      // https:// o una imagen del propio proyecto (/banner.svg)
      const image = /^\/[\w\-./]+$/.test(raw) ? raw : safeUrl(raw);
      if (!image || /^mailto:/i.test(image)) return 'La imagen debe ser un enlace https:// a la imagen.';
      const url = str(d.url, 500) ? safeUrl(d.url) : '';
      if (url === null) return 'El enlace de la imagen debe empezar por https://';
      return { image, url, alt: str(d.alt, 120) };
    }
    case 'youtube': {
      const videoId = youtubeId(d.url ?? (d.videoId && `https://youtu.be/${d.videoId}`));
      if (!videoId) return 'Pega un enlace de YouTube válido (youtube.com/watch?v=… o youtu.be/…).';
      return { videoId, title: str(d.title, 80) };
    }
    case 'heading': {
      const text = str(d.text, 80);
      return text ? { text } : 'Escribe el título.';
    }
    case 'text': {
      const text = str(d.text, 1000);
      return text ? { text } : 'Escribe el texto.';
    }
    default:
      return 'Tipo de bloque desconocido.';
  }
}
