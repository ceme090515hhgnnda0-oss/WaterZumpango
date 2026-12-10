// routes/testimonios.routes.js
const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const { listar, listarAdmin, crear, actualizar, eliminar } = require('../controllers/testimonios.controller');
const { verificarToken, verificarAdmin } = require('../middleware/auth');
const { validarResultado } = require('../middleware/seguridad');

const validacionesTestimonio = [
  body('nombre_autor').trim().isLength({ min: 2, max: 120 }).withMessage('El nombre debe tener entre 2 y 120 caracteres.'),
  body('texto').trim().isLength({ min: 10, max: 600 }).withMessage('El testimonio debe tener entre 10 y 600 caracteres.'),
  body('institucion').optional({ nullable: true }).trim().isLength({ max: 150 })
];

router.get('/', listar);
router.get('/admin/todos', verificarToken, verificarAdmin, listarAdmin);
router.post('/', verificarToken, verificarAdmin, validacionesTestimonio, validarResultado, crear);
router.put('/:id', verificarToken, verificarAdmin, validacionesTestimonio, validarResultado, actualizar);
router.delete('/:id', verificarToken, verificarAdmin, eliminar);

module.exports = router;
