// controllers/auth.controller.js
// Capa HTTP: solo traduce petición -> servicio -> respuesta JSON.
// Toda la lógica real vive en services/auth.service.js.
const authService = require('../services/auth.service');
const asyncHandler = require('../utils/asyncHandler');
const { establecerCookieSesion, limpiarCookieSesion, establecerCookieRecordar, limpiarCookieRecordar } = require('../utils/cookies');

const registrar = asyncHandler(async (req, res) => {
  const { token, usuario } = await authService.registrar(req.body);
  establecerCookieSesion(res, token); // la sesión queda activa de inmediato, sin pedir login aparte
  res.status(201).json({ ok: true, mensaje: 'Cuenta creada correctamente.', usuario });
});

const login = asyncHandler(async (req, res) => {
  const { token, usuario } = await authService.iniciarSesion(req.body);
  establecerCookieSesion(res, token);

  // "Recordarme": guarda el correo (nunca la contraseña) en una cookie de 30 días
  // para precargar el campo de email la próxima vez que la persona visite el login.
  if (req.body.recordarme) {
    establecerCookieRecordar(res, usuario.email);
  } else {
    limpiarCookieRecordar(res);
  }

  res.json({ ok: true, mensaje: 'Inicio de sesión exitoso.', usuario });
});

const perfil = asyncHandler(async (req, res) => {
  const usuario = await authService.obtenerPerfil(req.usuario.id);
  res.json({ ok: true, usuario });
});

// Cierra la sesión del lado del servidor: borra la cookie httpOnly, así que
// aunque alguien tuviera una copia del token, dejaría de llegar en automático.
const logout = asyncHandler(async (req, res) => {
  limpiarCookieSesion(res);
  res.json({ ok: true, mensaje: 'Sesión cerrada correctamente.' });
});

module.exports = { registrar, login, perfil, logout };
