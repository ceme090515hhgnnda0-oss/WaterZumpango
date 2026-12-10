// repositories/usuarios.repository.js
// Capa de acceso a datos (Data Access Layer): es la ÚNICA parte del backend
// que habla directamente con MySQL. Todas las consultas usan placeholders (?)
// de mysql2, que internamente generan sentencias preparadas: el valor jamás
// se concatena como texto dentro del SQL, así que una inyección SQL del tipo
// ' OR 1=1 -- no tiene efecto, porque se envía como dato, no como código.

const { pool } = require('../config/db');

async function buscarPorEmail(email) {
  const [filas] = await pool.query(
    'SELECT * FROM usuarios WHERE email = ? AND activo = TRUE LIMIT 1',
    [email]
  );
  return filas[0] || null;
}

async function buscarPorId(id) {
  const [filas] = await pool.query(
    'SELECT id, nombre, email, rol, fecha_registro FROM usuarios WHERE id = ? LIMIT 1',
    [id]
  );
  return filas[0] || null;
}

async function crear({ nombre, email, passwordHash }) {
  const [resultado] = await pool.query(
    'INSERT INTO usuarios (nombre, email, password_hash) VALUES (?, ?, ?)',
    [nombre, email, passwordHash]
  );
  return resultado.insertId;
}

module.exports = { buscarPorEmail, buscarPorId, crear };
