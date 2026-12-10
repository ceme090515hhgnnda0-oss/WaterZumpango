// utils/expresiones.js
// Mismas expresiones regulares que usa el frontend (frontend-react/src/utils/validaciones.js).
// El backend las vuelve a aplicar porque, por regla de seguridad, NUNCA confía
// en que el frontend ya validó: cualquiera puede saltarse el navegador con
// Postman, curl o editando el JS en DevTools.

module.exports = {
  // correo@dominio.com — formato general de correo electrónico
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,

  // Mínimo 8 caracteres, al menos una minúscula, una mayúscula y un número
  PASSWORD: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d!@#$%^&*_\-.]{8,64}$/,

  // Solo letras (con acentos y ñ) y espacios, entre 2 y 60 caracteres
  NOMBRE: /^[A-Za-zÁÉÍÓÚÜáéíóúüÑñ\s]{2,60}$/,

  // Texto libre "seguro": letras, números, acentos y puntuación básica (sin < > para evitar HTML)
  TEXTO_LIBRE: /^[^<>]{1,2000}$/
};
