# Despliegue público (hosting real) — Plataforma Waterzumpango

Este documento cubre el criterio "Publicación y Hosting" de la matriz de evaluación: que el sitio esté alojado en un hosting público real, con dominio funcional, y no solo corriendo en `https://waterzumpango-9yg8.onrender.com/`.

> **Importante y honesto:** estos pasos requieren crear cuentas gratuitas tuyas (GitHub, Render, Vercel, etc.) y ejecutarlos desde tu computadora o la del equipo. Yo dejé el proyecto 100% listo y configurado para que el despliegue sea lo más directo posible (archivos `render.yaml`, `Procfile`, `vercel.json` ya incluidos), pero la publicación en sí la deben completar ustedes, porque necesita sus propias credenciales y no puede hacerse desde este chat.

## Opción recomendada (100% gratis, ~20 minutos)

| Parte | Servicio sugerido | Por qué |
|---|---|---|
| Base de datos MySQL | [Railway](https://railway.app) o [Clever Cloud](https://www.clever-cloud.com/) | Dan un MySQL gratuito con host, usuario y contraseña listos para copiar |
| Backend (Node/Express) | [Render](https://render.com) | Detecta `backend/render.yaml` automáticamente, HTTPS gratis incluido |
| Frontend (React/Vite) | [Vercel](https://vercel.com) o [Netlify](https://netlify.com) | Despliega carpetas `dist/` de Vite en segundos, HTTPS y dominio `.vercel.app` gratis |

## Paso 1 — Subir el proyecto a GitHub

```bash
cd waterzumpango
git init
git add .
git commit -m "Plataforma Waterzumpango"
# crea un repositorio vacío en github.com y luego:
git remote add origin https://github.com/TU_USUARIO/waterzumpango.git
git push -u origin main
```

## Paso 2 — Base de datos MySQL en la nube

1. Crea una cuenta en Railway (o Clever Cloud) y crea un servicio **MySQL**.
2. Copia los datos de conexión que te den: host, puerto, usuario, contraseña y nombre de base de datos.
3. Conéctate con esos datos (por ejemplo con MySQL Workbench o `mysql -h HOST -P PUERTO -u USUARIO -p`) y ejecuta `database/schema.sql` para crear las tablas.

## Paso 3 — Backend en Render

1. En Render, "New +" → "Blueprint" → selecciona tu repositorio de GitHub. Render leerá `backend/render.yaml` automáticamente.
2. Cuando te pida los valores marcados `sync: false`, captúralos:
   - `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`: los de Railway/Clever Cloud del paso 2.
   - `FRONTEND_URL`: por ahora déjalo vacío, lo completas en el Paso 5 cuando ya tengas la URL del frontend.
3. Despliega. Al terminar tendrás una URL pública tipo `https://waterzumpango-backend.onrender.com`.
4. Prueba que funcione abriendo `https://TU-BACKEND.onrender.com/api/salud` en el navegador: debe responder `{"ok":true, ...}`.

## Paso 4 — Frontend en Vercel

1. En Vercel, "Add New..." → "Project" → selecciona el mismo repositorio, pero indica **Root Directory: `frontend-react`**.
2. En "Environment Variables" agrega: `VITE_API_URL` = `https://TU-BACKEND.onrender.com/api` (la URL del Paso 3, con `/api` al final).
3. Despliega. Vercel ya incluye `vercel.json` (ya está en el repo) para que las rutas de la SPA (como `/herramientas/calculadora-personal`) funcionen al refrescar la página.
4. Obtendrás una URL pública tipo `https://waterzumpango.vercel.app`.

## Paso 5 — Conectar ambos lados

1. Regresa a Render → tu servicio de backend → Environment → actualiza `FRONTEND_URL` con la URL exacta de Vercel (sin `/` al final), ej. `https://waterzumpango.vercel.app`.
2. Guarda: Render reinicia el servicio automáticamente.
3. Abre la URL de Vercel: la plataforma ya debería cargar datos reales del backend (blog, testimonios, calculadoras, login).

## Crear el primer usuario administrador

Por seguridad, **ningún usuario puede volverse administrador por sí mismo** (ni desde el formulario de registro ni por la API): si eso fuera posible, cualquier visitante podría darse permisos de admin. Para crear el primer admin:

1. Regístrate normalmente desde el sitio público con tu correo.
2. Conéctate a la base de datos MySQL (Railway/Clever Cloud) y ejecuta:
   ```sql
   UPDATE usuarios SET rol = 'admin' WHERE email = 'tu_correo@ejemplo.com';
   ```
3. Cierra sesión y vuelve a iniciar sesión en el sitio: ahora verás el menú "Administración" con Gestión de blog y Gestión de testimonios.

## Alternativas igual de válidas

- **Backend**: Railway (también soporta `Procfile`), Fly.io, Cyclic.
- **Frontend**: Netlify (ya incluye `public/_redirects` para el mismo propósito que `vercel.json`), GitHub Pages (requiere configurar `base` en `vite.config.js`).
- **Base de datos**: PlanetScale (MySQL compatible), FreeSQLDatabase.com (gratis pero más limitado), tu propio servidor MySQL si el hosting lo permite.

## Verificación final para la evaluación

Antes de presentar, confirma que:
- [ ] La URL del frontend carga sin estar tu computadora encendida como servidor (ábrela desde el celular con datos móviles, por ejemplo).
- [ ] El login/registro funciona en la URL pública (no solo en https://waterzumpango-9yg8.onrender.com/).
- [ ] `https://TU-BACKEND.onrender.com/api/salud` responde correctamente.
