// repositories/articulos.repository.js
const { pool } = require('../config/db');

async function listarPublicados(limite) {
  const [filas] = await pool.query(
    `SELECT id, titulo, resumen, imagen_url, fecha_publicacion
     FROM articulos_blog WHERE publicado = TRUE
     ORDER BY fecha_publicacion DESC LIMIT ?`,
    [limite]
  );
  return filas;
}

// Listado para el panel de administración: incluye publicados Y no publicados,
// con filtro opcional por texto (título) y por estado. Es la consulta que
// alimenta la "web app" de Gestión de Blog con CRUD + filtros.
async function listarTodosAdmin({ busqueda, estado }) {
  const condiciones = [];
  const valores = [];

  if (busqueda) {
    condiciones.push('titulo LIKE ?');
    valores.push(`%${busqueda}%`);
  }
  if (estado === 'publicado') {
    condiciones.push('publicado = TRUE');
  } else if (estado === 'no_publicado') {
    condiciones.push('publicado = FALSE');
  }

  const whereSql = condiciones.length ? `WHERE ${condiciones.join(' AND ')}` : '';
  const [filas] = await pool.query(
    `SELECT id, titulo, resumen, imagen_url, publicado, fecha_publicacion
     FROM articulos_blog ${whereSql} ORDER BY fecha_publicacion DESC`,
    valores
  );
  return filas;
}

async function buscarPorId(id) {
  const [filas] = await pool.query('SELECT * FROM articulos_blog WHERE id = ? LIMIT 1', [id]);
  return filas[0] || null;
}

async function crear({ titulo, resumen, contenido, imagenUrl, autorId }) {
  const [resultado] = await pool.query(
    'INSERT INTO articulos_blog (titulo, resumen, contenido, imagen_url, autor_id) VALUES (?, ?, ?, ?, ?)',
    [titulo, resumen, contenido, imagenUrl || null, autorId]
  );
  return resultado.insertId;
}

async function actualizar(id, { titulo, resumen, contenido, imagenUrl, publicado }) {
  const [resultado] = await pool.query(
    `UPDATE articulos_blog SET titulo = ?, resumen = ?, contenido = ?, imagen_url = ?, publicado = ?
     WHERE id = ?`,
    [titulo, resumen, contenido, imagenUrl || null, publicado ?? true, id]
  );
  return resultado.affectedRows > 0;
}

async function eliminar(id) {
  const [resultado] = await pool.query('DELETE FROM articulos_blog WHERE id = ?', [id]);
  return resultado.affectedRows > 0;
}

module.exports = { listarPublicados, listarTodosAdmin, buscarPorId, crear, actualizar, eliminar };
