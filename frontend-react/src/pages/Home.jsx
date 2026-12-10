// pages/Home.jsx
import { Link } from 'react-router-dom';
import TarjetaEstadistica from '../components/TarjetaEstadistica';
import CarruselBlog from '../components/CarruselBlog';
import Testimonios from '../components/Testimonios';

export default function Home() {
  return (
    <>
      {/* ===== Hero ===== */}
      <section className="hero">
        <div className="contenedor">
          <h1>Cada gota de Zumpango cuenta. Únete al cambio.</h1>
          <p>
            Somos vecinas, vecinos, profesionales en huella hídrica y donantes de Zumpango que decidimos
            cuidar juntos nuestra Laguna y los mantos acuíferos que nos dan de beber. Somos una organización
            sin ánimo de lucro: dependemos de personas como tú para seguir adelante.
          </p>
          <div className="hero-botones">
            <Link to="/herramientas/calculadora-personal" className="btn btn-primario">Calcula tu huella hídrica</Link>
            <Link to="/huella-hidrica/que-es" className="btn btn-secundario">¿Qué es la huella hídrica?</Link>
          </div>
        </div>
      </section>

      {/* ===== El problema ===== */}
      <section className="seccion">
        <div className="contenedor">
          <div className="titulo-seccion">
            <h2>Lo que está pasando con nuestra agua</h2>
            <p>No es una cifra lejana: es la Laguna que vemos encogerse y el pozo que cada vez saca menos agua.</p>
          </div>

          <div className="grid-3">
            <TarjetaEstadistica numero="40%" texto="de la población mundial vive hoy en zonas con estrés hídrico severo." />
            <TarjetaEstadistica numero="70%" texto="del agua dulce disponible se usa en la producción agrícola." />
            <TarjetaEstadistica numero="2050" texto="año en que, de seguir así, la demanda de agua superará lo disponible." />
          </div>

          <div className="separador-grande"></div>

          <div className="grid-2">
            <div>
              <h3 style={{ color: 'var(--azul-profundo)', fontSize: '1.3rem', marginBottom: '0.8rem' }}>¿Por qué nos toca tan de cerca?</h3>
              <p>
                El Estado de México, y Zumpango en particular, dependen en buena medida de mantos acuíferos que
                llevan décadas sobreexplotados. La Laguna de Zumpango, que alguna vez fue un vaso regulador
                enorme, hoy enfrenta presión por el crecimiento urbano, la contaminación y el cambio en los
                patrones de lluvia. Esto no es un problema "de allá afuera": es nuestro pozo, nuestra llave,
                nuestra próxima generación.
              </p>
            </div>
            <img
              src="https://images.unsplash.com/photo-1541252260730-0412e8e2108e?q=80&w=800&auto=format&fit=crop"
              alt="Tierra agrietada por la sequía, representando la crisis hídrica en el Estado de México"
              style={{ borderRadius: 'var(--radio)', boxShadow: 'var(--sombra)' }}
            />
          </div>
        </div>
      </section>

      {/* ===== Soluciones (tono de amigo) ===== */}
      <section className="seccion seccion-alt">
        <div className="contenedor">
          <div className="titulo-seccion">
            <h2>Tips caseros, de amigo a amigo</h2>
            <p>Nada complicado: son cosas que puedes empezar a hacer hoy mismo, sin gastar un peso.</p>
          </div>

          <div className="grid-3">
            <article className="tarjeta">
              <img src="https://images.unsplash.com/photo-1507652313519-d4e9174996dd?q=80&w=600&auto=format&fit=crop" alt="Regadera abierta en un baño, ejemplo de ahorro de agua" loading="lazy" />
              <div className="tarjeta-cuerpo">
                <span className="etiqueta">En la ducha</span>
                <h3>5 minutos, te lo prometo</h3>
                <p>Pon una alarma si hace falta. Cerrar la llave mientras te enjabonas también suma más de lo que crees.</p>
              </div>
            </article>
            <article className="tarjeta">
              <img src="https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=600&auto=format&fit=crop" alt="Fregadero de cocina con verduras, ejemplo de ahorro de agua" loading="lazy" />
              <div className="tarjeta-cuerpo">
                <span className="etiqueta">En la cocina</span>
                <h3>Lava en recipiente, no bajo el chorro</h3>
                <p>Junta tus trastes y lávalos de una vez; el agua de cocción, además, le encanta a tus plantas.</p>
              </div>
            </article>
            <article className="tarjeta">
              <img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=600&auto=format&fit=crop" alt="Jardín con plantas resistentes a la sequía" loading="lazy" />
              <div className="tarjeta-cuerpo">
                <span className="etiqueta">En el jardín</span>
                <h3>Riega cuando el sol ya se metió</h3>
                <p>Así casi nada se evapora. Y si puedes, junta agua de lluvia: en Zumpango llueve más de lo que aprovechamos.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ===== Sección interactiva ===== */}
      <section className="seccion">
        <div className="contenedor">
          <div className="titulo-seccion">
            <h2>¿Y tú, cuánta agua gastas al día?</h2>
            <p>Tómate dos minutos. No hay respuestas "correctas", solo un punto de partida honesto.</p>
          </div>

          <div className="grid-2">
            <div className="tarjeta" style={{ padding: '1.8rem', textAlign: 'center' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.6rem' }}>💧 Calculadora de huella hídrica</h3>
              <p style={{ marginBottom: '1.3rem' }}>Cuéntanos tus hábitos en casa y te decimos, en litros, cuánta agua representan.</p>
              <Link to="/herramientas/calculadora-personal" className="btn btn-primario">Calcular ahora</Link>
            </div>
            <div className="tarjeta" style={{ padding: '1.8rem', textAlign: 'center' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.6rem' }}>📝 Mini-test: ¿qué tan sostenible eres?</h3>
              <p style={{ marginBottom: '1.3rem' }}>5 preguntas rápidas para saber, sin juicios, en qué punto estás.</p>
              <Link to="/herramientas/evaluacion-huella" className="btn btn-outline">Hacer el test</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Comunidad ===== */}
      <section className="seccion seccion-alt">
        <div className="contenedor">
          <div className="titulo-seccion">
            <h2>Lo que está haciendo nuestra comunidad</h2>
            <p>Historias reales de Zumpango, no casos de estudio de otro país.</p>
          </div>

          <CarruselBlog />

          <div className="separador-grande"></div>

          <div className="titulo-seccion" style={{ marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.4rem' }}>Voces que nos inspiran</h2>
          </div>
          <Testimonios />
        </div>
      </section>

      {/* ===== CTA final ===== */}
      <section className="cta-franja">
        <div className="contenedor">
          <h2>Súmate hoy, no mañana</h2>
          <p>Como donante, voluntario u organización, tu apoyo sostiene este trabajo. Empecemos juntos.</p>
          <Link to="/registro" className="btn btn-primario">Empieza a ahorrar hoy</Link>
        </div>
      </section>
    </>
  );
}
