import { docPage, who, Email, updated } from '../Doc';

const { metadata, Page } = docPage('Términos de uso', (s) => (
  <>
    <p><b>Última actualización:</b> {updated}</p>
    <p>Al usar <b>{s.title}</b> aceptas estos términos. Si no estás de acuerdo, por favor no uses el sitio.</p>

    <h2>1. Qué es este sitio</h2>
    <p>
      Es una página de enlaces de <b>{who(s)}</b> para su comunidad. Reúne accesos a su página web, redes
      sociales y contenido. Es gratuita y no requiere registro.
    </p>

    <h2>2. Enlaces externos</h2>
    <p>
      Los botones e imágenes llevan a sitios de terceros. No controlamos su contenido ni sus políticas y no
      somos responsables de ellos. Revisa sus términos antes de usarlos.
    </p>

    <h2>3. Uso correcto</h2>
    <p>No intentes dañar el sitio, alterar los contadores de clics ni acceder a zonas restringidas.</p>

    <h2>4. Roblox</h2>
    <p>
      Este sitio <b>no está afiliado, patrocinado ni aprobado por Roblox Corporation</b>. "Roblox" es una marca
      de su respectivo propietario y se menciona solo para describir el contenido de la comunidad.
    </p>

    <h2>5. Contenido</h2>
    <p>
      Los textos, imágenes y logotipos propios pertenecen a {who(s)}. Las marcas de terceros pertenecen a sus
      dueños.
    </p>

    <h2>6. Sin garantías</h2>
    <p>El sitio se ofrece "tal cual". Podemos cambiar o retirar enlaces en cualquier momento.</p>

    <h2>7. Contacto</h2>
    <p>Dudas sobre estos términos: <Email s={s} />.</p>
  </>
));

export { metadata };
export default Page;
