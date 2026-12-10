// js/auth.js
// Maneja los formularios de login.html y registro.html

document.addEventListener('DOMContentLoaded', () => {
  inicializarFormularioLogin();
  inicializarFormularioRegistro();
});

function mostrarError(input, mensaje) {
  const contenedor = input.closest('.campo');
  const spanError = contenedor.querySelector('.mensaje-error');
  spanError.textContent = mensaje;
  spanError.classList.add('visible');
  input.style.borderColor = '#c0392b';
}

function limpiarError(input) {
  const contenedor = input.closest('.campo');
  const spanError = contenedor.querySelector('.mensaje-error');
  spanError.classList.remove('visible');
  input.style.borderColor = '';
}

function guardarSesion(token, usuario) {
  localStorage.setItem('ww_token', token);
  localStorage.setItem('ww_nombre', usuario.nombre);
  localStorage.setItem('ww_email', usuario.email);
  localStorage.setItem('ww_rol', usuario.rol);
}

// ---------------- LOGIN ----------------
function inicializarFormularioLogin() {
  const formulario = document.getElementById('form-login');
  if (!formulario) return;

  const campoEmail = formulario.querySelector('#login-email');
  const campoPassword = formulario.querySelector('#login-password');
  const mensajeExito = formulario.querySelector('.mensaje-exito');
  const mensajeGeneral = formulario.querySelector('.mensaje-error-general');

  formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    let valido = true;

    limpiarError(campoEmail);
    limpiarError(campoPassword);
    if (mensajeGeneral) mensajeGeneral.classList.remove('visible');

    if (!esCorreoValido(campoEmail.value.trim())) {
      mostrarError(campoEmail, 'Ingresa un correo electrónico válido.');
      valido = false;
    }
    if (campoPassword.value.length < 1) {
      mostrarError(campoPassword, 'La contraseña es obligatoria.');
      valido = false;
    }
    if (!valido) return;

    const boton = formulario.querySelector('button[type="submit"]');
    boton.disabled = true;
    boton.textContent = 'Ingresando...';

    try {
      const respuesta = await ApiWaterzumpango.login({
        email: campoEmail.value.trim(),
        password: campoPassword.value
      });
      guardarSesion(respuesta.token, respuesta.usuario);
      mensajeExito.textContent = '¡Bienvenido/a de nuevo! Redirigiendo...';
      mensajeExito.classList.add('visible');
      setTimeout(() => { window.location.href = 'index.html'; }, 900);
    } catch (error) {
      if (mensajeGeneral) {
        mensajeGeneral.textContent = error.message;
        mensajeGeneral.classList.add('visible');
      }
    } finally {
      boton.disabled = false;
      boton.textContent = 'Iniciar sesión';
    }
  });
}

// ---------------- REGISTRO ----------------
function inicializarFormularioRegistro() {
  const formulario = document.getElementById('form-registro');
  if (!formulario) return;

  const campoNombre = formulario.querySelector('#registro-nombre');
  const campoEmail = formulario.querySelector('#registro-email');
  const campoPassword = formulario.querySelector('#registro-password');
  const campoConfirmar = formulario.querySelector('#registro-confirmar');
  const mensajeExito = formulario.querySelector('.mensaje-exito');
  const mensajeGeneral = formulario.querySelector('.mensaje-error-general');

  formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    let valido = true;

    [campoNombre, campoEmail, campoPassword, campoConfirmar].forEach(limpiarError);
    if (mensajeGeneral) mensajeGeneral.classList.remove('visible');

    if (campoNombre.value.trim().length < 2) {
      mostrarError(campoNombre, 'Escribe tu nombre completo.');
      valido = false;
    }
    if (!esCorreoValido(campoEmail.value.trim())) {
      mostrarError(campoEmail, 'Ingresa un correo electrónico válido.');
      valido = false;
    }
    if (campoPassword.value.length < 6) {
      mostrarError(campoPassword, 'La contraseña debe tener al menos 6 caracteres.');
      valido = false;
    }
    if (campoConfirmar.value !== campoPassword.value) {
      mostrarError(campoConfirmar, 'Las contraseñas no coinciden.');
      valido = false;
    }
    if (!valido) return;

    const boton = formulario.querySelector('button[type="submit"]');
    boton.disabled = true;
    boton.textContent = 'Creando cuenta...';

    try {
      const respuesta = await ApiWaterzumpango.registrar({
        nombre: campoNombre.value.trim(),
        email: campoEmail.value.trim(),
        password: campoPassword.value
      });
      guardarSesion(respuesta.token, respuesta.usuario);
      mensajeExito.textContent = '¡Cuenta creada! Redirigiendo...';
      mensajeExito.classList.add('visible');
      setTimeout(() => { window.location.href = 'index.html'; }, 900);
    } catch (error) {
      if (mensajeGeneral) {
        mensajeGeneral.textContent = error.message;
        mensajeGeneral.classList.add('visible');
      }
    } finally {
      boton.disabled = false;
      boton.textContent = 'Crear cuenta';
    }
  });
}
