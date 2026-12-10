// services/calculadora.service.js
const calculosRepo = require('../repositories/calculos.repository');
const ErrorAplicacion = require('../utils/ErrorAplicacion');

// Factores de referencia en litros (valores educativos, documentados para la defensa oral)
const FACTORES = {
  ducha_min: 9,
  llave_min: 6,
  inodoro_descarga: 8,
  lavadora_carga: 60,
  lavavajillas_carga: 15,
  comida_carne_dia: 1500,
  comida_mixta_dia: 900,
  comida_vegetariana_dia: 600,
  ropa_mes: 2000
};

function calcularNivel(litrosDia) {
  if (litrosDia < 100) return 'bajo';
  if (litrosDia < 200) return 'moderado';
  if (litrosDia < 350) return 'alto';
  return 'muy alto';
}

// Valida que cada campo numérico venga, sea un número y esté en un rango razonable
// (evita que alguien mande strings, negativos o números absurdos directo por la API)
function numeroValido(valor, min = 0, max = 100000) {
  const n = Number(valor);
  return Number.isFinite(n) && n >= min && n <= max;
}

function validarPersonal(datos) {
  const campos = ['minutosDucha', 'duchasDia', 'vecesInodoro', 'cargasLavadora'];
  for (const campo of campos) {
    if (!numeroValido(datos[campo])) {
      throw new ErrorAplicacion(`El dato "${campo}" debe ser un número válido.`, 400);
    }
  }
  if (!['vegetariana', 'mixta', 'alta_carne'].includes(datos.dietaSemana)) {
    throw new ErrorAplicacion('Selecciona un tipo de dieta válido.', 400);
  }
}

async function calcularPersonal(datos, usuarioId) {
  validarPersonal(datos);

  const { minutosDucha, duchasDia, vecesInodoro, cargasLavadora, dietaSemana } = datos;
  const ducha = Number(minutosDucha) * Number(duchasDia) * FACTORES.ducha_min;
  const inodoro = Number(vecesInodoro) * FACTORES.inodoro_descarga;
  const lavadora = (Number(cargasLavadora) * FACTORES.lavadora_carga) / 7;

  let dietaDia = FACTORES.comida_mixta_dia;
  if (dietaSemana === 'vegetariana') dietaDia = FACTORES.comida_vegetariana_dia;
  if (dietaSemana === 'alta_carne') dietaDia = FACTORES.comida_carne_dia;

  const litrosDia = ducha + inodoro + lavadora + dietaDia;
  const litrosAnio = litrosDia * 365;
  const nivel = calcularNivel(litrosDia - dietaDia);

  const resultado = {
    litrosDia: Math.round(litrosDia),
    litrosAnio: Math.round(litrosAnio),
    nivel,
    detalle: { ducha: Math.round(ducha), inodoro: Math.round(inodoro), lavadora: Math.round(lavadora), alimentacion: dietaDia }
  };

  if (usuarioId) {
    await calculosRepo.guardar({
      usuarioId, tipoCalculo: 'personal', datosEntrada: datos,
      litrosDia: resultado.litrosDia, litrosAnio: resultado.litrosAnio, nivel
    });
  }
  return resultado;
}

function validarAmpliada(datos) {
  const campos = ['minutosDucha', 'duchasDia', 'vecesInodoro', 'cargasLavadora', 'cargasLavavajillas', 'porcionesCarneSemana', 'prendasRopaMes'];
  for (const campo of campos) {
    if (!numeroValido(datos[campo])) {
      throw new ErrorAplicacion(`El dato "${campo}" debe ser un número válido.`, 400);
    }
  }
}

async function calcularAmpliada(datos, usuarioId) {
  validarAmpliada(datos);

  const { minutosDucha, duchasDia, vecesInodoro, cargasLavadora, cargasLavavajillas, porcionesCarneSemana, prendasRopaMes } = datos;

  const ducha = Number(minutosDucha) * Number(duchasDia) * FACTORES.ducha_min;
  const inodoro = Number(vecesInodoro) * FACTORES.inodoro_descarga;
  const lavadora = (Number(cargasLavadora) * FACTORES.lavadora_carga) / 7;
  const lavavajillas = (Number(cargasLavavajillas) * FACTORES.lavavajillas_carga) / 7;
  const alimentacion = (Number(porcionesCarneSemana) * 450 + 4000) / 7;
  const ropa = (Number(prendasRopaMes) * FACTORES.ropa_mes) / 30;

  const litrosDia = ducha + inodoro + lavadora + lavavajillas + alimentacion + ropa;
  const litrosAnio = litrosDia * 365;
  const nivel = calcularNivel(litrosDia - alimentacion - ropa);

  const resultado = {
    litrosDia: Math.round(litrosDia),
    litrosAnio: Math.round(litrosAnio),
    nivel,
    detalle: {
      directo: Math.round(ducha + inodoro + lavadora + lavavajillas),
      alimentacion: Math.round(alimentacion),
      ropaYbienes: Math.round(ropa)
    }
  };

  if (usuarioId) {
    await calculosRepo.guardar({
      usuarioId, tipoCalculo: 'ampliada', datosEntrada: datos,
      litrosDia: resultado.litrosDia, litrosAnio: resultado.litrosAnio, nivel
    });
  }
  return resultado;
}

async function obtenerHistorial(usuarioId, tipoCalculo) {
  return calculosRepo.historialPorUsuario(usuarioId, tipoCalculo);
}

async function eliminarDelHistorial(id, usuarioId) {
  const ok = await calculosRepo.eliminarDeUsuario(id, usuarioId);
  if (!ok) throw new ErrorAplicacion('No encontramos ese cálculo en tu historial.', 404);
}

module.exports = { calcularPersonal, calcularAmpliada, obtenerHistorial, eliminarDelHistorial };
