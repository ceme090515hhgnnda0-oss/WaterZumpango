// context/AuthContext.jsx
// La sesión vive en una cookie httpOnly que pone el backend (ww_token): el
// frontend NUNCA guarda el token — ni en localStorage ni en una variable —
// porque JavaScript ni siquiera puede leer esa cookie (así se protege contra
// robo de sesión por XSS). Para saber "¿sigo logueado?", el frontend
// simplemente le pregunta al backend (GET /auth/perfil), que automáticamente
// recibe la cookie en cada petición gracias a credentials:'include'.
import { createContext, useContext, useEffect, useState } from 'react';
import { Api } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [cargandoSesion, setCargandoSesion] = useState(true);

  // Al cargar la SPA (o al refrescar la página), se valida si la cookie de
  // sesión sigue siendo válida. Esto es lo que hace que la sesión "sobreviva"
  // a un refresh sin depender de nada guardado en el navegador por JS.
  useEffect(() => {
    let activo = true;
    Api.perfil()
      .then(({ usuario }) => { if (activo) setUsuario(usuario); })
      .catch(() => { if (activo) setUsuario(null); })
      .finally(() => { if (activo) setCargandoSesion(false); });
    return () => { activo = false; };
  }, []);

  function establecerSesion(datosUsuario) {
    setUsuario(datosUsuario);
  }

  async function cerrarSesion() {
    try {
      await Api.logout(); // borra la cookie también del lado del servidor
    } catch (error) {
      // aunque falle la llamada de red, igual limpiamos el estado local
    }
    setUsuario(null);
  }

  return (
    <AuthContext.Provider value={{ usuario, cargandoSesion, establecerSesion, cerrarSesion }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const contexto = useContext(AuthContext);
  if (!contexto) throw new Error('useAuth debe usarse dentro de <AuthProvider>');
  return contexto;
}
