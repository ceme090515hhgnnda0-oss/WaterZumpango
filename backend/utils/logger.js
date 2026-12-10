// utils/logger.js
// Logger minimalista (sin dependencias externas) que escribe los errores
// críticos del servidor en un archivo de log, tal como exige la rúbrica:
// "los errores críticos se guardan en un archivo de log en el servidor".
//
// No se usa una librería como winston para mantener el proyecto ligero y
// fácil de explicar en una defensa oral, pero la interfaz es la misma
// (logger.error / logger.info) para poder sustituirla sin tocar el resto del código.

const fs = require('fs');
const path = require('path');

const CARPETA_LOGS = path.join(__dirname, '..', 'logs');
const ARCHIVO_LOG = path.join(CARPETA_LOGS, 'error.log');

// Se asegura de que la carpeta de logs exista antes de escribir en ella
if (!fs.existsSync(CARPETA_LOGS)) {
  fs.mkdirSync(CARPETA_LOGS, { recursive: true });
}

function formatoFecha() {
  return new Date().toISOString();
}

function escribirLinea(nivel, mensaje, extra) {
  const linea = `[${formatoFecha()}] [${nivel}] ${mensaje}${extra ? ' | ' + JSON.stringify(extra) : ''}\n`;
  // Se usa appendFile de forma asíncrona para no bloquear el event loop
  fs.appendFile(ARCHIVO_LOG, linea, (error) => {
    if (error) console.error('No se pudo escribir en el archivo de log:', error);
  });
}

const logger = {
  // Errores críticos (500, excepciones no controladas, fallas de conexión a BD, etc.)
  error(mensaje, errorOriginal) {
    const detalle = errorOriginal
      ? { mensaje: errorOriginal.message, stack: errorOriginal.stack }
      : undefined;
    console.error(`❌ ${mensaje}`, errorOriginal || '');
    escribirLinea('ERROR', mensaje, detalle);
  },
  // Eventos relevantes de seguridad (login fallido repetido, intentos bloqueados por rate limit, etc.)
  advertencia(mensaje, extra) {
    console.warn(`⚠️  ${mensaje}`);
    escribirLinea('ADVERTENCIA', mensaje, extra);
  },
  info(mensaje) {
    console.log(`ℹ️  ${mensaje}`);
    escribirLinea('INFO', mensaje);
  }
};

module.exports = logger;
