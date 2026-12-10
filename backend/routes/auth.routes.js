// routes/auth.routes.js
const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const { registrar, login, perfil, logout } = require('../controllers/auth.controller');
const { verificarToken } = require('../middleware/auth');
const { limitadorAuth, validarResultado } = require('../middleware/seguridad');
const { EMAIL, PASSWORD, NOMBRE } = require('../utils/expresiones');

// El rate limiter de auth se aplica a TODAS las rutas de este router:
// frena intentos masivos de fuerza bruta contra login/registro.
router.use(limitadorAuth);

router.post(
  '/registro',
  [
    body('nombre').trim().matches(NOMBRE).withMessage('Tu nombre solo puede tener letras y espacios (2 a 60 caracteres).'),
    body('email').trim().matches(EMAIL).withMessage('Parece que a ese correo le falta algo, revisa el formato.'),
    body('password').matches(PASSWORD).withMessage('La contraseña necesita al menos 8 caracteres, una mayúscula, una minúscula y un número.')
  ],
  validarResultado,
  registrar
);

router.post(
  '/login',
  [
    body('email').trim().isEmail().withMessage('Correo electrónico no válido.'),
    body('password').notEmpty().withMessage('La contraseña es obligatoria.')
  ],
  validarResultado,
  login
);

router.get('/perfil', verificarToken, perfil);
router.post('/logout', logout);

module.exports = router;
