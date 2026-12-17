import { docPage, who, Email, updated } from '../Doc';

const { metadata, Page } = docPage('Política de privacidad', (s) => (
  <>
    <p><b>Última actualización:</b> {updated}</p>
    <p>
      Esta política explica qué información se trata cuando visitas <b>{s.title}</b>, una página de enlaces
      administrada por <b>{who(s)}</b>{s.country ? ` (${s.country})` : ''}.
    </p>

    <h2>1. Información que recogemos</h2>
    <p>
      <b>No pedimos datos personales.</b> No hay registro, formularios ni cuentas para visitantes.
      Solo guardamos un <b>contador anónimo de clics</b> por cada botón o imagen (cuántas veces se pulsó),
      sin saber quién lo pulsó.
    </p>
    <p>
      Nuestro proveedor de alojamiento (Vercel) puede registrar datos técnicos de forma automática, como la
      dirección IP, el tipo de navegador y la hora de la visita, para seguridad y funcionamiento del servicio.
    </p>

    <h2>2. Cookies y almacenamiento</h2>
    <p>
      Este sitio <b>no usa cookies de publicidad ni de analítica</b>. Solo guarda en tu navegador tu elección
      del aviso de cookies. Los videos de YouTube se muestran con el modo de privacidad mejorada
      (youtube-nocookie.com) y <b>solo se cargan cuando pulsas reproducir</b>; en ese momento Google/YouTube
      puede usar cookies según su <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">política de privacidad</a>.
    </p>

    <h2>3. Enlaces a otros sitios</h2>
    <p>
      Esta página contiene enlaces a otros sitios (por ejemplo, nuestra página web, YouTube o Discord). Al
      abrirlos sales de este sitio y se aplican sus propias políticas. Algunos de esos sitios pueden mostrar
      anuncios de terceros, como Google AdSense, que utilizan cookies para mostrar anuncios. Puedes saber más
      en <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">cómo usa Google la información de los sitios que usan sus servicios</a> y
      gestionar la publicidad personalizada en <a href="https://adssettings.google.com" target="_blank" rel="noopener">Configuración de anuncios de Google</a>.
    </p>

    <h2>4. Privacidad de menores</h2>
    <p>
      No recogemos a sabiendas información personal de menores de 13 años (o de la edad mínima que fije la ley
      de su país). Si crees que nos han llegado datos de un menor, escríbenos y los eliminaremos.
    </p>

    <h2>5. Tus derechos</h2>
    <p>
      Puedes pedirnos información, corrección o eliminación de cualquier dato relacionado contigo. Como no
      guardamos datos personales de visitantes, normalmente no habrá nada que borrar, pero te responderemos igual.
    </p>

    <h2>6. Cambios</h2>
    <p>Podemos actualizar esta política. La fecha de arriba indica la última versión.</p>

    <h2>7. Contacto</h2>
    <p>Para cualquier duda sobre privacidad, escríbenos a <Email s={s} />.</p>
  </>
));

export { metadata };
export default Page;
