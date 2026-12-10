// js/main.js
// Comportamiento compartido por TODAS las páginas: protección de rutas, logo global, navegación sin saltos, tema oscuro con cookies, banner, menú, sesión, boletín y blog.

// Nombre exacto de tu imagen dentro de la carpeta frontend/img/ (ej. 'logo.png' o 'logo.jpg').
const NOMBRE_ARCHIVO_LOGO = 'logo.png';
const SCRIPT_ACTUAL_SRC = document.currentScript ? document.currentScript.src : '';
const RUTA_LOGO_PROPIO = NOMBRE_ARCHIVO_LOGO && SCRIPT_ACTUAL_SRC
  ? new URL(`../img/${NOMBRE_ARCHIVO_LOGO}`, SCRIPT_ACTUAL_SRC).href
  : '';

// Proteger las 3 web apps (herramientas) para exigir inicio de sesión
if (window.location.pathname.includes('/herramientas/') && !localStorage.getItem('ww_token')) {
  window.location.replace('../login.html');
}

// Aplicar estilos críticos y tema guardado de inmediato para evitar parpadeos o saltos al cambiar de página
inyectarEstilosGlobales();
if (document.body && getCookie('tema_waterzumpango') === 'oscuro') {
  document.body.classList.add('modo-oscuro');
}
if (!window.location.hash) {
  window.scrollTo(0, 0);
}

document.addEventListener('DOMContentLoaded', () => {
  inyectarEstilosGlobales();
  inicializarLogoGlobal();
  inicializarMenuMovil();
  inicializarSubmenusMovil();
  marcarEnlaceActivo();
  reflejarSesionEnNavbar();
  inicializarTemaOscuro();
  inicializarBannerCookies();
  inicializarRespaldoImagenes();
  inicializarFormularioBoletin();
  inicializarAcordeones();
  cargarArticulosBlog();
});

