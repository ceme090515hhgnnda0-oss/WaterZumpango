// pages/huella-hidrica/Evaluacion.jsx
import { Link } from 'react-router-dom';

export default function Evaluacion() {
  return (
    <>
      <section className="seccion">
        <div className="contenedor grid-2">
          <img
            src="https://images.unsplash.com/photo-1581093588401-fbb62a02f120?q=80&w=800&auto=format&fit=crop"
            alt="Persona analizando datos de consumo de agua en una computadora"
          />
          <div>
            <span className="etiqueta">Huella hídrica</span>
            <h1 style={{ color: 'var(--azul-profundo)', fontSize: '1.7rem', margin: '0.8rem 0 1rem' }}>¿Qué es la evaluación hídrica?</h1>
            <p style={{ marginBottom: '1rem' }}>
              No basta con saber cuántos litros usas: la evaluación hídrica analiza si ese consumo es
              sostenible para el lugar donde vives. No es lo mismo gastar 300 litros al día donde sobra agua,
              que gastarlos en una zona como Zumpango, con mantos acuíferos ya presionados.
            </p>
            <p>
              Nuestra <Link to="/herramientas/evaluacion-huella" style={{ color: 'var(--azul-principal)', fontWeight: 700 }}>herramienta de evaluación</Link> te
              ayuda a entender tu resultado en ese contexto local, no en el vacío.
            </p>
          </div>
        </div>
      </section>

      <section className="seccion seccion-alt">
        <div className="contenedor">
          <div className="titulo-seccion"><h2>Así evaluamos tu huella</h2></div>
          <div className="grid-4">
            <div className="tarjeta-stat"><div className="numero">1</div><p>Definimos el alcance: tú, tu familia o tu escuela.</p></div>
            <div className="tarjeta-stat"><div className="numero">2</div><p>Medimos tu huella azul, verde y gris.</p></div>
            <div className="tarjeta-stat"><div className="numero">3</div><p>La comparamos con la disponibilidad real en Zumpango.</p></div>
            <div className="tarjeta-stat"><div className="numero">4</div><p>Te damos pasos concretos para reducirla.</p></div>
          </div>
        </div>
      </section>

      <section className="cta-franja">
        <div className="contenedor">
          <h2>Haz tu propia evaluación</h2>
          <p>Te toma menos de lo que crees, y te vas con recomendaciones hechas a tu medida.</p>
          <Link to="/herramientas/evaluacion-huella" className="btn btn-primario">Ir a la herramienta</Link>
        </div>
      </section>
    </>
  );
}
