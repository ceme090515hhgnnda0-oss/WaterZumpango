// pages/herramientas/CalculadoraAmpliada.jsx
import { useState } from 'react';
import { Api } from '../../services/api';
import { numeroEnRango } from '../../utils/validaciones';
import Loader from '../../components/Loader';

const VALORES_INICIALES = {
  minutosDucha: 8, duchasDia: 1, vecesInodoro: 5, cargasLavadora: 3,
  cargasLavavajillas: 2, porcionesCarneSemana: 3, prendasRopaMes: 1
};

const CLASES_BADGE = { bajo: 'badge-bajo', moderado: 'badge-moderado', alto: 'badge-alto', 'muy alto': 'badge-muy-alto' };

const LIMITES = {
  minutosDucha: [0, 120], duchasDia: [0, 10], vecesInodoro: [0, 30], cargasLavadora: [0, 30],
  cargasLavavajillas: [0, 30], porcionesCarneSemana: [0, 30], prendasRopaMes: [0, 50]
};

export default function CalculadoraAmpliada() {
  const [valores, setValores] = useState(VALORES_INICIALES);
  const [errores, setErrores] = useState({});
  const [cargando, setCargando] = useState(false);
  const [errorGeneral, setErrorGeneral] = useState('');
  const [resultado, setResultado] = useState(null);

  function manejarCambio(evento) {
    const { name, value } = evento.target;
    setValores((anterior) => ({ ...anterior, [name]: value }));
  }

  function validar() {
    const nuevosErrores = {};
    for (const campo of Object.keys(LIMITES)) {
      const [min, max] = LIMITES[campo];
      if (!numeroEnRango(valores[campo], min, max)) {
        nuevosErrores[campo] = `Ingresa un valor válido (entre ${min} y ${max}).`;
      }
    }
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  }

  async function manejarEnvio(evento) {
    evento.preventDefault();
    setErrorGeneral('');
    setResultado(null);
    if (!validar()) return;

    setCargando(true);
    try {
      const { resultado } = await Api.calcularAmpliada(valores);
      setResultado(resultado);
    } catch (error) {
      setErrorGeneral(error.message);
    } finally {
      setCargando(false);
    }
  }

  const campo = (name, label, ayuda) => (
    <div className="campo">
      <label htmlFor={name}>{label}</label>
      <input type="number" id={name} name={name} min="0" value={valores[name]} onChange={manejarCambio} aria-invalid={!!errores[name]} />
      {ayuda && <small>{ayuda}</small>}
      {errores[name] && <p className="mensaje-error">{errores[name]}</p>}
    </div>
  );

  return (
    <section className="seccion">
      <div className="contenedor">
        <div className="titulo-seccion">
          <h1 style={{ color: 'var(--azul-profundo)', fontSize: '1.6rem' }}>Calculadora de huella hídrica ampliada</h1>
          <p>Incluye tu consumo directo en casa, tu alimentación y tus hábitos de compra de ropa.</p>
        </div>

        <form className="panel-calculadora" onSubmit={manejarEnvio} noValidate>
          <div className="fila-campos">
            {campo('minutosDucha', 'Minutos promedio por ducha')}
            {campo('duchasDia', 'Duchas por día')}
          </div>
          <div className="fila-campos">
            {campo('vecesInodoro', 'Descargas de inodoro al día')}
            {campo('cargasLavadora', 'Cargas de lavadora por semana')}
          </div>
          <div className="fila-campos">
            {campo('cargasLavavajillas', 'Cargas de lavavajillas por semana')}
            {campo('porcionesCarneSemana', 'Porciones de carne roja por semana')}
          </div>
          {campo('prendasRopaMes', 'Prendas de ropa nuevas al mes', 'El agua "virtual" de la ropa es una de las huellas indirectas más grandes.')}

          {errorGeneral && <p className="mensaje-error" role="alert">{errorGeneral}</p>}

          <button type="submit" className="btn btn-primario" style={{ width: '100%' }} disabled={cargando}>
            {cargando ? <Loader tipo="vaso" texto="Calculando..." /> : 'Calcular mi huella hídrica ampliada'}
          </button>
        </form>

        {resultado && (
          <div className="resultado-calculadora panel-calculadora" role="status">
            <p>Tu consumo estimado es de:</p>
            <div className="litros-grandes">{resultado.litrosDia.toLocaleString('es-MX')} L / día</div>
            <p style={{ margin: '0.5rem 0 1rem' }}>equivalente a <strong>{resultado.litrosAnio.toLocaleString('es-MX')} litros al año</strong></p>
            <span className={`badge-nivel ${CLASES_BADGE[resultado.nivel]}`}>Nivel de consumo: {resultado.nivel}</span>
          </div>
        )}
      </div>
    </section>
  );
}
