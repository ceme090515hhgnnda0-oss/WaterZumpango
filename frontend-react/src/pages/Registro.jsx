// pages/Registro.jsx
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Api } from '../services/api';
import { esCorreoValido, esPasswordValida, esNombreValido } from '../utils/validaciones';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';
// NOTA: tras registrarse, el backend ya deja la cookie de sesión activa, así
// que no hace falta volver a loguearse manualmente.

export default function Registro() {
  const [valores, setValores] = useState({ nombre: '', email: '', password: '', confirmar: '' });
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState('');
  const [cargando, setCargando] = useState(false);
  const [exito, setExito] = useState(false);
  const { establecerSesion } = useAuth();
  const navegar = useNavigate();

  function manejarCambio(evento) {
    const { name, value } = evento.target;
    setValores((anterior) => ({ ...anterior, [name]: value }));
  }

  function validar() {
    const nuevosErrores = {};
    if (!esNombreValido(valores.nombre)) nuevosErrores.nombre = 'Tu nombre solo puede tener letras y espacios (2 a 60 caracteres).';
    if (!esCorreoValido(valores.email)) nuevosErrores.email = 'Parece que a ese correo le falta un @ o un dominio válido.';
    if (!esPasswordValida(valores.password)) nuevosErrores.password = '¡Ups! Tu contraseña necesita al menos 8 caracteres, una mayúscula, una minúscula y un número.';
    if (valores.confirmar !== valores.password) nuevosErrores.confirmar = 'Las contraseñas no coinciden.';
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  }

  async function manejarEnvio(evento) {
    evento.preventDefault();
    setErrorGeneral('');
    if (!validar()) return;

    setCargando(true);
    try {
      const respuesta = await Api.registrar({ nombre: valores.nombre, email: valores.email, password: valores.password });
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
        <h1>Crea tu cuenta</h1>
        <p>Únete a la red Waterzumpango y empieza a medir tu impacto hídrico.</p>

        <form onSubmit={manejarEnvio} noValidate>
          <div className="campo">
            <label htmlFor="registro-nombre">Nombre completo</label>
            <input type="text" id="registro-nombre" name="nombre" value={valores.nombre} onChange={manejarCambio} placeholder="Tu nombre" maxLength={60} aria-invalid={!!errores.nombre} />
            {errores.nombre && <p className="mensaje-error">{errores.nombre}</p>}
          </div>
          <div className="campo">
            <label htmlFor="registro-email">Correo electrónico</label>
            <input type="email" id="registro-email" name="email" value={valores.email} onChange={manejarCambio} placeholder="tu@correo.com" aria-invalid={!!errores.email} />
            {errores.email && <p className="mensaje-error">{errores.email}</p>}
          </div>
          <div className="campo">
            <label htmlFor="registro-password">Contraseña</label>
            <input type="password" id="registro-password" name="password" value={valores.password} onChange={manejarCambio} placeholder="Mínimo 8 caracteres" maxLength={64} aria-invalid={!!errores.password} />
            <small>Al menos 8 caracteres, con una mayúscula, una minúscula y un número.</small>
            {errores.password && <p className="mensaje-error">{errores.password}</p>}
          </div>
          <div className="campo">
            <label htmlFor="registro-confirmar">Confirmar contraseña</label>
            <input type="password" id="registro-confirmar" name="confirmar" value={valores.confirmar} onChange={manejarCambio} placeholder="Repite tu contraseña" maxLength={64} aria-invalid={!!errores.confirmar} />
            {errores.confirmar && <p className="mensaje-error">{errores.confirmar}</p>}
          </div>

          {errorGeneral && <p className="mensaje-error" role="alert" style={{ marginBottom: '1rem' }}>{errorGeneral}</p>}
          {exito && <p className="mensaje-exito">¡Cuenta creada! Redirigiendo...</p>}

          <button type="submit" className="btn btn-primario" style={{ width: '100%' }} disabled={cargando}>
            {cargando ? <Loader texto="Creando cuenta..." /> : 'Crear cuenta'}
          </button>
        </form>

        <p className="auth-pie">¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
      </div>
    </div>
  );
}
