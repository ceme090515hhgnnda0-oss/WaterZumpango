// pages/huella-hidrica/Glosario.jsx
import Acordeon from '../../components/Acordeon';

const TERMINOS = [
  { titulo: 'Huella hídrica', contenido: 'Toda el agua, visible e invisible, usada para producir lo que consumes: desde tu ducha hasta tu ropa y tu comida.' },
  { titulo: 'Agua virtual', contenido: 'El agua "escondida" detrás de un producto: por ejemplo, la que se necesitó para producir un kilo de carne o una playera.' },
  { titulo: 'Huella hídrica azul', contenido: 'Agua superficial y subterránea usada en la cadena de producción, como la que extraemos de pozos y de la Laguna de Zumpango.' },
  { titulo: 'Huella hídrica verde', contenido: 'Agua de lluvia que usan los cultivos directamente del suelo, sin necesidad de riego.' },
  { titulo: 'Huella hídrica gris', contenido: 'El volumen de agua necesario para diluir y asimilar la contaminación que un proceso genera.' },
  { titulo: 'Estrés hídrico', contenido: 'Cuando la demanda de agua de una región supera lo disponible, o cuando su mala calidad limita su uso, como ocurre en varias zonas del Estado de México.' },
  { titulo: 'Manto acuífero', contenido: 'Capa subterránea de roca o suelo que almacena agua dulce. Los acuíferos del Valle de México llevan años sobreexplotados.' }
];

export default function Glosario() {
  return (
    <section className="seccion">
      <div className="contenedor" style={{ maxWidth: '800px' }}>
        <div className="titulo-seccion">
          <h1 style={{ color: 'var(--azul-profundo)', fontSize: '1.7rem' }}>Glosario de huella hídrica</h1>
          <p>Términos clave, explicados sin tecnicismos. Toca cada uno para ver su definición.</p>
        </div>
        <Acordeon items={TERMINOS} />
      </div>
    </section>
  );
}
