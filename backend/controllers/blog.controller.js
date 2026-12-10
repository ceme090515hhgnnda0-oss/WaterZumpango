// controllers/blog.controller.js
const blogService = require('../services/blog.service');
const asyncHandler = require('../utils/asyncHandler');

const listar = asyncHandler(async (req, res) => {
  const articulos = await blogService.listar(req.query.limite);
  res.json({ ok: true, articulos });
});

const listarAdmin = asyncHandler(async (req, res) => {
  const articulos = await blogService.listarAdmin({ busqueda: req.query.busqueda, estado: req.query.estado });
  res.json({ ok: true, articulos });
});

const obtener = asyncHandler(async (req, res) => {
  const articulo = await blogService.obtener(req.params.id);
  res.json({ ok: true, articulo });
});

const crear = asyncHandler(async (req, res) => {
  const id = await blogService.crear(req.body, req.usuario.id);
  res.status(201).json({ ok: true, mensaje: 'Artículo creado.', id });
});

const actualizar = asyncHandler(async (req, res) => {
  await blogService.actualizar(req.params.id, req.body);
  res.json({ ok: true, mensaje: 'Artículo actualizado.' });
});

const eliminar = asyncHandler(async (req, res) => {
  await blogService.eliminar(req.params.id);
  res.json({ ok: true, mensaje: 'Artículo eliminado.' });
});

module.exports = { listar, listarAdmin, obtener, crear, actualizar, eliminar };
