// pages/SobreNosotros.jsx
import { Link } from 'react-router-dom';

export default function SobreNosotros() {
  return (
    <>
      <section className="hero" style={{ minHeight: '46vh' }}>
        <div className="contenedor">
          <h1>Sobre nosotros</h1>
          <p>Somos Waterzumpango: gente de aquí, cuidando el agua de aquí.</p>
        </div>
      </section>

      <section className="seccion">
        <div className="contenedor grid-2">
          <div>
            <h2 style={{ color: 'var(--azul-profundo)', fontSize: '1.5rem', marginBottom: '1rem' }}>Nuestra historia</h2>
            <p style={{ marginBottom: '1rem' }}>
              Empezamos como un grupo pequeño de vecinos y profesionales en huella hídrica, preocupados por lo
              que veíamos en la Laguna de Zumpango: menos agua, más presión sobre los mantos acuíferos, y muy
              poca información accesible para la gente del municipio.
            </p>
            <p style={{ marginBottom: '1rem' }}>
              Lo que empezó como pláticas en la plaza se volvió talleres escolares, y después una red de
              organizaciones y donantes que hoy sostiene esta plataforma: herramientas gratuitas para que
              cualquier persona en Zumpango —y en el Estado de México— entienda y reduzca su huella hídrica.
            </p>
            <p>Seguimos siendo chiquitos frente al problema, pero creemos en sumar una gota a la vez.</p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?q=80&w=800&auto=format&fit=crop"
            alt="Grupo de voluntarios trabajando juntos por el cuidado del agua"
            style={{ borderRadius: 'var(--radio)', boxShadow: 'var(--sombra)' }}
          />
        </div>
      </section>

      <section className="seccion seccion-alt">
        <div className="contenedor">
          <div className="titulo-seccion">
            <h2>Lo que nos mueve</h2>
          </div>
          <div className="grid-3">
            <article className="tarjeta">
              <img src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=600&auto=format&fit=crop" alt="Taller comunitario de educación ambiental" loading="lazy" />
              <div className="tarjeta-cuerpo"><h3>Educar</h3><p>Hacer accesible la huella hídrica con herramientas claras, sin tecnicismos innecesarios.</p></div>
            </article>
            <article className="tarjeta">
              <img src="https://images.unsplash.com/photo-1532094349884-543bc11b234d?q=80&w=600&auto=format&fit=crop" alt="Persona midiendo el consumo de agua" loading="lazy" />
              <div className="tarjeta-cuerpo"><h3>Medir</h3><p>Calculadoras confiables para que sepas, con números reales, cuál es tu impacto.</p></div>
            </article>
            <article className="tarjeta">
              <img src="https://images.unsplash.com/photo-1498925008800-019c6d59d909?q=80&w=600&auto=format&fit=crop" alt="Comunidad trabajando en un proyecto de captación de agua" loading="lazy" />
              <div className="tarjeta-cuerpo"><h3>Actuar</h3><p>Proyectos locales de captación y conservación, en alianza con escuelas y autoridades.</p></div>
            </article>
          </div>
        </div>
      </section>

      <section className="cta-franja">
        <div className="contenedor">
          <h2>¿Nos ayudas a seguir?</h2>
          <p>Como organización sin ánimo de lucro, cada donativo y cada hora de voluntariado hace la diferencia en Zumpango.</p>
          <Link to="/registro" className="btn btn-primario">Únete al cambio</Link>
        </div>
      </section>
    </>
  );
}
