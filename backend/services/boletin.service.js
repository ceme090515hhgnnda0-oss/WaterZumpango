// services/boletin.service.js
const boletinRepo = require('../repositories/boletin.repository');
const ErrorAplicacion = require('../utils/ErrorAplicacion');
const { EMAIL } = require('../utils/expresiones');

async function suscribir(email) {
  if (!email || !EMAIL.test(email.trim())) {
    throw new ErrorAplicacion('Parece que a este correo le falta un @ o un dominio válido.', 400);
  }
  const emailNormalizado = email.trim().toLowerCase();

  const existente = await boletinRepo.buscarPorEmail(emailNormalizado);
  if (existente) {
    if (existente.activo) {
      throw new ErrorAplicacion('Este correo ya está suscrito a nuestro boletín. ¡Gracias por tu interés!', 409);
    }
    await boletinRepo.reactivar(emailNormalizado);
    return '¡Te hemos vuelto a suscribir al boletín!';
  }

  await boletinRepo.crear(emailNormalizado);
  return '¡Gracias por suscribirte! Pronto recibirás consejos para cuidar el agua.';
}

async function darDeBaja(email) {
  if (!email || !EMAIL.test(email)) {
    throw new ErrorAplicacion('Correo no válido.', 400);
  }
  const ok = await boletinRepo.darDeBaja(email);
  if (!ok) throw new ErrorAplicacion('No encontramos ese correo en nuestra lista.', 404);
}

module.exports = { suscribir, darDeBaja };
