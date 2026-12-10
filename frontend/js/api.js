// js/api.js
// Punto único para hablar con el backend por HTTP (fetch), sin recargar la página.

const URL_LOCAL = 'http://localhost:4000/api';
// Cuando despliegues el backend en Render, pega aquí su URL pública (manteniendo '/api' al final):
const URL_RENDER = 'https://waterzumpango-9yg8.onrender.com/api';

const esEntornoLocal =
  window.location.hostname === 'localhost' ||
  window.location.hostname === '127.0.0.1' ||
  window.location.protocol === 'file:';

const API_BASE_URL = esEntornoLocal ? URL_LOCAL : URL_RENDER;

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

  let respuesta;
  try {
    respuesta = await fetch(`${API_BASE_URL}${ruta}`, opciones);
  } catch (errorRed) {
    throw new Error('No se pudo conectar con el servidor. Si está iniciando en Render, espera unos segundos e intenta de nuevo.');
  }

  const cuerpo = await respuesta.json().catch(() => ({}));

  if (respuesta.status === 401 && conToken) {
    localStorage.removeItem('ww_token');
    localStorage.removeItem('ww_nombre');
    const enSubcarpeta =
      window.location.pathname.includes('/herramientas/') ||
      window.location.pathname.includes('/huella-hidrica/');
    window.location.replace(enSubcarpeta ? '../login.html' : 'login.html');
    throw new Error('Tu sesión ha expirado. Inicia sesión nuevamente.');
  }

  if (!respuesta.ok) {
    const error = new Error(cuerpo.mensaje || 'Ocurrió un error en la petición.');
    error.detalles = cuerpo;
    throw error;
  }

  return cuerpo;
}

// Objeto con todos los endpoints mapeados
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
