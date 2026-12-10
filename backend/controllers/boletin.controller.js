// controllers/boletin.controller.js
const boletinService = require('../services/boletin.service');
const asyncHandler = require('../utils/asyncHandler');

const suscribir = asyncHandler(async (req, res) => {
  const mensaje = await boletinService.suscribir(req.body.email);
  res.status(201).json({ ok: true, mensaje });
});

const darDeBaja = asyncHandler(async (req, res) => {
  await boletinService.darDeBaja(req.params.email);
  res.json({ ok: true, mensaje: 'Te has dado de baja correctamente.' });
});

module.exports = { suscribir, darDeBaja };
