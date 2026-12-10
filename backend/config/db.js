// config/db.js
// Pool de conexiones a MySQL (más eficiente que abrir/cerrar conexión en cada petición)
require('dotenv').config();
const mysql = require('mysql2/promise');
const logger = require('../utils/logger');

const esBaseRemota =
  process.env.DB_HOST &&
  !['localhost', '127.0.0.1'].includes(process.env.DB_HOST);

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: Number(process.env.DB_PORT) || 4000,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  ssl: {
    minVersion: 'TLSv1.2',
    rejectUnauthorized: true
  }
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

module.exports = { pool, verificarConexion };