// ============================================================================
// 0. LOGO GLOBAL (FAVICON EN PESTAÑA + LOGO EN HEADER Y FOOTER)
// ============================================================================
function inicializarLogoGlobal() {
  const svgLogo = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="30" height="30" aria-hidden="true">
      <defs>
        <linearGradient id="wzGotaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="55%" stop-color="#0e7bb2"/>
          <stop offset="100%" stop-color="#1fa37a"/>
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill="#063a5e"/>
      <path d="M32 11 C32 11 17 28.5 17 39 C17 47.3 23.7 54 32 54 C40.3 54 47 47.3 47 39 C47 28.5 32 11 32 11 Z" fill="url(#wzGotaGrad)"/>
      <path d="M23 39 C23 44.5 27 48.5 32.5 48.5" fill="none" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" opacity="0.88"/>
    </svg>
  `.trim();

  const svgDataUrl = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svgLogo);

  function aplicarLogo(usarImagenPropia) {
    const urlIcono = usarImagenPropia ? RUTA_LOGO_PROPIO : svgDataUrl;

    // 1. Poner el ícono en la pestaña del navegador (reemplaza el mundo gris)
    document.querySelectorAll("link[rel*='icon']").forEach((el) => el.remove());
    const linkFavicon = document.createElement('link');
    linkFavicon.rel = 'icon';
    linkFavicon.href = urlIcono;
    document.head.appendChild(linkFavicon);

    // 2. Reemplazar el emoji de gota en el header y en el footer por el logo
    document.querySelectorAll('.logo .logo-icono, .footer-logo .logo-icono').forEach((contenedorIcono) => {
      contenedorIcono.classList.add('logo-svg-contenedor');
      if (usarImagenPropia) {
        contenedorIcono.innerHTML = `<img src="${RUTA_LOGO_PROPIO}" alt="Logo Waterzumpango" class="logo-img-personalizado">`;
      } else {
        contenedorIcono.innerHTML = svgLogo;
      }
    });
  }

  if (RUTA_LOGO_PROPIO) {
    const imgPrueba = new Image();
    imgPrueba.onload = () => aplicarLogo(true);
    imgPrueba.onerror = () => aplicarLogo(false);
    imgPrueba.src = RUTA_LOGO_PROPIO;
  } else {
    aplicarLogo(false);
  }
}

// ============================================================================
// 1. GESTIÓN DE COOKIES (CON EXPIRACIÓN DEFINIDA DE 30 DÍAS)
// ============================================================================
function setCookie(nombre, valor, dias) {
  const fecha = new Date();
  fecha.setTime(fecha.getTime() + dias * 24 * 60 * 60 * 1000);
  const expiracion = 'expires=' + fecha.toUTCString();
  document.cookie = `${nombre}=${encodeURIComponent(valor)};${expiracion};path=/;SameSite=Lax`;
}

function getCookie(nombre) {
  const nombreBuscado = nombre + '=';
  const listaCookies = document.cookie.split(';');
  for (let i = 0; i < listaCookies.length; i++) {
    const c = listaCookies[i].trim();
    if (c.indexOf(nombreBuscado) === 0) {
      return decodeURIComponent(c.substring(nombreBuscado.length, c.length));
    }
  }
  return '';
}

// ============================================================================
// 2. MODO OSCURO PERSISTENTE EN TODAS LAS PÁGINAS (COOKIE: tema_waterzumpango)
// ============================================================================
function inicializarTemaOscuro() {
  const contenedorAuth = document.querySelector('.nav-auth');
  let btnTema = document.getElementById('btn-tema');

  if (contenedorAuth && !btnTema) {
    btnTema = document.createElement('button');
    btnTema.id = 'btn-tema';
    btnTema.type = 'button';
    btnTema.className = 'btn btn-outline';
    btnTema.textContent = '🌙 Modo oscuro';
    contenedorAuth.prepend(btnTema);
  }

  function aplicarTema(tema) {
    if (tema === 'oscuro') {
      document.body.classList.add('modo-oscuro');
      if (btnTema) btnTema.textContent = '☀️ Modo claro';
    } else {
      document.body.classList.remove('modo-oscuro');
      if (btnTema) btnTema.textContent = '🌙 Modo oscuro';
    }
  }

  const temaGuardado = getCookie('tema_waterzumpango') || 'claro';
  aplicarTema(temaGuardado);

  if (btnTema) {
    btnTema.addEventListener('click', () => {
      const esOscuro = document.body.classList.contains('modo-oscuro');
      const nuevoTema = esOscuro ? 'claro' : 'oscuro';
      aplicarTema(nuevoTema);
      setCookie('tema_waterzumpango', nuevoTema, 30);
    });
  }
}

// ============================================================================
// 3. BANNER GLOBAL DE CONSENTIMIENTO DE COOKIES (COOKIE: cookies_aceptadas)
// ============================================================================
function inicializarBannerCookies() {
  if (getCookie('cookies_aceptadas') === 'si') return;
  if (document.getElementById('banner-cookies')) return;

  const banner = document.createElement('div');
  banner.id = 'banner-cookies';
  banner.innerHTML = `
    <div class="banner-cookies-contenido">
      <p>
        🍪 Utilizamos cookies propias con expiración de 30 días para guardar tu preferencia de tema (claro/oscuro) y recordar tu correo de acceso.
      </p>
      <button id="btn-aceptar-cookies" type="button" class="btn btn-primario">Aceptar cookies</button>
    </div>
  `;
  document.body.appendChild(banner);

  document.getElementById('btn-aceptar-cookies').addEventListener('click', () => {
    setCookie('cookies_aceptadas', 'si', 30);
    banner.remove();
  });
}

// ============================================================================
// 4. ESTILOS GLOBALES (SIN SALTOS DE SCROLL, SUBMENÚ PULIDO Y MODO OSCURO)
// ============================================================================
function inyectarEstilosGlobales() {
  if (document.getElementById('estilos-globales-waterzumpango')) return;

  const estilo = document.createElement('style');
  estilo.id = 'estilos-globales-waterzumpango';
  estilo.textContent = `
    /* Evita el salto animado de scroll al cambiar entre páginas */
    html {
      scroll-behavior: auto !important;
    }

    /* Alineación del logo SVG/imagen */
    .logo,
    .footer-logo {
      display: inline-flex;
      align-items: center;
      gap: 0.55rem;
    }

    .logo-svg-contenedor {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .logo-img-personalizado {
      width: 34px;
      height: 34px;
      object-fit: cover;
      border-radius: 50%;
    }

    /* Alineación uniforme en barra de navegación */
    .navbar.contenedor {
      max-width: 1280px;
      gap: 1rem;
    }

    .nav-links {
      gap: 1.1rem;
    }

    .nav-links > li > a {
      font-size: 0.92rem;
      white-space: nowrap;
    }

    /* Submenú desplegable compacto y sin saltos */
    .tiene-submenu {
      position: relative;
    }

    .submenu {
      padding: 0.45rem 0 !important;
      min-width: 245px !important;
      border-radius: 10px !important;
      top: 100% !important;
      margin-top: 0 !important;
    }

    .submenu li {
      margin: 0 !important;
      padding: 0 !important;
    }

    .submenu a {
      display: block !important;
      padding: 0.55rem 1.1rem !important;
      line-height: 1.35 !important;
      font-size: 0.9rem !important;
      transition: background-color 0.15s ease, color 0.15s ease !important;
    }

    .submenu a:hover {
      background-color: rgba(14, 123, 178, 0.08) !important;
    }

    .nav-auth {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      flex-shrink: 0;
    }

    .nav-auth .btn,
    #btn-tema {
      padding: 0.45rem 0.9rem !important;
      font-size: 0.85rem !important;
      white-space: nowrap;
    }

    #btn-tema {
      border-radius: 999px;
      font-weight: 600;
      cursor: pointer;
    }

    .saludo-usuario {
      font-weight: 600;
      font-size: 0.9rem;
      color: var(--azul-profundo);
      white-space: nowrap;
      margin-right: 0.2rem;
    }

    /* Ajuste compacto en cajas de Login y Registro */
    .auth-wrapper {
      padding: 2rem 1rem 3rem !important;
    }

    .auth-caja {
      padding: 2rem !important;
    }

    /* Ocultar mensajes de alerta cuando están vacíos */
    .mensaje-exito:empty,
    .mensaje-error-general:empty {
      display: none !important;
    }

    .mensaje-exito {
      padding: 0.75rem 1rem;
      border-radius: 8px;
      margin-bottom: 1rem;
      font-weight: 600;
      font-size: 0.92rem;
    }

    /* Banner de cookies */
    #banner-cookies {
      position: fixed;
      bottom: 0;
      left: 0;
      width: 100%;
      background: #0f2027;
      color: #ffffff;
      padding: 0.9rem 1.2rem;
      z-index: 9999;
      box-shadow: 0 -4px 16px rgba(0, 0, 0, 0.35);
      border-top: 2px solid #0e7bb2;
    }

    .banner-cookies-contenido {
      max-width: 1200px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 1rem;
      text-align: center;
    }

    .banner-cookies-contenido p {
      margin: 0;
      font-size: 0.9rem;
      color: #f1f5f9;
    }

    #btn-aceptar-cookies {
      padding: 0.45rem 1.1rem;
      font-size: 0.88rem;
      cursor: pointer;
    }

    /* Reglas globales de Modo Oscuro */
    body.modo-oscuro {
      background-color: #0b131e !important;
      color: #e2e8f0 !important;
    }

    body.modo-oscuro .header,
    body.modo-oscuro .submenu {
      background-color: #111c2b !important;
      border: 1px solid #1e293b !important;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.55) !important;
    }

    body.modo-oscuro .logo,
    body.modo-oscuro .nav-links a,
    body.modo-oscuro .submenu a,
    body.modo-oscuro .menu-toggle {
      color: #f1f5f9 !important;
    }

    body.modo-oscuro .saludo-usuario {
      color: #7dd3fc !important;
    }

    body.modo-oscuro .nav-links a:hover,
    body.modo-oscuro .nav-links a.activo,
    body.modo-oscuro .submenu a:hover {
      color: #38bdf8 !important;
    }

    body.modo-oscuro .submenu a:hover {
      background-color: #1e293b !important;
    }

    body.modo-oscuro .seccion,
    body.modo-oscuro .auth-wrapper {
      background-color: #0b131e !important;
      color: #e2e8f0 !important;
    }

    body.modo-oscuro .seccion-alt {
      background-color: #111c2b !important;
      color: #e2e8f0 !important;
    }

    body.modo-oscuro .tarjeta,
    body.modo-oscuro .tarjeta-stat,
    body.modo-oscuro .panel-calculadora,
    body.modo-oscuro .auth-caja,
    body.modo-oscuro .acordeon-item {
      background-color: #162232 !important;
      color: #e2e8f0 !important;
      border-color: #263548 !important;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.45) !important;
    }

    body.modo-oscuro .seccion h1,
    body.modo-oscuro .seccion h2,
    body.modo-oscuro .seccion h3,
    body.modo-oscuro .auth-caja h1,
    body.modo-oscuro .tarjeta h3,
    body.modo-oscuro .tarjeta-cuerpo h3,
    body.modo-oscuro .acordeon-pregunta {
      color: #38bdf8 !important;
    }

    body.modo-oscuro .seccion p,
    body.modo-oscuro .titulo-seccion p,
    body.modo-oscuro .tarjeta p,
    body.modo-oscuro .tarjeta-cuerpo p,
    body.modo-oscuro .tarjeta-stat p,
    body.modo-oscuro .auth-caja p,
    body.modo-oscuro .acordeon-respuesta p,
    body.modo-oscuro label {
      color: #e2e8f0 !important;
    }

    /* Alertas de éxito y error legibles en Modo Oscuro */
    body.modo-oscuro .mensaje-exito {
      background-color: #064e3b !important;
      color: #a7f3d0 !important;
      border: 1px solid #10b981 !important;
    }

    body.modo-oscuro .mensaje-error-general {
      background-color: #450a0a !important;
      color: #fecaca !important;
      border: 1px solid #ef4444 !important;
      padding: 0.75rem 1rem;
      border-radius: 8px;
    }

    body.modo-oscuro .tarjeta-stat .numero {
      color: #34d399 !important;
    }

    body.modo-oscuro .etiqueta {
      background-color: #1e3a5f !important;
      color: #7dd3fc !important;
    }

    body.modo-oscuro input,
    body.modo-oscuro select,
    body.modo-oscuro textarea {
      background-color: #0f172a !important;
      color: #f1f5f9 !important;
      border-color: #334155 !important;
    }

    /* Evitar recuadro blanco al autocompletar contraseñas en Chrome */
    body.modo-oscuro input:-webkit-autofill,
    body.modo-oscuro input:-webkit-autofill:hover,
    body.modo-oscuro input:-webkit-autofill:focus {
      -webkit-box-shadow: 0 0 0 1000px #0f172a inset !important;
      -webkit-text-fill-color: #f1f5f9 !important;
      transition: background-color 5000s ease-in-out 0s;
    }

    body.modo-oscuro .btn-outline {
      color: #38bdf8 !important;
      border-color: #38bdf8 !important;
      background-color: transparent !important;
    }

    body.modo-oscuro .btn-outline:hover {
      background-color: #1e293b !important;
    }

    body.modo-oscuro #btn-tema {
      background-color: #1e293b !important;
      color: #fde047 !important;
      border-color: #fde047 !important;
    }

    body.modo-oscuro .hero h1,
    body.modo-oscuro .hero p,
    body.modo-oscuro .cta-franja h2,
    body.modo-oscuro .cta-franja p {
      color: #ffffff !important;
    }
  `;
  document.head.appendChild(estilo);
}

// ============================================================================
// 5. RESPALDO AUTOMÁTICO PARA IMÁGENES ROTAS
// ============================================================================
function inicializarRespaldoImagenes() {
  document.addEventListener(
    'error',
    (evento) => {
      const elemento = evento.target;
      if (elemento && elemento.tagName === 'IMG' && !elemento.dataset.respaldoAplicado) {
        elemento.dataset.respaldoAplicado = 'true';
        const texto = encodeURIComponent(elemento.alt || 'Waterzumpango');
        elemento.src = `data:image/svg+xml;charset=UTF-8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="350" viewBox="0 0 600 350"><rect width="600" height="350" fill="%230e7bb2"/><text x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" fill="%23ffffff" font-family="sans-serif" font-size="22">💧 ${texto}</text></svg>`;
      }
    },
    true
  );
}

