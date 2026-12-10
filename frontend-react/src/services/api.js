// services/api.js
// Punto único de comunicación con el backend. Nota de seguridad: aunque este
// cliente valida en el navegador antes de enviar (regex, límites de
// caracteres), el backend vuelve a validar TODO desde cero — el frontend
// nunca es la última línea de defensa, solo mejora la experiencia del usuario.
//
// La sesión viaja en una cookie httpOnly (ww_token), así que TODAS las
// peticiones se mandan con `credentials: 'include'` para que el navegador la
// adjunte automáticamente — no hace falta guardar ni mandar el token a mano.

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://https://waterzumpango-9yg8.onrender.com/:4000/api';

async function peticion(ruta, metodo = 'GET', datos = null) {
  let respuesta;
  try {
    respuesta = await fetch(`${API_BASE_URL}${ruta}`, {
      method: metodo,
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include', // envía/recibe la cookie de sesión aunque front y back vivan en dominios distintos
      body: datos ? JSON.stringify(datos) : undefined
    });
  } catch (errorRed) {
    // El servidor no respondió (caído, sin internet, CORS bloqueado, etc.)
    throw new Error('No pudimos conectar con el servidor. Revisa tu conexión e intenta de nuevo.');
  }

  const cuerpo = await respuesta.json().catch(() => ({}));
  if (!respuesta.ok) {
    throw new Error(cuerpo.mensaje || 'Tuvimos un problemita al procesar tu solicitud.');
  }
  return cuerpo;
}

function aQueryString(parametros = {}) {
  const limpio = Object.fromEntries(Object.entries(parametros).filter(([, v]) => v !== undefined && v !== null && v !== ''));
  const query = new URLSearchParams(limpio).toString();
  return query ? `?${query}` : '';
}

export const Api = {
  // --- Autenticación / sesión ---
  registrar: (datos) => peticion('/auth/registro', 'POST', datos),
  login: (datos) => peticion('/auth/login', 'POST', datos),
  perfil: () => peticion('/auth/perfil', 'GET'),
  logout: () => peticion('/auth/logout', 'POST'),

  // --- Home (público) ---
  listarBlog: () => peticion('/blog?limite=3', 'GET'),
  listarTestimonios: () => peticion('/testimonios', 'GET'),
  suscribirBoletin: (email) => peticion('/boletin', 'POST', { email }),

  // --- Calculadoras ---
  calcularPersonal: (datos) => peticion('/calculadora/personal', 'POST', datos),
  calcularAmpliada: (datos) => peticion('/calculadora/ampliada', 'POST', datos),

  // --- Web app 1: Mi historial de huella hídrica (usuario logueado) ---
  obtenerHistorial: (tipo) => peticion(`/calculadora/historial${aQueryString({ tipo })}`, 'GET'),
  eliminarHistorial: (id) => peticion(`/calculadora/historial/${id}`, 'DELETE'),

  // --- Web app 2: Gestión de blog (admin, CRUD completo + filtros) ---
  listarBlogAdmin: (filtros) => peticion(`/blog/admin/todos${aQueryString(filtros)}`, 'GET'),
  crearArticulo: (datos) => peticion('/blog', 'POST', datos),
  actualizarArticulo: (id, datos) => peticion(`/blog/${id}`, 'PUT', datos),
  eliminarArticulo: (id) => peticion(`/blog/${id}`, 'DELETE'),

  // --- Web app 3: Gestión de testimonios (admin, CRUD completo + filtros) ---
  listarTestimoniosAdmin: (filtros) => peticion(`/testimonios/admin/todos${aQueryString(filtros)}`, 'GET'),
  crearTestimonio: (datos) => peticion('/testimonios', 'POST', datos),
  actualizarTestimonio: (id, datos) => peticion(`/testimonios/${id}`, 'PUT', datos),
  eliminarTestimonio: (id) => peticion(`/testimonios/${id}`, 'DELETE')
};
