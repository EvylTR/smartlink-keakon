'use client';

import { useEffect, useState } from 'react';
import { TYPES } from '@/lib/blocks';

const api = async (body) => {
  const r = await fetch('/api/admin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(d.error || 'Error');
  return d;
};

const ICON = { image: '🖼️', button: '🔘', youtube: '📺', heading: '🔤', text: '📝' };
const NEW = {
  image: { image: '', url: '', alt: '' },
  button: { label: '', url: '', emoji: '⭐', color: '#5fe03a' },
  youtube: { url: '', title: '' },
  heading: { text: '' },
  text: { text: '' },
};
const summary = (b) => {
  const d = b.data;
  switch (b.type) {
    case 'image': return [d.alt || 'Imagen', d.url || 'sin enlace'];
    case 'button': return [`${d.emoji} ${d.label}`, d.url];
    case 'youtube': return [d.title || 'Video', `youtu.be/${d.videoId}`];
    default: return [String(d.text ?? '').slice(0, 60), ''];
  }
};

function Login({ onOk }) {
  const [pw, setPw] = useState('');
  const [err, setErr] = useState('');
  return (
    <form className="card" style={{ maxWidth: 420, margin: '0 auto' }}
      onSubmit={async (e) => { e.preventDefault(); setErr(''); try { await api({ action: 'login', password: pw }); onOk(); } catch (x) { setErr(x.message); } }}>
      <h3 className="toon">🔒 Entrar como admin</h3>
      {err && <div className="error" role="alert">{err}</div>}
      <label className="field">Contraseña<input type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoFocus required /></label>
      <button className="btn" style={{ marginTop: 12, width: '100%' }}>Entrar</button>
    </form>
  );
}

function BlockForm({ block, onSave, onCancel }) {
  const [d, setD] = useState(block.type === 'youtube' && block.data.videoId ? { ...block.data, url: `https://youtu.be/${block.data.videoId}` } : block.data);
  const f = (k, label, props = {}) => (
    <label>{label}<input value={d[k] ?? ''} onChange={(e) => setD({ ...d, [k]: e.target.value })} {...props} /></label>
  );
  return (
    <form className="card" onSubmit={(e) => { e.preventDefault(); onSave(d); }}>
      <h3 className="toon">{ICON[block.type]} {block.id ? 'Editar' : 'Nuevo'}: {TYPES[block.type]}</h3>
      <div className="grid-form">
        {block.type === 'image' && <>
          {f('image', 'Enlace de la imagen (https://…)', { required: true, placeholder: 'https://…/banner.png' })}
          {f('url', 'A dónde lleva al pulsarla (opcional)', { placeholder: 'https://mi-web.com' })}
          {f('alt', 'Descripción corta (para accesibilidad)', { placeholder: 'Banner de mi web' })}
        </>}
        {block.type === 'button' && <>
          {f('label', 'Texto del botón', { required: true, maxLength: 60, placeholder: 'VISITA MI PÁGINA WEB' })}
          {f('url', 'Enlace (https://…)', { required: true, placeholder: 'https://mi-web.com' })}
          {f('emoji', 'Emoji', { maxLength: 8, placeholder: '🌐' })}
          <label>Color<input type="color" value={d.color} onChange={(e) => setD({ ...d, color: e.target.value })} style={{ height: 46, padding: 4 }} /></label>
        </>}
        {block.type === 'youtube' && <>
          {f('url', 'Enlace del video de YouTube', { required: true, placeholder: 'https://youtu.be/…' })}
          {f('title', 'Título (opcional)', { maxLength: 80 })}
        </>}
        {block.type === 'heading' && f('text', 'Título', { required: true, maxLength: 80 })}
        {block.type === 'text' && (
          <label style={{ gridColumn: '1 / -1' }}>Texto<textarea rows={4} maxLength={1000} value={d.text} onChange={(e) => setD({ ...d, text: e.target.value })} required /></label>
        )}
      </div>
      {block.type === 'image' && d.image && <img src={d.image} alt="" style={{ marginTop: 10, maxHeight: 140, borderRadius: 12, border: '4px solid var(--ink)' }} />}
      <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
        <button className="btn">Guardar</button>
        <button type="button" className="btn gray" onClick={onCancel}>Cancelar</button>
      </div>
    </form>
  );
}

function RobloxCard({ s, act }) {
  const [u, setU] = useState(s.roblox_user);
  return (
    <form className="card" onSubmit={(e) => { e.preventDefault(); act({ action: 'setRoblox', username: u }, '¡Perfil de Roblox conectado! ✅'); }}>
      <h3 className="toon">🎮 Tu perfil de Roblox</h3>
      <label className="field">Tu usuario de Roblox
        <input value={u} onChange={(e) => setU(e.target.value)} placeholder="Ej: SuperGamer123" maxLength={20} />
      </label>
      <p className="hint">
        {s.roblox_id
          ? <>Conectado: <b>@{s.roblox_user}</b>. Tu página muestra tu avatar real, tu nombre y el botón "Mi perfil de Roblox".</>
          : 'Al conectarlo, la página usa tu avatar y nombre reales de Roblox y muestra un botón pequeño a tu perfil.'}
      </p>
      <div style={{ display: 'flex', gap: 10, marginTop: 12, flexWrap: 'wrap' }}>
        <button className="btn">{s.roblox_id ? 'Actualizar' : 'Conectar'}</button>
        {s.roblox_id && <button type="button" className="btn gray" onClick={() => { setU(''); act({ action: 'setRoblox', username: '' }, 'Perfil de Roblox quitado'); }}>Quitar</button>}
      </div>
    </form>
  );
}

function SettingsForm({ s, fields, onSave }) {
  return (
    <form className="card" onSubmit={(e) => { e.preventDefault(); onSave(Object.fromEntries(new FormData(e.currentTarget))); }}>
      <div className="grid-form">
        {fields.map(([k, label, ph, area]) => (
          <label key={k} style={area ? { gridColumn: '1 / -1' } : undefined}>{label}
            {area ? <textarea name={k} rows={5} defaultValue={s[k]} placeholder={ph} /> : <input name={k} defaultValue={s[k]} placeholder={ph} />}
          </label>
        ))}
      </div>
      <button className="btn" style={{ marginTop: 14 }}>Guardar</button>
    </form>
  );
}

export default function Admin() {
  const [data, setData] = useState(null);
  const [authed, setAuthed] = useState(null);
  const [tab, setTab] = useState('blocks');
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState(null);

  const load = async () => {
    const r = await fetch('/api/admin', { cache: 'no-store' });
    if (r.ok) setData(await r.json());
    setAuthed(r.ok);
  };
  useEffect(() => { load(); }, []);

  const act = async (body, ok = 'Guardado ✅') => {
    setMsg(null);
    try { await api(body); await load(); setMsg({ ok }); return true; } catch (e) { setMsg({ error: e.message }); return false; }
  };

  if (authed === null) return <main className="wrap"><p className="toon" style={{ fontSize: 30, textAlign: 'center' }}>Cargando…</p></main>;

  return (
    <main className="wrap wide">
      <div className="window">
        <div className="window-head" style={{ justifyContent: 'space-between' }}>
          <h1 className="toon">Panel Admin</h1>
          <div style={{ display: 'flex', gap: 8 }}>
            <a className="btn mini blue" href="/" target="_blank" rel="noopener">Ver página</a>
            {authed && <button className="btn mini red" onClick={async () => { await api({ action: 'logout' }); setAuthed(false); }}>Salir</button>}
          </div>
        </div>
        <div className="window-body">
          {!authed ? <Login onOk={load} /> : (
            <>
              <div className="tabs">
                {[['blocks', '🔗 Enlaces y bloques'], ['profile', '👤 Perfil y textos'], ['legal', '📄 Datos legales']].map(([k, l]) => (
                  <button key={k} className={`btn mini ${tab === k ? '' : 'gray'}`} onClick={() => { setTab(k); setEditing(null); setMsg(null); }}>{l}</button>
                ))}
              </div>
              {msg?.error && <div className="error" role="alert">{msg.error}</div>}
              {msg?.ok && <div className="ok" role="status">{msg.ok}</div>}

              {tab === 'blocks' && (editing ? (
                <BlockForm key={editing.id || editing.type} block={editing} onCancel={() => setEditing(null)}
                  onSave={async (d) => { if (await act({ action: 'saveBlock', id: editing.id, type: editing.type, data: d })) setEditing(null); }} />
              ) : (
                <>
                  <div className="card">
                    <h3 className="toon">➕ Agregar</h3>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {Object.entries(TYPES).map(([t, l]) => (
                        <button key={t} className="btn mini blue" onClick={() => { setMsg(null); setEditing({ type: t, data: NEW[t] }); }}>{ICON[t]} {l}</button>
                      ))}
                    </div>
                    <p className="hint">Los bloques nuevos se agregan al final. Usa ⬆️⬇️ para ordenarlos.</p>
                  </div>
                  <div className="card">
                    <h3 className="toon">Tu página (en orden)</h3>
                    {data.blocks.map((b, i) => {
                      const [title, sub] = summary(b);
                      return (
                        <div key={b.id} className="row" style={{ opacity: b.visible ? 1 : 0.55 }}>
                          <span style={{ fontSize: 26 }} aria-hidden>{ICON[b.type]}</span>
                          <div className="info">{title}<small>{sub}</small></div>
                          {['image', 'button'].includes(b.type) && <span className="tag y" title="Clics">👆 {b.clicks}</span>}
                          <span className={`tag ${b.visible ? 'on' : 'off'}`}>{b.visible ? 'visible' : 'oculto'}</span>
                          <button className="btn mini gray" aria-label="Subir" disabled={i === 0} onClick={() => act({ action: 'moveBlock', id: b.id, dir: 'up' }, 'Orden actualizado ✅')}>⬆️</button>
                          <button className="btn mini gray" aria-label="Bajar" disabled={i === data.blocks.length - 1} onClick={() => act({ action: 'moveBlock', id: b.id, dir: 'down' }, 'Orden actualizado ✅')}>⬇️</button>
                          <button className="btn mini gray" aria-label={b.visible ? 'Ocultar' : 'Mostrar'} onClick={() => act({ action: 'toggleBlock', id: b.id })}>{b.visible ? '🙈' : '👁️'}</button>
                          <button className="btn mini blue" aria-label="Editar" onClick={() => { setMsg(null); setEditing(b); }}>✏️</button>
                          <button className="btn mini red" aria-label="Borrar" onClick={() => confirm('¿Borrar este bloque?') && act({ action: 'deleteBlock', id: b.id }, 'Borrado ✅')}>🗑</button>
                        </div>
                      );
                    })}
                    {!data.blocks.length && <p>Todavía no hay bloques. ¡Agrega uno arriba!</p>}
                  </div>
                </>
              ))}

              {tab === 'profile' && (<>
                <RobloxCard key={data.settings.roblox_user} s={data.settings} act={act} />
                <SettingsForm key={data.settings.name} s={data.settings} onSave={(v) => act({ action: 'saveSettings', settings: v })} fields={[
                  ['title', 'Título del header', 'Mi Mundo Roblox'],
                  ['logo', 'Logo del header (enlace https, opcional)', 'https://…/logo.png'],
                  ['name', 'Tu nombre', 'TuNombre'],
                  ['avatar', 'Foto propia (opcional; vacío = tu avatar de Roblox)', 'https://…/avatar.png'],
                  ['subtitle', 'Frase debajo del nombre', '¡Bienvenido!'],
                  ['ribbon', 'Cinta amarilla (vacío = sin cinta)', '¡HOLA!'],
                  ['about', 'Texto de "Sobre mí"', 'Cuéntale a tu comunidad quién eres…', true],
                ]} />
              </>)}

              {tab === 'legal' && (
                <>
                  <SettingsForm s={data.settings} onSave={(v) => act({ action: 'saveSettings', settings: v })} fields={[
                    ['owner_name', 'Nombre del responsable del sitio', 'Tu nombre o el de tu marca'],
                    ['contact_email', 'Correo de contacto (sale en Privacidad y Contacto)', 'tucorreo@gmail.com'],
                    ['country', 'País', 'México'],
                  ]} />
                  <p className="hint">Estos datos rellenan las páginas de Privacidad, Términos y Contacto. Léelas antes de publicar: son una plantilla, no asesoría legal.</p>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </main>
  );
}