// ============================================================================
// 6. FUNCIONES ORIGINALES DE NAVEGACIÓN, SESIÓN, BOLETÍN Y BLOG
// ============================================================================

function inicializarAcordeones() {
  document.querySelectorAll('.acordeon-pregunta').forEach((boton) => {
    boton.addEventListener('click', () => {
      const item = boton.closest('.acordeon-item');
      item.classList.toggle('abierto');
    });
  });
}

function inicializarMenuMovil() {
  const boton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (!boton || !nav) return;
  boton.addEventListener('click', () => nav.classList.toggle('abierto'));
}

function inicializarSubmenusMovil() {
  document.querySelectorAll('.tiene-submenu > a').forEach((enlace) => {
    enlace.addEventListener('click', (evento) => {
      if (window.innerWidth <= 700) {
        evento.preventDefault();
        enlace.parentElement.classList.toggle('abierto');
      }
    });
  });
}

function marcarEnlaceActivo() {
  const rutaActual = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach((enlace) => {
    const destino = enlace.getAttribute('href').split('/').pop();
    if (destino === rutaActual) enlace.classList.add('activo');
  });
}

function reflejarSesionEnNavbar() {
  const contenedorAuth = document.querySelector('.nav-auth');
  if (!contenedorAuth) return;

  const token = localStorage.getItem('ww_token');
  const nombre = localStorage.getItem('ww_nombre');

  if (token && nombre) {
    contenedorAuth.innerHTML = `
      <span class="saludo-usuario">Hola, ${nombre.split(' ')[0]}</span>
      <button id="btn-cerrar-sesion" type="button" class="btn btn-outline">Cerrar sesión</button>
    `;
    document.getElementById('btn-cerrar-sesion').addEventListener('click', () => {
      localStorage.removeItem('ww_token');
      localStorage.removeItem('ww_nombre');
      window.location.reload();
    });
  }
}

