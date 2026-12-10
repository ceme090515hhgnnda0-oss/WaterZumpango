// routes/blog.routes.js
const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const { listar, listarAdmin, obtener, crear, actualizar, eliminar } = require('../controllers/blog.controller');
const { verificarToken, verificarAdmin } = require('../middleware/auth');
const { validarResultado } = require('../middleware/seguridad');

const validacionesArticulo = [
  body('titulo').trim().isLength({ min: 5, max: 200 }).withMessage('El título debe tener entre 5 y 200 caracteres.'),
  body('resumen').trim().isLength({ min: 10, max: 500 }).withMessage('El resumen debe tener entre 10 y 500 caracteres.'),
  body('contenido').trim().isLength({ min: 20 }).withMessage('El contenido es muy corto, cuéntanos un poco más.'),
  body('imagen_url').optional({ nullable: true }).isURL().withMessage('La imagen debe ser una URL válida.')
];

router.get('/', listar);
// IMPORTANTE: la ruta "/admin/todos" debe declararse ANTES de "/:id",
// o Express interpretaría "admin" como si fuera un :id.
router.get('/admin/todos', verificarToken, verificarAdmin, listarAdmin);
router.get('/:id', obtener);

router.post('/', verificarToken, verificarAdmin, validacionesArticulo, validarResultado, crear);
router.put('/:id', verificarToken, verificarAdmin, validacionesArticulo, validarResultado, actualizar);
router.delete('/:id', verificarToken, verificarAdmin, eliminar);

module.exports = router;
