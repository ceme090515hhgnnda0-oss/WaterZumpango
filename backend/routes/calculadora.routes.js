// routes/calculadora.routes.js
const express = require('express');
const router = express.Router();
const { calcularPersonal, calcularAmpliada, historial, eliminarHistorial } = require('../controllers/calculadora.controller');
const { verificarToken, tokenOpcional } = require('../middleware/auth');

// Cualquier visitante puede calcular su huella hídrica; si está logueado, se guarda su historial.
// La validación numérica profunda vive en el servicio (nunca se confía en lo que mande el cliente).
router.post('/personal', tokenOpcional, calcularPersonal);
router.post('/ampliada', tokenOpcional, calcularAmpliada);

router.get('/historial', verificarToken, historial);
router.delete('/historial/:id', verificarToken, eliminarHistorial);

module.exports = router;
