// controllers/calculadora.controller.js
const calculadoraService = require('../services/calculadora.service');
const asyncHandler = require('../utils/asyncHandler');

const calcularPersonal = asyncHandler(async (req, res) => {
  const resultado = await calculadoraService.calcularPersonal(req.body, req.usuario?.id || null);
  res.json({ ok: true, resultado });
});

const calcularAmpliada = asyncHandler(async (req, res) => {
  const resultado = await calculadoraService.calcularAmpliada(req.body, req.usuario?.id || null);
  res.json({ ok: true, resultado });
});

const historial = asyncHandler(async (req, res) => {
  const historial = await calculadoraService.obtenerHistorial(req.usuario.id, req.query.tipo);
  res.json({ ok: true, historial });
});

const eliminarHistorial = asyncHandler(async (req, res) => {
  await calculadoraService.eliminarDelHistorial(req.params.id, req.usuario.id);
  res.json({ ok: true, mensaje: 'Registro eliminado de tu historial.' });
});

module.exports = { calcularPersonal, calcularAmpliada, historial, eliminarHistorial };
