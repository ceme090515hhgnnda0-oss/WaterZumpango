# Seguridad — Plataforma Waterzumpango

Checklist de las medidas implementadas, pensado para explicarse en la defensa oral y para que cualquier intento de "hackeo" en vivo tenga una respuesta clara.

## 1. Inyección SQL

- **Nunca** se concatenan valores dentro de una cadena SQL. Todas las consultas (capa `backend/repositories/`) usan placeholders `?` de `mysql2`, que generan sentencias preparadas reales.
- Prueba en vivo sugerida: en el campo de email del login, escribir `' OR '1'='1` → la consulta falla de forma segura (no inicia sesión), porque el valor se trata como dato, nunca como código SQL.

## 2. Contraseñas

- Se guardan con `bcrypt` (12 rondas), nunca en texto plano ni con hashes débiles como MD5/SHA1 sin salt.
- El backend exige, por regex, mínimo 8 caracteres con mayúscula, minúscula y número — y lo revalida aunque el frontend ya lo haya validado.

## 3. XSS (Cross-Site Scripting)

- El frontend es React: todo texto se inserta con `{expresión}` de JSX, **nunca** con `dangerouslySetInnerHTML`, así que React escapa automáticamente `<`, `>`, `"`, etc. antes de pintarlo en el DOM.
- Defensa adicional en el backend: `backend/utils/sanitizar.js` limpia cualquier etiqueta HTML/script de los textos antes de guardarlos (defensa en profundidad, por si en el futuro se cambia el frontend).
- Prueba en vivo sugerida: intentar registrar un testimonio con `<script>alert(1)</script>` en el texto → se guarda como texto plano, sin ejecutarse.

## 4. Sesión y cookies (matriz "El final, se acerca ya")

- La sesión se mantiene con una **cookie httpOnly** (`ww_token`) que pone el backend al hacer login/registro. JavaScript del navegador **no puede leerla** (mitiga robo de sesión por XSS), y viaja automáticamente en cada petición gracias a `credentials: 'include'` en el frontend.
- Al recargar la página, el frontend no "recuerda" nada por sí mismo: le pregunta al backend `GET /api/auth/perfil`, que valida la cookie y confirma si la sesión sigue activa. Esto es lo que hace que la sesión sobreviva a un refresh de verdad (criterio "Manejo de Sesiones").
- Existe una segunda cookie, **no sensible** (`ww_recordar_email`, solo el correo, nunca la contraseña), que se activa con el checkbox "Recordarme" del login y dura 30 días — cumple el criterio "Uso de Cookies" sin comprometer seguridad.
- `POST /api/auth/logout` borra la cookie de sesión del lado del servidor.

## 5. Autenticación y autorización

- JWT firmado con `JWT_SECRET` (variable de entorno, nunca hardcodeado).
- Rutas de escritura sobre blog/testimonios requieren `verificarToken` + `verificarAdmin`: un usuario normal no puede crear/editar/borrar contenido aunque conozca la URL del endpoint.
- Prueba en vivo sugerida: llamar `POST /api/blog` sin token → responde `401`; con token de un usuario con rol `usuario` → responde `403`.

## 6. Fuerza bruta

- `express-rate-limit` en `/api/auth/*`: máximo 10 intentos cada 15 minutos por IP. Pasado el límite, responde `429` con mensaje amigable.

## 7. Cabeceras HTTP

- `helmet` agrega cabeceras de seguridad por defecto (oculta `X-Powered-By`, agrega protecciones contra *clickjacking*, *MIME sniffing*, etc.).
- CORS configurado para aceptar **solo** el origen definido en `FRONTEND_URL`, no cualquier dominio.

## 8. Manejo de errores — "Falla Provocada en Vivo"

Guía rápida para identificar en qué capa ocurrió una falla simulada durante la evaluación:

| Síntoma que ve el profesor | Capa responsable | Dónde revisar |
|---|---|---|
| El navegador no recibe respuesta / "Failed to fetch" | Backend apagado, o CORS mal configurado | ¿Está corriendo `npm run dev` en `/backend`? ¿`FRONTEND_URL` coincide con el puerto de Vite? |
| JSON con `ok:false` y mensaje amigable, código 400 | Validación (frontend o backend) rechazó el dato | `backend/middleware/seguridad.js` (`validarResultado`) o el `service` correspondiente |
| JSON con `ok:false`, código 401/403 | Autenticación/autorización | `backend/middleware/auth.js` |
| JSON con `ok:false`, código 500, mensaje genérico "Tuvimos un problemita..." | Error real del servidor (ej. columna de BD renombrada, conexión caída) | Revisar `backend/logs/error.log`: ahí está el stack trace completo que el usuario nunca ve |
| La app no suscribe al boletín aunque el correo sea válido | Columna `email` de `suscriptores_boletin` duplicada o constraint `UNIQUE` disparado | `backend/repositories/boletin.repository.js` → el servicio ya contempla el caso "ya suscrito" |

Es decir: **el usuario siempre ve un mensaje humano; el detalle técnico completo vive únicamente en `backend/logs/error.log`.**

## 9. Límite de tamaño de peticiones

- `express.json({ limit: '100kb' })`: evita que alguien mande un payload gigante como vector de denegación de servicio.

## 10. Autorización real en las 3 web apps de gestión

Las páginas de "Gestión de blog", "Gestión de testimonios" y "Mi historial" se ocultan en la interfaz según el rol, pero **la verdadera barrera de seguridad está en el backend**, no en que React muestre o no un botón:

- `GET/POST/PUT/DELETE /api/blog(/admin/todos)` y lo mismo para testimonios exigen `verificarToken` + `verificarAdmin`. Si alguien llama a esas rutas directo con Postman sin ser admin, recibe `403`, sin importar lo que muestre el navegador.
- El historial de huella hídrica se filtra siempre por `usuario_id = ?` en el `WHERE` de la consulta (ver `backend/repositories/calculos.repository.js`): un usuario nunca puede ver ni borrar el historial de otra persona, aunque adivine el `id` de un registro ajeno en la URL.

Prueba en vivo sugerida: iniciar sesión con una cuenta normal y llamar `DELETE /api/blog/1` desde la consola del navegador o Postman → debe responder `403`, no `200`.

## 12. Variables sensibles

- Todas las credenciales (BD, `JWT_SECRET`) viven en `.env`, fuera del control de versiones (`.gitignore` las excluye). El repositorio solo incluye `.env.example` con valores de ejemplo.
