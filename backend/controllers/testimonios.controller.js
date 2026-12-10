// controllers/testimonios.controller.js
const testimoniosService = require('../services/testimonios.service');
const asyncHandler = require('../utils/asyncHandler');

const listar = asyncHandler(async (req, res) => {
  const testimonios = await testimoniosService.listar();
  res.json({ ok: true, testimonios });
});

const listarAdmin = asyncHandler(async (req, res) => {
  const testimonios = await testimoniosService.listarAdmin({ busqueda: req.query.busqueda, destacado: req.query.destacado });
  res.json({ ok: true, testimonios });
});

const crear = asyncHandler(async (req, res) => {
  const id = await testimoniosService.crear(req.body);
  res.status(201).json({ ok: true, mensaje: 'Testimonio creado.', id });
});

const actualizar = asyncHandler(async (req, res) => {
  await testimoniosService.actualizar(req.params.id, req.body);
  res.json({ ok: true, mensaje: 'Testimonio actualizado.' });
});

const eliminar = asyncHandler(async (req, res) => {
  await testimoniosService.eliminar(req.params.id);
  res.json({ ok: true, mensaje: 'Testimonio eliminado.' });
});

module.exports = { listar, listarAdmin, crear, actualizar, eliminar };
