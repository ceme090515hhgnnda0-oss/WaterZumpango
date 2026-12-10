// middleware/auth.js
// Maneja la sesión del usuario mediante JWT. El token se acepta de DOS formas
// (para cubrir tanto el navegador como pruebas con Postman/curl):
//   1) Cookie httpOnly "ww_token" (la que usa el frontend React: es la forma
//      "de verdad" de mantener la sesión, inmune a robo por XSS porque JS
//      del navegador no puede leerla).
//   2) Cabecera Authorization: Bearer <token> (para clientes de API externos).
const jwt = require('jsonwebtoken');

function extraerToken(req) {
  if (req.cookies && req.cookies.ww_token) return req.cookies.ww_token;
  const authHeader = req.headers['authorization'];
  return authHeader && authHeader.split(' ')[1];
}

// Verifica que la petición traiga una sesión válida (usuario logueado)
function verificarToken(req, res, next) {
  const token = extraerToken(req);

  if (!token) {
    return res.status(401).json({ ok: false, mensaje: 'Tu sesión no está activa. Inicia sesión para continuar.' });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.usuario = payload; // { id, email, rol }
    next();
  } catch (error) {
    return res.status(403).json({ ok: false, mensaje: 'Tu sesión expiró o no es válida. Inicia sesión de nuevo.' });
  }
}

// Verifica que, además de estar logueado, el usuario sea administrador
function verificarAdmin(req, res, next) {
  if (!req.usuario || req.usuario.rol !== 'admin') {
    return res.status(403).json({ ok: false, mensaje: 'No tienes permisos de administrador para esta acción.' });
  }
  next();
}

// Igual que verificarToken, pero no bloquea la petición si no hay sesión.
// Útil en rutas públicas que guardan datos extra cuando el usuario SÍ está logueado
// (ej. las calculadoras, que cualquiera puede usar, pero si hay sesión se guarda el historial).
function tokenOpcional(req, res, next) {
  const token = extraerToken(req);
  if (!token) {
    req.usuario = null;
    return next();
  }
  try {
    req.usuario = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    req.usuario = null;
  }
  next();
}

module.exports = { verificarToken, verificarAdmin, tokenOpcional };
