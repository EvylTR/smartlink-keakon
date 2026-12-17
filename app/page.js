import { getSettings, getBlocks } from '@/lib/db';
import Shell from './Shell';
import { Tracked, YouTube } from './Interactive';
import { avatarUrl, profileUrl } from '@/lib/roblox';

function Block({ b }) {
  const d = b.data;
  switch (b.type) {
    case 'image': {
      const img = <img src={d.image} alt={d.alt || ''} loading="lazy" />;
      return d.url
        ? <Tracked id={b.id} href={d.url} className="img-block" label={d.alt || 'Abrir enlace'}>{img}</Tracked>
        : <div className="img-block">{img}</div>;
    }
    case 'button':
      return (
        <Tracked id={b.id} href={d.url} className="link-btn"
          style={{ background: `linear-gradient(180deg, color-mix(in srgb, ${d.color} 55%, #fff) 0%, ${d.color} 45%, color-mix(in srgb, ${d.color} 80%, #000) 100%)` }}>
          <span className="emoji" aria-hidden>{d.emoji}</span>
          <span className="label">{d.label}</span>
          <span className="arrow" aria-hidden>➜</span>
        </Tracked>
      );
    case 'youtube':
      return <YouTube id={d.videoId} title={d.title} />;
    case 'heading':
      return <h3 className="toon section-title">{d.text}</h3>;
    case 'text':
      return <div className="text-block">{d.text}</div>;
    default:
      return null;
  }
}

export default async function Home() {
  const [s, blocks] = await Promise.all([getSettings(), getBlocks()]);
  // El avatar propio (si lo pusiste) manda; si no, el de Roblox.
  const avatar = s.avatar || (s.roblox_id ? await avatarUrl(s.roblox_id) : '');
  return (
    <Shell s={s}>
      <section className="profile">
        <div className="avatar">{avatar ? <img src={avatar} alt={s.name} /> : '😎'}</div>
        <h2 className="toon">{s.name}</h2>
        {s.roblox_user && <div className="handle">@{s.roblox_user}</div>}
        <p>{s.subtitle}</p>
        {s.roblox_id && (
          <a className="roblox-btn" href={profileUrl(s.roblox_id)} target="_blank" rel="noopener">🎮 Mi perfil de Roblox</a>
        )}
        {s.ribbon && <div className="toon ribbon">═ {s.ribbon} ═</div>}
      </section>
      <div className="blocks">
        {blocks.map((b) => <Block key={b.id} b={b} />)}
      </div>
    </Shell>
  );
}
