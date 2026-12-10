// middleware/seguridad.js
// Configuración centralizada de los middlewares de seguridad del servidor.
// Se agrupan aquí para que server.js quede limpio y para poder explicarlos
// de un vistazo en la defensa oral.

const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { validationResult } = require('express-validator');
const logger = require('../utils/logger');

// Cabeceras HTTP de seguridad (protege contra clickjacking, sniffing de MIME,
// fuerza HTTPS en producción, oculta la cabecera "X-Powered-By: Express", etc.)
const cabecerasSeguras = helmet();

// Limita los intentos de login/registro: máximo 10 intentos cada 15 minutos
// por IP. Es la primera barrera contra ataques de fuerza bruta (parte de
// "preparar el sitio para pruebas de hackeo").
const limitadorAuth = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, mensaje: 'Demasiados intentos. Por tu seguridad, espera unos minutos antes de volver a intentarlo.' },
  handler: (req, res, next, opciones) => {
    logger.advertencia('Límite de intentos de autenticación excedido', { ip: req.ip, ruta: req.originalUrl });
    res.status(429).json(opciones.message);
  }
});

// Límite más laxo para el resto de la API (evita abuso/scraping sin estorbar el uso normal)
const limitadorGeneral = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, mensaje: 'Estás haciendo demasiadas peticiones. Intenta de nuevo en unos minutos.' }
});

// Traduce los errores de express-validator a nuestro formato JSON uniforme,
// con código HTTP 400 y un mensaje amigable (nunca una página de error nativa).
function validarResultado(req, res, next) {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(400).json({
      ok: false,
      mensaje: errores.array()[0].msg, // el primer mensaje amigable, para no saturar al usuario
      errores: errores.array()
    });
  }
  next();
}

module.exports = { cabecerasSeguras, limitadorAuth, limitadorGeneral, validarResultado };