function inicializarFormularioBoletin() {
  const formulario = document.getElementById('form-boletin');
  if (!formulario) return;

  formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const input = formulario.querySelector('input[type="email"]');
    const mensaje = formulario.querySelector('.mensaje-boletin');
    const boton = formulario.querySelector('button');

    mensaje.textContent = '';
    boton.disabled = true;
    boton.textContent = 'Enviando...';

    try {
      const respuesta = await ApiWaterzumpango.suscribirBoletin(input.value.trim());
      mensaje.style.color = '#8fe3c0';
      mensaje.textContent = respuesta.mensaje;
      formulario.reset();
    } catch (error) {
      mensaje.style.color = '#ffb4a8';
      mensaje.textContent = error.message;
    } finally {
      boton.disabled = false;
      boton.textContent = 'Suscribirme';
    }
  });
}

function esCorreoValido(correo) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
}

async function cargarArticulosBlog() {
  const contenedor = document.getElementById('lista-blog');
  if (!contenedor) return;

  try {
    const { articulos } = await ApiWaterzumpango.listarBlog();
    if (!articulos.length) return;

    contenedor.innerHTML = articulos
      .map(
        (articulo) => `
      <div class="tarjeta">
        <img src="${articulo.imagen_url || 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=600&auto=format&fit=crop'}" alt="${articulo.titulo}">
        <div class="tarjeta-cuerpo">
          <span class="etiqueta">Comunidad</span>
          <h3>${articulo.titulo}</h3>
          <p>${articulo.resumen}</p>
        </div>
      </div>
    `
      )
      .join('');
  } catch (error) {
    console.warn('No se pudieron cargar los artículos dinámicos, se muestra el contenido estático.', error.message);
  }
}