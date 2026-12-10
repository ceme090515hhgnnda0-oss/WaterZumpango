// repositories/calculos.repository.js
const { pool } = require('../config/db');

async function guardar({ usuarioId, tipoCalculo, datosEntrada, litrosDia, litrosAnio, nivel }) {
  const [resultado] = await pool.query(
    `INSERT INTO huella_calculos (usuario_id, tipo_calculo, datos_entrada, litros_dia, litros_anio, nivel)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [usuarioId, tipoCalculo, JSON.stringify(datosEntrada), litrosDia, litrosAnio, nivel]
  );
  return resultado.insertId;
}

// Historial con filtro opcional por tipo de cálculo (personal/ampliada), para
// alimentar la "web app" de Mi Historial con CRUD (ver, filtrar, eliminar).
async function historialPorUsuario(usuarioId, tipoCalculo) {
  const condiciones = ['usuario_id = ?'];
  const valores = [usuarioId];

  if (tipoCalculo === 'personal' || tipoCalculo === 'ampliada') {
    condiciones.push('tipo_calculo = ?');
    valores.push(tipoCalculo);
  }

  const [filas] = await pool.query(
    `SELECT id, tipo_calculo, litros_dia, litros_anio, nivel, fecha_calculo
     FROM huella_calculos WHERE ${condiciones.join(' AND ')} ORDER BY fecha_calculo DESC`,
    valores
  );
  return filas;
}

// Solo permite borrar un registro si pertenece al usuario que lo pide
// (evita que alguien borre el historial de otra persona cambiando el id en la URL).
async function eliminarDeUsuario(id, usuarioId) {
  const [resultado] = await pool.query(
    'DELETE FROM huella_calculos WHERE id = ? AND usuario_id = ?',
    [id, usuarioId]
  );
  return resultado.affectedRows > 0;
}

module.exports = { guardar, historialPorUsuario, eliminarDeUsuario };
