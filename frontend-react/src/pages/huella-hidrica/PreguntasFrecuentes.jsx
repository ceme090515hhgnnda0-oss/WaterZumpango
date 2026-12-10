// pages/huella-hidrica/PreguntasFrecuentes.jsx
import Acordeon from '../../components/Acordeon';

const PREGUNTAS = [
  { titulo: '¿Qué es la huella hídrica?', contenido: 'Es la cantidad total de agua, directa e indirecta, que usas para vivir: desde tu ducha hasta lo que comes y compras.' },
  { titulo: '¿Cómo calculo mi huella hídrica personal?', contenido: 'Con nuestra calculadora personal: solo cuéntanos tus hábitos en casa y hacemos el cálculo por ti, al instante.' },
  { titulo: '¿Por qué importa reducirla si vivo en Zumpango?', contenido: 'Porque dependemos de mantos acuíferos ya presionados y de una Laguna que necesita respiro. Cada reducción local ayuda de verdad.' },
  { titulo: '¿Waterzumpango es una organización sin ánimo de lucro?', contenido: 'Sí. Dependemos de donantes y organizaciones colaboradoras para sostener nuestros programas educativos.' },
  { titulo: '¿Necesito una cuenta para usar las calculadoras?', contenido: 'No es obligatorio, pero si inicias sesión guardamos tu historial para que veas tu progreso con el tiempo.' },
  { titulo: '¿Cómo apoyo como donante u organización?', contenido: 'Regístrate en la plataforma y, desde tu cuenta, podrás escribirnos para conocer nuestras opciones de colaboración.' }
];

export default function PreguntasFrecuentes() {
  return (
    <section className="seccion">
      <div className="contenedor" style={{ maxWidth: '800px' }}>
        <div className="titulo-seccion">
          <h1 style={{ color: 'var(--azul-profundo)', fontSize: '1.7rem' }}>Preguntas frecuentes</h1>
          <p>Las dudas que más nos comparten los vecinos de Zumpango.</p>
        </div>
        <Acordeon items={PREGUNTAS} />
      </div>
    </section>
  );
}
