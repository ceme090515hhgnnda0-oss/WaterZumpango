// pages/huella-hidrica/QueEs.jsx
import { Link } from 'react-router-dom';

export default function QueEs() {
  return (
    <>
      <section className="seccion">
        <div className="contenedor grid-2">
          <div>
            <span className="etiqueta">Huella hídrica</span>
            <h1 style={{ color: 'var(--azul-profundo)', fontSize: '1.7rem', margin: '0.8rem 0 1rem' }}>¿Qué es una huella hídrica?</h1>
            <p style={{ marginBottom: '1rem' }}>
              Es, en pocas palabras, toda el agua que usas, aunque no la veas. No solo la que sale de tu llave:
              también la que se usó para cultivar lo que comes, fabricar tu ropa o producir lo que compras.
            </p>
            <p style={{ marginBottom: '1rem' }}>
              Se divide en tres tipos: la huella <strong>azul</strong> (agua de ríos, lagos y pozos, como la
              Laguna de Zumpango), la huella <strong>verde</strong> (agua de lluvia que usan los cultivos) y la
              huella <strong>gris</strong> (el agua necesaria para diluir la contaminación que generamos).
            </p>
            <p>Conocer la tuya es el primer paso para decidir, con información real, qué cambiar.</p>
            <Link to="/herramientas/calculadora-personal" className="btn btn-primario" style={{ marginTop: '1.3rem' }}>Calcula tu huella hídrica</Link>
          </div>
          <img
            src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=800&auto=format&fit=crop"
            alt="Gota de agua cayendo sobre una superficie, representando la huella hídrica"
            style={{ borderRadius: 'var(--radio)', boxShadow: 'var(--sombra)' }}
          />
        </div>
      </section>

      <section className="seccion seccion-alt">
        <div className="contenedor">
          <div className="titulo-seccion"><h2>Los tres tipos de huella hídrica</h2></div>
          <div className="grid-3">
            <div className="tarjeta-stat" style={{ borderTopColor: '#0e7bb2' }}>
              <p style={{ fontSize: '1.8rem' }} aria-hidden="true">🔵</p>
              <h3 style={{ color: 'var(--azul-profundo)', margin: '0.5rem 0' }}>Azul</h3>
              <p>Agua superficial y subterránea usada en producción e irrigación, como la de nuestra propia Laguna.</p>
            </div>
            <div className="tarjeta-stat" style={{ borderTopColor: '#1fa37a' }}>
              <p style={{ fontSize: '1.8rem' }} aria-hidden="true">🟢</p>
              <h3 style={{ color: 'var(--azul-profundo)', margin: '0.5rem 0' }}>Verde</h3>
              <p>Agua de lluvia almacenada en el suelo, clave para los cultivos de la región.</p>
            </div>
            <div className="tarjeta-stat" style={{ borderTopColor: '#7a7a7a' }}>
              <p style={{ fontSize: '1.8rem' }} aria-hidden="true">⚪</p>
              <h3 style={{ color: 'var(--azul-profundo)', margin: '0.5rem 0' }}>Gris</h3>
              <p>El agua que haría falta para "limpiar" la contaminación que generamos.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
