# Plataforma Waterzumpango

SPA (Single Page Application) de concientización sobre huella hídrica para la comunidad de Zumpango, Estado de México. Arquitectura por capas, seguridad reforzada, sesión real por cookies y modelado de datos normalizado — construida para cumplir la rúbrica de evaluación del proyecto y la matriz "El final, se acerca ya" (ver `SEGURIDAD.md`, `DESPLIEGUE.md` y `database/modelo-entidad-relacion.md`).

## Estructura del proyecto

```
waterzumpango/
├── frontend-react/         # ⭐ SPA en React (Vite) — entregable principal
│   ├── vercel.json            # Config. de despliegue (rutas SPA) para Vercel
│   ├── public/_redirects       # Config. equivalente para Netlify
│   └── src/
│       ├── context/            # ThemeContext (modo oscuro) y AuthContext (sesión por cookie)
│       ├── services/api.js     # Cliente fetch hacia el backend (credentials: 'include')
│       ├── utils/validaciones.js
│       ├── components/         # Navbar, Footer, Layout, Loader, Acordeón, Carruseles, RutaProtegida...
│       └── pages/
│           ├── Home, SobreNosotros, Login, Registro
│           ├── MiHistorial.jsx         # Web app 1: historial de huella hídrica (CRUD + filtro)
│           ├── huella-hidrica/         # Qué es, Evaluación, Glosario, Preguntas frecuentes
│           ├── herramientas/           # Calculadora personal, ampliada, evaluación
│           └── admin/
│               ├── GestionBlog.jsx         # Web app 2: CRUD + filtros de artículos (solo admin)
│               └── GestionTestimonios.jsx  # Web app 3: CRUD + filtros de testimonios (solo admin)
│
├── frontend/                # Versión previa en HTML/CSS/JS puro (referencia / respaldo)
│
├── backend/                 # Node.js + Express, arquitectura por capas
│   ├── server.js
│   ├── render.yaml / Procfile  # Config. de despliegue para Render / Railway
│   ├── config/db.js            # Pool de conexión MySQL
│   ├── utils/                  # logger, asyncHandler, ErrorAplicacion, sanitizar, expresiones, cookies
│   ├── middleware/              # auth (JWT + cookie), seguridad (helmet/rate-limit), manejadorErrores
│   ├── routes/                  # Define endpoints y validadores (express-validator)
│   ├── controllers/             # Capa HTTP delgada (petición -> servicio -> respuesta)
│   ├── services/                 # Reglas de negocio, revalidación total, nunca confía en el cliente
│   ├── repositories/             # Único lugar que toca MySQL, 100% sentencias preparadas
│   └── logs/error.log            # Errores críticos del servidor (se genera en tiempo de ejecución)
│
├── database/
│   ├── schema.sql                        # Esquema MySQL normalizado (3FN) + datos de ejemplo
│   └── modelo-entidad-relacion.md        # Diagrama ER (Mermaid) y justificación de normalización
│
├── SEGURIDAD.md              # Checklist de seguridad + guía para la "falla provocada en vivo"
├── DESPLIEGUE.md             # Guía paso a paso para publicar el sitio en un hosting real
└── README.md                 # Este archivo
```

## 1. Base de datos (MySQL)

```bash
mysql -u root -p < database/schema.sql
```

Revisa `database/modelo-entidad-relacion.md` para el diagrama entidad-relación completo.

## 2. Backend (Node.js + Express)

```bash
cd backend
npm install
cp .env.example .env     # edita tus credenciales de MySQL y un JWT_SECRET largo y aleatorio
npm run dev
```

Servidor en `http://https://waterzumpango-9yg8.onrender.com/:4000`. Prueba rápida: `GET http://https://waterzumpango-9yg8.onrender.com/:4000/api/salud`.

## 3. Frontend — SPA en React (entregable principal)

```bash
cd frontend-react
npm install
cp .env.example .env     # VITE_API_URL debe apuntar a tu backend
npm run dev
```

