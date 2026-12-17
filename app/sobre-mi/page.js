import { docPage } from '../Doc';

const { metadata, Page } = docPage('Sobre mí', (s, avatar) => (
  <>
    <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap', marginBottom: 10 }}>
      <div className="avatar" style={{ width: 90, height: 90, margin: 0, fontSize: 44 }}>
        {avatar ? <img src={avatar} alt={s.name} /> : '😎'}
      </div>
      <b style={{ fontSize: 24 }}>{s.name}</b>
    </div>
    <p style={{ whiteSpace: 'pre-line' }}>{s.about}</p>
  </>
));

export { metadata };
export default Page;
