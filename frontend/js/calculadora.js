// js/calculadora.js
// Controla los formularios de las calculadoras y pinta el resultado sin recargar la página

document.addEventListener('DOMContentLoaded', () => {
  inicializarCalculadora('form-calc-personal', ApiWaterzumpango.calcularPersonal);
  inicializarCalculadora('form-calc-ampliada', ApiWaterzumpango.calcularAmpliada);
});

function inicializarCalculadora(idFormulario, funcionApi) {
  const formulario = document.getElementById(idFormulario);
  if (!formulario) return;

  const resultadoBox = document.getElementById(`resultado-${idFormulario}`);

  formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    // Validación: todos los campos numéricos requeridos deben ser >= 0
    const camposNumericos = formulario.querySelectorAll('input[type="number"]');
    let valido = true;
    camposNumericos.forEach((input) => {
      const error = input.closest('.campo').querySelector('.mensaje-error');
      if (input.value === '' || Number(input.value) < 0) {
        if (error) {
          error.textContent = 'Ingresa un valor válido (0 o mayor).';
          error.classList.add('visible');
        }
        input.style.borderColor = '#c0392b';
        valido = false;
      } else if (error) {
        error.classList.remove('visible');
        input.style.borderColor = '';
      }
    });
    if (!valido) return;

    // Arma el objeto con todos los campos del formulario (inputs y selects)
    const datos = {};
    new FormData(formulario).forEach((valor, clave) => {
      datos[clave] = valor;
    });

    const boton = formulario.querySelector('button[type="submit"]');
    boton.disabled = true;
    boton.textContent = 'Calculando...';

    try {
      const { resultado } = await funcionApi(datos);
      pintarResultado(resultadoBox, resultado);
    } catch (error) {
      alert(error.message || 'No se pudo calcular tu huella hídrica. Intenta de nuevo.');
    } finally {
      boton.disabled = false;
      boton.textContent = 'Calcular mi huella hídrica';
    }
  });
}

function pintarResultado(caja, resultado) {
  const claseBadge = {
    bajo: 'badge-bajo',
    moderado: 'badge-moderado',
    alto: 'badge-alto',
    'muy alto': 'badge-muy-alto'
  }[resultado.nivel] || 'badge-moderado';

  caja.innerHTML = `
    <p>Tu consumo estimado es de:</p>
    <div class="litros-grandes">${resultado.litrosDia.toLocaleString('es-MX')} L / día</div>
    <p style="margin: 0.5rem 0 1rem;">equivalente a <strong>${resultado.litrosAnio.toLocaleString('es-MX')} litros al año</strong></p>
    <span class="badge-nivel ${claseBadge}">Nivel de consumo: ${resultado.nivel}</span>
    <p style="margin-top:0.85rem; font-size:0.85rem; color:var(--verde-accion); font-weight:600;">
      ✓ Resultado guardado en tu cuenta.
    </p>
    <p style="margin-top:0.9rem; font-size:0.9rem;">
      Pequeños cambios en tu rutina pueden reducir significativamente este número.
      Visita nuestra sección de <a href="evaluacion-huella.html" style="color:var(--azul-principal); font-weight:700;">evaluación de la huella hídrica</a> para más recomendaciones.
    </p>
  `;
  caja.classList.add('visible');
  caja.scrollIntoView({ behavior: 'smooth', block: 'center' });
}