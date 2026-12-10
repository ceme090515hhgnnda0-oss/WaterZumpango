// repositories/boletin.repository.js
const { pool } = require('../config/db');

async function buscarPorEmail(email) {
  const [filas] = await pool.query('SELECT id, activo FROM suscriptores_boletin WHERE email = ? LIMIT 1', [email]);
  return filas[0] || null;
}

async function crear(email) {
  await pool.query('INSERT INTO suscriptores_boletin (email) VALUES (?)', [email]);
}

async function reactivar(email) {
  await pool.query('UPDATE suscriptores_boletin SET activo = TRUE WHERE email = ?', [email]);
}

async function darDeBaja(email) {
  const [resultado] = await pool.query('UPDATE suscriptores_boletin SET activo = FALSE WHERE email = ?', [email]);
  return resultado.affectedRows > 0;
}

module.exports = { buscarPorEmail, crear, reactivar, darDeBaja };
