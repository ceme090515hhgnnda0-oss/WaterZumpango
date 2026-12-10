// routes/boletin.routes.js
const express = require('express');
const { body, param } = require('express-validator');
const router = express.Router();
const { suscribir, darDeBaja } = require('../controllers/boletin.controller');
const { validarResultado } = require('../middleware/seguridad');

router.post(
  '/',
  [body('email').trim().isEmail().withMessage('Parece que a este correo le falta un @ o un dominio válido.')],
  validarResultado,
  suscribir
);

router.delete(
  '/:email',
  [param('email').trim().isEmail().withMessage('Correo no válido.')],
  validarResultado,
  darDeBaja
);

module.exports = router;
