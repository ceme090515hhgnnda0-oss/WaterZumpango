// components/Footer.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Api } from '../services/api';
import { esCorreoValido } from '../utils/validaciones';
import Loader from './Loader';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [estado, setEstado] = useState('inactivo'); // inactivo | cargando | exito | error
  const [mensaje, setMensaje] = useState('');

  async function manejarEnvio(evento) {
    evento.preventDefault();

    if (!esCorreoValido(email)) {
      setEstado('error');
      setMensaje('Parece que a este correo le falta un @ o un dominio válido.');
      return;
    }

    setEstado('cargando');
    try {
      const respuesta = await Api.suscribirBoletin(email);
      setEstado('exito');
      setMensaje(respuesta.mensaje);
      setEmail('');
    } catch (error) {
      setEstado('error');
      setMensaje(error.message);
    }
  }

  return (
    <footer className="footer">
      <div className="contenedor footer-grid">
        <div>
          <div className="footer-logo"><span aria-hidden="true">💧</span> Waterzumpango</div>
          <p>Somos vecinas y vecinos de Zumpango cuidando juntos la Laguna y los mantos acuíferos que nos dan de beber. Organización sin ánimo de lucro.</p>
          <div className="redes">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Síguenos en Instagram">IG</a>
            <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="Síguenos en TikTok">TT</a>
            <a href="https://x.com" target="_blank" rel="noopener noreferrer" aria-label="Síguenos en X">X</a>
          </div>
        </div>

        <div>
          <h4>Huella hídrica</h4>
          <ul>
            <li><Link to="/huella-hidrica/que-es">¿Qué es?</Link></li>
            <li><Link to="/huella-hidrica/evaluacion">Evaluación hídrica</Link></li>
            <li><Link to="/huella-hidrica/glosario">Glosario</Link></li>
            <li><Link to="/huella-hidrica/preguntas-frecuentes">Preguntas frecuentes</Link></li>
          </ul>
        </div>

        <div>
          <h4>Herramientas</h4>
          <ul>
            <li><Link to="/herramientas/calculadora-personal">Calculadora personal</Link></li>
            <li><Link to="/herramientas/calculadora-ampliada">Calculadora ampliada</Link></li>
            <li><Link to="/herramientas/evaluacion-huella">Evaluación</Link></li>
            <li><Link to="/sobre-nosotros">Sobre nosotros</Link></li>
          </ul>
        </div>

        <div>
          <h4>Boletín semanal</h4>
          <p>Consejos para cuidar el agua en Zumpango, directo en tu correo.</p>
          <form className="form-boletin" onSubmit={manejarEnvio} noValidate>
            <label htmlFor="email-boletin" className="visually-hidden" style={{ position: 'absolute', left: '-9999px' }}>Correo electrónico</label>
            <input
              id="email-boletin" type="email" placeholder="tu@correo.com" value={email}
              onChange={(e) => setEmail(e.target.value)} required aria-describedby="mensaje-boletin"
            />
            <button type="submit" disabled={estado === 'cargando'} aria-label="Suscribirme al boletín">
              {estado === 'cargando' ? <Loader texto="Enviando..." /> : 'Suscribirme'}
            </button>
          </form>
          <p id="mensaje-boletin" style={{ marginTop: '0.6rem', fontSize: '0.85rem', color: estado === 'error' ? '#ffb4a8' : '#8fe3c0' }} aria-live="polite">
            {mensaje}
          </p>
        </div>
      </div>
      <div className="footer-inferior">
        <p>&copy; 2026 Waterzumpango · Comunidad de Zumpango, Estado de México. <a href="#aviso">Aviso de privacidad</a> | <a href="#terminos">Términos de uso</a></p>
      </div>
    </footer>
  );
}
