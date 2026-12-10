// pages/herramientas/CalculadoraPersonal.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Api } from '../../services/api';
import { numeroEnRango } from '../../utils/validaciones';
import Loader from '../../components/Loader';

const VALORES_INICIALES = { minutosDucha: 8, duchasDia: 1, vecesInodoro: 5, cargasLavadora: 3, dietaSemana: 'mixta' };

const CLASES_BADGE = { bajo: 'badge-bajo', moderado: 'badge-moderado', alto: 'badge-alto', 'muy alto': 'badge-muy-alto' };

export default function CalculadoraPersonal() {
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
    if (!numeroEnRango(valores.minutosDucha, 0, 120)) nuevosErrores.minutosDucha = 'Ingresa un número de minutos válido (0 a 120).';
    if (!numeroEnRango(valores.duchasDia, 0, 10)) nuevosErrores.duchasDia = 'Ingresa un número de duchas válido (0 a 10).';
    if (!numeroEnRango(valores.vecesInodoro, 0, 30)) nuevosErrores.vecesInodoro = 'Ingresa un número válido (0 a 30).';
    if (!numeroEnRango(valores.cargasLavadora, 0, 30)) nuevosErrores.cargasLavadora = 'Ingresa un número de cargas válido (0 a 30).';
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
      const { resultado } = await Api.calcularPersonal(valores);
      setResultado(resultado);
    } catch (error) {
      setErrorGeneral(error.message);
    } finally {
      setCargando(false);
    }
  }

  return (
    <section className="seccion">
      <div className="contenedor">
        <div className="titulo-seccion">
          <h1 style={{ color: 'var(--azul-profundo)', fontSize: '1.6rem' }}>Calculadora de huella hídrica personal</h1>
          <p>Cuéntanos tus hábitos en casa. Si iniciaste sesión, guardamos tu historial para que veas tu progreso.</p>
        </div>

        <form className="panel-calculadora" onSubmit={manejarEnvio} noValidate aria-describedby={errorGeneral ? 'error-general-personal' : undefined}>
          <div className="fila-campos">
            <div className="campo">
              <label htmlFor="minutosDucha">Minutos promedio por ducha</label>
              <input type="number" id="minutosDucha" name="minutosDucha" min="0" value={valores.minutosDucha} onChange={manejarCambio} aria-invalid={!!errores.minutosDucha} />
              {errores.minutosDucha && <p className="mensaje-error">{errores.minutosDucha}</p>}
            </div>
            <div className="campo">
              <label htmlFor="duchasDia">Duchas por día</label>
              <input type="number" id="duchasDia" name="duchasDia" min="0" value={valores.duchasDia} onChange={manejarCambio} aria-invalid={!!errores.duchasDia} />
              {errores.duchasDia && <p className="mensaje-error">{errores.duchasDia}</p>}
            </div>
          </div>

          <div className="fila-campos">
            <div className="campo">
              <label htmlFor="vecesInodoro">Descargas de inodoro al día</label>
              <input type="number" id="vecesInodoro" name="vecesInodoro" min="0" value={valores.vecesInodoro} onChange={manejarCambio} aria-invalid={!!errores.vecesInodoro} />
              {errores.vecesInodoro && <p className="mensaje-error">{errores.vecesInodoro}</p>}
            </div>
            <div className="campo">
              <label htmlFor="cargasLavadora">Cargas de lavadora por semana</label>
              <input type="number" id="cargasLavadora" name="cargasLavadora" min="0" value={valores.cargasLavadora} onChange={manejarCambio} aria-invalid={!!errores.cargasLavadora} />
              {errores.cargasLavadora && <p className="mensaje-error">{errores.cargasLavadora}</p>}
            </div>
          </div>

          <div className="campo">
            <label htmlFor="dietaSemana">¿Cómo describirías tu dieta?</label>
            <select id="dietaSemana" name="dietaSemana" value={valores.dietaSemana} onChange={manejarCambio}>
              <option value="vegetariana">Vegetariana / baja en carne</option>
              <option value="mixta">Mixta (carne algunas veces por semana)</option>
              <option value="alta_carne">Alto consumo de carne roja</option>
            </select>
          </div>

          {errorGeneral && <p id="error-general-personal" className="mensaje-error" role="alert">{errorGeneral}</p>}

          <button type="submit" className="btn btn-primario" style={{ width: '100%' }} disabled={cargando}>
            {cargando ? <Loader tipo="vaso" texto="Calculando..." /> : 'Calcular mi huella hídrica'}
          </button>
        </form>

        {resultado && (
          <div className="resultado-calculadora panel-calculadora" role="status">
            <p>Tu consumo estimado es de:</p>
            <div className="litros-grandes">{resultado.litrosDia.toLocaleString('es-MX')} L / día</div>
            <p style={{ margin: '0.5rem 0 1rem' }}>equivalente a <strong>{resultado.litrosAnio.toLocaleString('es-MX')} litros al año</strong></p>
            <span className={`badge-nivel ${CLASES_BADGE[resultado.nivel]}`}>Nivel de consumo: {resultado.nivel}</span>
            <p style={{ marginTop: '1.2rem', fontSize: '0.9rem' }}>
              Pequeños cambios suman mucho. Visita nuestra <Link to="/herramientas/evaluacion-huella" style={{ color: 'var(--azul-principal)', fontWeight: 700 }}>herramienta de evaluación</Link> para más ideas.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
