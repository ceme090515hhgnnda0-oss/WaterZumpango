// server.js
// Punto de entrada del backend de la plataforma Waterzumpango.
// Arquitectura por capas: rutas -> controladores -> servicios -> repositorios -> MySQL.
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const { verificarConexion } = require('./config/db');
const logger = require('./utils/logger');
const { middlewareSanitizacion } = require('./utils/sanitizar');
const { cabecerasSeguras, limitadorGeneral } = require('./middleware/seguridad');
const { manejadorErrores, rutaNoEncontrada } = require('./middleware/manejadorErrores');

const authRoutes = require('./routes/auth.routes');
const blogRoutes = require('./routes/blog.routes');
const testimoniosRoutes = require('./routes/testimonios.routes');
const boletinRoutes = require('./routes/boletin.routes');
const calculadoraRoutes = require('./routes/calculadora.routes');

const app = express();

// --- Seguridad de cabeceras HTTP (helmet) ---
app.use(cabecerasSeguras);

// --- CORS restringido únicamente al origen del frontend configurado ---
// credentials:true es obligatorio para que el navegador envíe/reciba la cookie
// de sesión (ww_token); por eso el origin NUNCA puede ser '*' cuando se usan
// credenciales: debe ser la URL exacta del frontend.
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://https://waterzumpango-9yg8.onrender.com/:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// --- Límite de tamaño del body (evita payloads gigantes como vector de ataque) ---
app.use(express.json({ limit: '100kb' }));

// --- Lee las cookies entrantes (sesión y "recordarme") y las deja en req.cookies ---
app.use(cookieParser());

// --- Sanitización global de cualquier texto recibido (defensa extra contra XSS) ---
app.use(middlewareSanitizacion);

// --- Límite general de peticiones por IP ---
app.use('/api', limitadorGeneral);

// --- Rutas de la API ---
app.use('/api/auth', authRoutes);
app.use('/api/blog', blogRoutes);
app.use('/api/testimonios', testimoniosRoutes);
app.use('/api/boletin', boletinRoutes);
app.use('/api/calculadora', calculadoraRoutes);

// Ruta de salud, útil para probar que el servidor está arriba
app.get('/api/salud', (req, res) => {
  res.json({ ok: true, mensaje: 'API de Waterzumpango funcionando correctamente.' });
});

// --- 404 y manejador central de errores (SIEMPRE al final) ---
app.use(rutaNoEncontrada);
app.use(manejadorErrores);

// Atrapa cualquier excepción o promesa no manejada que se escape de Express,
// para que el servidor nunca truene en silencio ni deje un proceso zombie.
process.on('uncaughtException', (error) => logger.error('Excepción no capturada (uncaughtException)', error));
process.on('unhandledRejection', (error) => logger.error('Promesa rechazada sin manejar (unhandledRejection)', error));

const PORT = process.env.PORT || 4000;

app.listen(PORT, async () => {
  logger.info(`Servidor Waterzumpango escuchando en http://https://waterzumpango-9yg8.onrender.com/:${PORT}`);
  await verificarConexion();
});
