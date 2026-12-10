// utils/validaciones.js
// IMPORTANTE: estas expresiones regulares deben ser EXACTAMENTE las mismas
// que usa el backend (backend/utils/expresiones.js). Validar aquí mejora la
// experiencia (feedback inmediato), pero el backend nunca confía en esto.

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d!@#$%^&*_\-.]{8,64}$/;
export const NOMBRE_REGEX = /^[A-Za-zÁÉÍÓÚÜáéíóúüÑñ\s]{2,60}$/;

export function esCorreoValido(valor) {
  return EMAIL_REGEX.test(valor.trim());
}

export function esPasswordValida(valor) {
  return PASSWORD_REGEX.test(valor);
}

export function esNombreValido(valor) {
  return NOMBRE_REGEX.test(valor.trim());
}

export function numeroEnRango(valor, min = 0, max = 100000) {
  const n = Number(valor);
  return Number.isFinite(n) && n >= min && n <= max;
}
