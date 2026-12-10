// pages/Login.jsx
import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Api } from '../services/api';
import { esCorreoValido } from '../utils/validaciones';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';

// Lee una cookie por su nombre (se usa para precargar el correo "recordado").
function leerCookie(nombre) {
  const match = document.cookie.match(new RegExp(`(?:^|; )${nombre}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : '';
}

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [recordarme, setRecordarme] = useState(false);
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState('');
  const [cargando, setCargando] = useState(false);
  const [exito, setExito] = useState(false);
  const { establecerSesion } = useAuth();
  const navegar = useNavigate();

  // Si el usuario marcó "recordarme" la vez pasada, precargamos su correo
  useEffect(() => {
    const correoGuardado = leerCookie('ww_recordar_email');
    if (correoGuardado) {
      setEmail(correoGuardado);
      setRecordarme(true);
    }
  }, []);

  function validar() {
    const nuevosErrores = {};
    if (!esCorreoValido(email)) nuevosErrores.email = 'Parece que a este correo le falta un @ o un dominio válido.';
    if (password.length < 1) nuevosErrores.password = 'Escribe tu contraseña para continuar.';
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  }

  async function manejarEnvio(evento) {
    evento.preventDefault();
    setErrorGeneral('');
    if (!validar()) return;

    setCargando(true);
    try {
      const respuesta = await Api.login({ email, password, recordarme });
      establecerSesion(respuesta.usuario);
      setExito(true);
      setTimeout(() => navegar('/'), 900);
    } catch (error) {
      setErrorGeneral(error.message);
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-caja">
        <h1>Inicia sesión</h1>
        <p>Qué bueno verte de nuevo por aquí.</p>

        <form onSubmit={manejarEnvio} noValidate>
          <div className="campo">
            <label htmlFor="login-email">Correo electrónico</label>
            <input type="email" id="login-email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="tu@correo.com" aria-invalid={!!errores.email} />
            {errores.email && <p className="mensaje-error">{errores.email}</p>}
          </div>
          <div className="campo">
            <label htmlFor="login-password">Contraseña</label>
            <input type="password" id="login-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" aria-invalid={!!errores.password} />
            {errores.password && <p className="mensaje-error">{errores.password}</p>}
          </div>

          <div className="campo" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input
              type="checkbox" id="login-recordarme" checked={recordarme}
              onChange={(e) => setRecordarme(e.target.checked)}
              style={{ width: 'auto' }}
            />
            <label htmlFor="login-recordarme" style={{ marginBottom: 0, fontWeight: 400 }}>Recordar mi correo en este dispositivo</label>
          </div>

          {errorGeneral && <p className="mensaje-error" role="alert" style={{ marginBottom: '1rem' }}>{errorGeneral}</p>}
          {exito && <p className="mensaje-exito">¡Bienvenido/a de nuevo! Redirigiendo...</p>}

          <button type="submit" className="btn btn-primario" style={{ width: '100%' }} disabled={cargando}>
            {cargando ? <Loader texto="Ingresando..." /> : 'Iniciar sesión'}
          </button>
        </form>

        <p className="auth-pie">¿Aún no tienes cuenta? <Link to="/registro">Regístrate aquí</Link></p>
      </div>
    </div>
  );
}
