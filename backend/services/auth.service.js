// services/auth.service.js
// Capa de negocio: aquí vive la lógica real de "qué significa registrarse o
// iniciar sesión". El controlador solo llama a estas funciones; estas
// funciones son las que deciden si algo es válido y lanzan ErrorAplicacion
// con mensajes amigables cuando algo no cuadra.

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const usuariosRepo = require('../repositories/usuarios.repository');
const ErrorAplicacion = require('../utils/ErrorAplicacion');
const { EMAIL, PASSWORD, NOMBRE } = require('../utils/expresiones');

const RONDAS_BCRYPT = 12; // costo del hash: suficientemente alto sin ser lento en un examen en vivo

function generarToken(usuario) {
  return jwt.sign(
    { id: usuario.id, email: usuario.email, rol: usuario.rol },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '2h' }
  );
}

// El backend revalida TODO desde cero, sin importar lo que ya haya validado React.
function validarDatosRegistro({ nombre, email, password }) {
  if (!nombre || !NOMBRE.test(nombre.trim())) {
    throw new ErrorAplicacion('Tu nombre solo puede tener letras y espacios (2 a 60 caracteres).', 400);
  }
  if (!email || !EMAIL.test(email.trim())) {
    throw new ErrorAplicacion('Parece que a ese correo le falta algo, revisa que tenga un formato válido.', 400);
  }
  if (!password || !PASSWORD.test(password)) {
    throw new ErrorAplicacion(
      '¡Ups! La contraseña debe tener al menos 8 caracteres, con una mayúscula, una minúscula y un número.',
      400
    );
  }
}

async function registrar({ nombre, email, password }) {
  validarDatosRegistro({ nombre, email, password });

  const emailNormalizado = email.trim().toLowerCase();
  const existente = await usuariosRepo.buscarPorEmail(emailNormalizado);
  if (existente) {
    throw new ErrorAplicacion('Ya existe una cuenta registrada con este correo.', 409);
  }

  const passwordHash = await bcrypt.hash(password, RONDAS_BCRYPT);
  const id = await usuariosRepo.crear({ nombre: nombre.trim(), email: emailNormalizado, passwordHash });

  const usuario = { id, nombre: nombre.trim(), email: emailNormalizado, rol: 'usuario' };
  return { token: generarToken(usuario), usuario };
}

async function iniciarSesion({ email, password }) {
  if (!email || !EMAIL.test(email.trim()) || !password) {
    // Mensaje deliberadamente genérico: no revela si el correo existe o no (buena práctica de seguridad)
    throw new ErrorAplicacion('Correo o contraseña incorrectos.', 401);
  }

  const emailNormalizado = email.trim().toLowerCase();
  const usuario = await usuariosRepo.buscarPorEmail(emailNormalizado);
  if (!usuario) {
    throw new ErrorAplicacion('Correo o contraseña incorrectos.', 401);
  }

  const coincide = await bcrypt.compare(password, usuario.password_hash);
  if (!coincide) {
    throw new ErrorAplicacion('Correo o contraseña incorrectos.', 401);
  }

  const datosUsuario = { id: usuario.id, nombre: usuario.nombre, email: usuario.email, rol: usuario.rol };
  return { token: generarToken(datosUsuario), usuario: datosUsuario };
}

async function obtenerPerfil(idUsuario) {
  const usuario = await usuariosRepo.buscarPorId(idUsuario);
  if (!usuario) throw new ErrorAplicacion('No encontramos tu cuenta.', 404);
  return usuario;
}

module.exports = { registrar, iniciarSesion, obtenerPerfil };
