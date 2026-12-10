// js/evaluacion.js
// Cuestionario rápido: "¿Qué tan sostenible eres con el agua?"

const PREGUNTAS_EVALUACION = [
  {
    texto: '¿Cuánto tiempo duran tus duchas?',
    opciones: [
      { texto: 'Menos de 5 minutos', puntos: 3 },
      { texto: 'Entre 5 y 10 minutos', puntos: 2 },
      { texto: 'Más de 10 minutos', puntos: 0 }
    ]
  },
  {
    texto: '¿Cierras la llave mientras te cepillas los dientes o te enjabonas?',
    opciones: [
      { texto: 'Siempre', puntos: 3 },
      { texto: 'A veces', puntos: 1 },
      { texto: 'Casi nunca', puntos: 0 }
    ]
  },
  {
    texto: '¿Con qué frecuencia comes carne roja?',
    opciones: [
      { texto: 'Rara vez o nunca', puntos: 3 },
      { texto: 'Algunas veces por semana', puntos: 2 },
      { texto: 'Todos los días', puntos: 0 }
    ]
  },
  {
    texto: '¿Qué tan seguido compras ropa nueva?',
    opciones: [
      { texto: 'Pocas veces al año', puntos: 3 },
      { texto: 'Una vez al mes', puntos: 1 },
      { texto: 'Varias veces al mes', puntos: 0 }
    ]
  },
  {
    texto: '¿Reutilizas o recolectas agua en casa (lluvia, agua de cocción, etc.)?',
    opciones: [
      { texto: 'Sí, regularmente', puntos: 3 },
      { texto: 'A veces', puntos: 1 },
      { texto: 'No lo había pensado', puntos: 0 }
    ]
  }
];

document.addEventListener('DOMContentLoaded', inicializarQuiz);

function inicializarQuiz() {
  const contenedor = document.getElementById('quiz-evaluacion');
  const formulario = document.getElementById('form-evaluacion');
  if (!contenedor || !formulario) return;

  contenedor.innerHTML =
    PREGUNTAS_EVALUACION.map(
      (pregunta, indicePregunta) => `
    <div class="campo">
      <label>${indicePregunta + 1}. ${pregunta.texto}</label>
      ${pregunta.opciones
        .map(
          (opcion) => `
        <label style="display:flex; align-items:center; gap:0.5rem; font-weight:400; margin:0.4rem 0; cursor:pointer;">
          <input type="radio" name="pregunta-${indicePregunta}" value="${opcion.puntos}" required>
          ${opcion.texto}
        </label>
      `
        )
        .join('')}
    </div>
  `
    ).join('') + `<button type="submit" class="btn btn-primario" style="width:100%;">Ver mi resultado</button>`;

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    let total = 0;
    let completo = true;
    PREGUNTAS_EVALUACION.forEach((_, indice) => {
      const seleccionado = formulario.querySelector(`input[name="pregunta-${indice}"]:checked`);
      if (!seleccionado) {
        completo = false;
        return;
      }
      total += Number(seleccionado.value);
    });

    if (!completo) {
      alert('Por favor responde todas las preguntas antes de continuar.');
      return;
    }

    mostrarResultadoQuiz(total, formulario);
  });
}

function mostrarResultadoQuiz(puntaje, formulario) {
  const maximo = PREGUNTAS_EVALUACION.length * 3;
  const caja = document.getElementById('resultado-evaluacion');
  const nombreUsuario = (localStorage.getItem('ww_nombre') || '').split(' ')[0];

  let nivel, mensaje, clase;
  const porcentaje = (puntaje / maximo) * 100;

  if (porcentaje >= 75) {
    nivel = 'Muy sostenible';
    clase = 'badge-bajo';
    mensaje = 'Tus hábitos ya cuidan el agua de forma ejemplar. ¡Sigue así y comparte tus prácticas con tu comunidad!';
  } else if (porcentaje >= 50) {
    nivel = 'Sostenible';
    clase = 'badge-moderado';
    mensaje = 'Vas por buen camino. Con algunos ajustes pequeños en tu rutina puedes reducir aún más tu impacto.';
  } else if (porcentaje >= 25) {
    nivel = 'Poco sostenible';
    clase = 'badge-alto';
    mensaje = 'Hay varias oportunidades de mejora. Revisa nuestras guías de ahorro para empezar hoy mismo.';
  } else {
    nivel = 'Necesita atención urgente';
    clase = 'badge-muy-alto';
    mensaje = 'Tu consumo de agua es muy alto. Te recomendamos usar nuestra calculadora para identificar dónde ahorrar.';
  }

  const encabezado = nombreUsuario
    ? `<p><strong>${nombreUsuario}</strong>, obtuviste <strong>${puntaje} de ${maximo} puntos</strong></p>`
    : `<p>Obtuviste <strong>${puntaje} de ${maximo} puntos</strong></p>`;

  caja.innerHTML = `
    ${encabezado}
    <span class="badge-nivel ${clase}" style="margin:0.8rem 0; display:inline-block;">${nivel}</span>
    <p style="margin-top:0.8rem;">${mensaje}</p>
    <div style="display:flex; gap:0.8rem; flex-wrap:wrap; margin-top:1.2rem;">
      <a href="calculadora-personal.html" class="btn btn-primario">Calcular mi huella hídrica exacta</a>
      <button type="button" id="btn-reiniciar-quiz" class="btn btn-outline">Volver a contestar</button>
    </div>
  `;
  caja.classList.add('visible');
  caja.scrollIntoView({ behavior: 'smooth', block: 'center' });

  const btnReiniciar = document.getElementById('btn-reiniciar-quiz');
  if (btnReiniciar && formulario) {
    btnReiniciar.addEventListener('click', () => {
      formulario.reset();
      caja.classList.remove('visible');
      formulario.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
}