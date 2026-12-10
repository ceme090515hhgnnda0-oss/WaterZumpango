// js/main.js
// Comportamiento compartido por TODAS las páginas: menú, sesión, boletín, etc.

document.addEventListener('DOMContentLoaded', () => {
  inicializarMenuMovil();
  inicializarSubmenusMovil();
  marcarEnlaceActivo();
  reflejarSesionEnNavbar();
  inicializarFormularioBoletin();
  inicializarAcordeones();
});

// --- Acordeón reutilizable (Glosario y Preguntas frecuentes) ---
function inicializarAcordeones() {
  document.querySelectorAll('.acordeon-pregunta').forEach((boton) => {
    boton.addEventListener('click', () => {
      const item = boton.closest('.acordeon-item');
      item.classList.toggle('abierto');
    });
  });
}

// --- Menú hamburguesa en móvil ---
function inicializarMenuMovil() {
  const boton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav-links');
  if (!boton || !nav) return;
  boton.addEventListener('click', () => nav.classList.toggle('abierto'));
}

// En móvil, los submenús (Huella hídrica / Herramientas) se abren con clic, no con hover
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

// Resalta en el menú la página donde el usuario está parado
function marcarEnlaceActivo() {
  const rutaActual = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach((enlace) => {
    const destino = enlace.getAttribute('href').split('/').pop();
    if (destino === rutaActual) enlace.classList.add('activo');
  });
}

// Cambia el bloque de "Iniciar sesión / Registrarte" por el nombre del usuario si ya inició sesión
function reflejarSesionEnNavbar() {
  const contenedorAuth = document.querySelector('.nav-auth');
  if (!contenedorAuth) return;

  const token = localStorage.getItem('ww_token');
  const nombre = localStorage.getItem('ww_nombre');

  if (token && nombre) {
    contenedorAuth.innerHTML = `
      <span style="font-weight:600; color: var(--azul-profundo);">Hola, ${nombre.split(' ')[0]}</span>
      <button id="btn-cerrar-sesion" class="btn btn-outline" style="padding:0.5rem 1.1rem;">Cerrar sesión</button>
    `;
    document.getElementById('btn-cerrar-sesion').addEventListener('click', () => {
      localStorage.removeItem('ww_token');
      localStorage.removeItem('ww_nombre');
      window.location.reload();
    });
  }
}

// --- Formulario de suscripción al boletín (footer, en todas las páginas) ---
function inicializarFormularioBoletin() {
  const formulario = document.getElementById('form-boletin');
  if (!formulario) return;

  formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault(); // evita recargar la página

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

// --- Utilidad de validación de correo, reutilizable en varios formularios ---
function esCorreoValido(correo) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
}

// --- Carga dinámica (sin recargar) de los últimos artículos del blog en la home ---
async function cargarArticulosBlog() {
  const contenedor = document.getElementById('lista-blog');
  if (!contenedor) return;

  try {
    const { articulos } = await ApiWaterzumpango.listarBlog();
    if (!articulos.length) return; // se deja el contenido estático de respaldo del HTML

    contenedor.innerHTML = articulos.map((articulo) => `
      <div class="tarjeta">
        <img src="${articulo.imagen_url || 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=600&auto=format&fit=crop'}" alt="${articulo.titulo}">
        <div class="tarjeta-cuerpo">
          <span class="etiqueta">Comunidad</span>
          <h3>${articulo.titulo}</h3>
          <p>${articulo.resumen}</p>
        </div>
      </div>
    `).join('');
  } catch (error) {
    console.warn('No se pudieron cargar los artículos dinámicos, se muestra el contenido estático.', error.message);
  }
}

document.addEventListener('DOMContentLoaded', cargarArticulosBlog);
