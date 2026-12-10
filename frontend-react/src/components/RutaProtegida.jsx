// components/RutaProtegida.jsx
// Envuelve páginas que requieren sesión (y, opcionalmente, rol de admin).
// Mientras se valida la cookie de sesión muestra un loader; si no hay sesión,
// redirige a /login; si se requiere admin y el usuario no lo es, muestra un
// mensaje amigable en vez de dejarlo pasar (autorización también en el cliente,
// aunque la verdadera barrera de seguridad vive en el backend).
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loader from './Loader';

export default function RutaProtegida({ children, soloAdmin = false }) {
  const { usuario, cargandoSesion } = useAuth();

  if (cargandoSesion) {
    return (
      <section className="seccion texto-centrado">
        <div className="contenedor"><Loader texto="Verificando tu sesión..." /></div>
      </section>
    );
  }

  if (!usuario) {
    return <Navigate to="/login" replace />;
  }

  if (soloAdmin && usuario.rol !== 'admin') {
    return (
      <section className="seccion texto-centrado">
        <div className="contenedor">
          <h1 style={{ color: 'var(--azul-profundo)' }}>Esta sección es solo para el equipo administrador</h1>
          <p>Si crees que deberías tener acceso, contáctanos.</p>
        </div>
      </section>
    );
  }

  return children;
}
