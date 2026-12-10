// js/api.js
// Punto único para hablar con el backend por HTTP (fetch), sin recargar la página.

const API_BASE_URL = 'http://localhost:4000/api';

/**
 * Hace una petición a la API y devuelve el JSON ya parseado.
 * @param {string} ruta - ej. '/auth/login'
 * @param {string} metodo - GET, POST, PUT, DELETE
 * @param {object|null} datos - cuerpo de la petición
 * @param {boolean} conToken - si debe enviar el token guardado en localStorage
 */
async function peticionApi(ruta, metodo = 'GET', datos = null, conToken = false) {
  const headers = { 'Content-Type': 'application/json' };

  if (conToken) {
    const token = localStorage.getItem('ww_token');
    if (token) headers['Authorization'] = `Bearer ${token}`;
  }

  const opciones = { method: metodo, headers };
  if (datos) opciones.body = JSON.stringify(datos);

  const respuesta = await fetch(`${API_BASE_URL}${ruta}`, opciones);
  const cuerpo = await respuesta.json().catch(() => ({}));

  if (!respuesta.ok) {
    const error = new Error(cuerpo.mensaje || 'Ocurrió un error en la petición.');
    error.detalles = cuerpo;
    throw error;
  }
  return cuerpo;
}

// Pequeño objeto con todos los endpoints ya mapeados, para usarlos cómodamente
const ApiWaterzumpango = {
  registrar: (datos) => peticionApi('/auth/registro', 'POST', datos),
  login: (datos) => peticionApi('/auth/login', 'POST', datos),
  perfil: () => peticionApi('/auth/perfil', 'GET', null, true),

  listarBlog: () => peticionApi('/blog?limite=3', 'GET'),
  listarTestimonios: () => peticionApi('/testimonios', 'GET'),

  suscribirBoletin: (email) => peticionApi('/boletin', 'POST', { email }),

  calcularPersonal: (datos) => peticionApi('/calculadora/personal', 'POST', datos, true),
  calcularAmpliada: (datos) => peticionApi('/calculadora/ampliada', 'POST', datos, true)
};
