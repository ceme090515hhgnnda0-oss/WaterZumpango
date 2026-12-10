// middleware/manejadorErrores.js
// Último eslabón de la cadena: AQUÍ, y solo aquí, se decide qué ve el usuario
// cuando algo sale mal. Nunca se expone un stack trace ni una página de error
// nativa de Node/Express; siempre se responde JSON con un código HTTP correcto.
//
//  - Si el error es un ErrorAplicacion (controlado por un servicio), se usa
//    su propio código HTTP y su mensaje ya es amigable: se loguea como
//    información, no como fallo del servidor.
//  - Si es cualquier otro error (una excepción real: la base de datos se
//    cayó, un bug, etc.), se responde 500 con un mensaje genérico y
//    empático, y el detalle técnico completo se guarda en backend/logs/error.log
//    para que el equipo lo revise, nunca se lo mandamos al cliente.

const logger = require('../utils/logger');

function manejadorErrores(error, req, res, next) {
  // Error "esperado" y ya traducido a lenguaje humano por la capa de servicio
  if (error.esControlado) {
    logger.info(`Error controlado (${error.codigoHttp}) en ${req.method} ${req.originalUrl}: ${error.message}`);
    return res.status(error.codigoHttp).json({ ok: false, mensaje: error.message });
  }

  // Errores típicos de JSON mal formado enviado por el cliente
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ ok: false, mensaje: 'No pudimos leer los datos enviados. Verifica el formato e intenta de nuevo.' });
  }

  // Cualquier otra cosa es una falla real del servidor: se registra completa en el log...
  logger.error(`Error no controlado en ${req.method} ${req.originalUrl}`, error);

  // ...pero al usuario solo le llega un mensaje amigable, nunca detalles internos
  return res.status(500).json({
    ok: false,
    mensaje: 'Tuvimos un problemita al procesar tu solicitud. Ya lo sabemos y estamos trabajando en ello, intenta de nuevo en un momento.'
  });
}

// Ruta no encontrada (404) — también en formato JSON uniforme
function rutaNoEncontrada(req, res) {
  res.status(404).json({ ok: false, mensaje: 'No encontramos lo que buscas en nuestra API.' });
}

module.exports = { manejadorErrores, rutaNoEncontrada };