Abre `http://https://waterzumpango-9yg8.onrender.com/:5173`. Incluye: **sesión real por cookie httpOnly** (sobrevive a refrescar la página), cookie "recordarme" para precargar tu correo, modo oscuro persistente, accesibilidad (aria-label, foco visible, "saltar al contenido"), loaders amigables y validación regex en vivo.

### Las 3 "web apps" con CRUD completo + filtros

| Web app | Ruta | Quién la usa | Operaciones |
|---|---|---|---|
| Mi historial de huella hídrica | `/mi-historial` | Cualquier usuario logueado | Leer, filtrar por tipo, eliminar |
| Gestión de blog | `/admin/blog` | Solo administradores | Crear, leer, actualizar, eliminar, filtrar por título/estado |
| Gestión de testimonios | `/admin/testimonios` | Solo administradores | Crear, leer, actualizar, eliminar, filtrar por texto/destacado |

**Para crear tu primer usuario administrador:** regístrate normalmente y luego ejecuta en MySQL:
```sql
UPDATE usuarios SET rol = 'admin' WHERE email = 'tu_correo@ejemplo.com';
```
(Por seguridad, nadie puede darse a sí mismo el rol de admin desde la interfaz ni la API — ver `SEGURIDAD.md`.)

## 4. Frontend alterno (HTML/CSS/JS, sin build)

La carpeta `frontend/` contiene la versión previa sin React, útil como referencia. El backend es compatible con ambos, aunque las 3 web apps de gestión solo existen en `frontend-react/`.

## 5. Publicar el sitio en un hosting real

Sigue `DESPLIEGUE.md` paso a paso (Render + Vercel + Railway, todo con planes gratuitos). El proyecto ya incluye los archivos de configuración necesarios (`render.yaml`, `Procfile`, `vercel.json`, `public/_redirects`).

## Endpoints principales de la API

| Método | Ruta | Protegida |
|---|---|---|
| POST | /api/auth/registro, /api/auth/login | No (rate-limited) |
| GET | /api/auth/perfil | Sí (cookie de sesión) |
| POST | /api/auth/logout | No |
| GET | /api/blog | No |
| GET | /api/blog/admin/todos (filtros: busqueda, estado) | Sí (admin) |
| POST / PUT / DELETE | /api/blog | Sí (admin) |
| GET | /api/testimonios | No |
| GET | /api/testimonios/admin/todos (filtros: busqueda, destacado) | Sí (admin) |
| POST / PUT / DELETE | /api/testimonios | Sí (admin) |
| POST / DELETE | /api/boletin | No |
| POST | /api/calculadora/personal \| /ampliada | Opcional (guarda historial si hay sesión) |
| GET | /api/calculadora/historial (filtro: tipo) | Sí (cookie de sesión) |
| DELETE | /api/calculadora/historial/:id | Sí (solo el dueño del registro) |

## Seguridad (resumen — detalle completo en `SEGURIDAD.md`)

- Sentencias preparadas en el 100% de las consultas (capa `repositories/`).
- Contraseñas con `bcrypt`. Sesión con JWT guardado en **cookie httpOnly** (no accesible por JS, inmune a robo vía XSS).
- Validación estricta por regex en frontend **y** revalidación total en backend (nunca se confía en el cliente).
- Sanitización anti-XSS en backend; React escapa automáticamente en el renderizado.
- `helmet` + `express-rate-limit` + CORS restringido con `credentials` + límite de tamaño de payload.
- Autorización verificada siempre en el backend (no solo ocultando botones en la interfaz): un usuario normal nunca puede ejecutar acciones de admin ni ver el historial de otra persona, aunque manipule la URL.
- Manejador de errores central: el usuario siempre recibe JSON con mensaje amigable y código HTTP correcto; el detalle técnico completo se guarda en `backend/logs/error.log`, nunca se expone.
