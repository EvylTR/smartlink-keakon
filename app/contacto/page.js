import { docPage, who, Email } from '../Doc';

const { metadata, Page } = docPage('Contacto', (s) => (
  <>
    <p>¿Tienes una pregunta, una idea o quieres colaborar con <b>{who(s)}</b>? ¡Escríbenos!</p>
    <p style={{ fontSize: 20 }}>📧 <Email s={s} /></p>
  </>
));

export { metadata };
export default Page;
