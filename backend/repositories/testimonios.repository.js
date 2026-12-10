// repositories/testimonios.repository.js
const { pool } = require('../config/db');

async function listar() {
  const [filas] = await pool.query(
    'SELECT * FROM testimonios ORDER BY destacado DESC, fecha_creacion DESC LIMIT 10'
  );
  return filas;
}

// Listado para el panel de administración: sin límite de 10 y con filtro
// opcional por "destacado" y por texto de búsqueda (nombre o contenido).
async function listarAdmin({ busqueda, destacado }) {
  const condiciones = [];
  const valores = [];

  if (busqueda) {
    condiciones.push('(nombre_autor LIKE ? OR texto LIKE ?)');
    valores.push(`%${busqueda}%`, `%${busqueda}%`);
  }
  if (destacado === 'si') condiciones.push('destacado = TRUE');
  if (destacado === 'no') condiciones.push('destacado = FALSE');

  const whereSql = condiciones.length ? `WHERE ${condiciones.join(' AND ')}` : '';
  const [filas] = await pool.query(
    `SELECT * FROM testimonios ${whereSql} ORDER BY destacado DESC, fecha_creacion DESC`,
    valores
  );
  return filas;
}

async function crear({ nombreAutor, institucion, texto, imagenUrl }) {
  const [resultado] = await pool.query(
    'INSERT INTO testimonios (nombre_autor, institucion, texto, imagen_url) VALUES (?, ?, ?, ?)',
    [nombreAutor, institucion || null, texto, imagenUrl || null]
  );
  return resultado.insertId;
}

async function actualizar(id, { nombreAutor, institucion, texto, imagenUrl, destacado }) {
  const [resultado] = await pool.query(
    `UPDATE testimonios SET nombre_autor = ?, institucion = ?, texto = ?, imagen_url = ?, destacado = ?
     WHERE id = ?`,
    [nombreAutor, institucion || null, texto, imagenUrl || null, destacado ?? false, id]
  );
  return resultado.affectedRows > 0;
}

async function eliminar(id) {
  const [resultado] = await pool.query('DELETE FROM testimonios WHERE id = ?', [id]);
  return resultado.affectedRows > 0;
}

module.exports = { listar, listarAdmin, crear, actualizar, eliminar };
