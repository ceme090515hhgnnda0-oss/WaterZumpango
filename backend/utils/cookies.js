// utils/cookies.js
// Centraliza la configuración de las cookies de sesión, para no repetir las
// mismas opciones de seguridad en cada controlador.

const DOS_HORAS_MS = 2 * 60 * 60 * 1000;
const TREINTA_DIAS_MS = 30 * 24 * 60 * 60 * 1000;

const opcionesBase = {
  httpOnly: true, // JavaScript del navegador NO puede leerla (mitiga robo de token por XSS)
  secure: process.env.NODE_ENV === 'production', // solo viaja por HTTPS en producción
  sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax' // 'none' permite front y back en dominios distintos (producción)
};

// Cookie de SESIÓN: guarda el JWT. Es la que realmente mantiene la sesión
// activa entre recargas de página, sin que el frontend tenga que guardar
// nada por su cuenta en localStorage.
function establecerCookieSesion(res, token) {
  res.cookie('ww_token', token, { ...opcionesBase, maxAge: DOS_HORAS_MS });
}

function limpiarCookieSesion(res) {
  res.clearCookie('ww_token', opcionesBase);
}

// Cookie de "RECORDARME": no es sensible (solo el correo), no es httpOnly
// porque el frontend la lee con document.cookie para precargar el campo de
// email en el siguiente inicio de sesión. Dura 30 días.
function establecerCookieRecordar(res, email) {
  res.cookie('ww_recordar_email', email, {
    httpOnly: false,
    secure: opcionesBase.secure,
    sameSite: opcionesBase.sameSite,
    maxAge: TREINTA_DIAS_MS
  });
}

function limpiarCookieRecordar(res) {
  res.clearCookie('ww_recordar_email', { httpOnly: false, secure: opcionesBase.secure, sameSite: opcionesBase.sameSite });
}

module.exports = { establecerCookieSesion, limpiarCookieSesion, establecerCookieRecordar, limpiarCookieRecordar };
