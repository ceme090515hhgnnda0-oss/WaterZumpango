// config/db.js
// Pool de conexiones a MySQL (más eficiente que abrir/cerrar conexión en cada petición)
require('dotenv').config();
const mysql = require('mysql2/promise');
const logger = require('../utils/logger');

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Verifica la conexión al iniciar el servidor
async function verificarConexion() {
  try {
    const conn = await pool.getConnection();
    logger.info('Conexión a MySQL establecida correctamente.');
    conn.release();
  } catch (error) {
    logger.error('No se pudo conectar a MySQL al iniciar el servidor', error);
  }
}

module.exports = { pool, verificarConexion };
