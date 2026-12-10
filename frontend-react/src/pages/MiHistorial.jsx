// pages/MiHistorial.jsx
// Web app #1: historial personal de cálculos de huella hídrica.
// CRUD: Crear (ya ocurre al usar las calculadoras), Leer (esta lista),
// filtrar por tipo, y Eliminar un registro — con interacción dinámica
// (sin recargar la página) y estados de carga/vacío/error claros.
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Api } from '../services/api';
import Loader from '../components/Loader';

const CLASES_BADGE = { bajo: 'badge-bajo', moderado: 'badge-moderado', alto: 'badge-alto', 'muy alto': 'badge-muy-alto' };

export default function MiHistorial() {
  const [registros, setRegistros] = useState([]);
  const [filtro, setFiltro] = useState('todos');
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [eliminandoId, setEliminandoId] = useState(null);

  async function cargar(tipoFiltro) {
    setCargando(true);
    setError('');
    try {
      const { historial } = await Api.obtenerHistorial(tipoFiltro === 'todos' ? undefined : tipoFiltro);
      setRegistros(historial);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => { cargar(filtro); }, [filtro]);

  async function manejarEliminar(id) {
    setEliminandoId(id);
    try {
      await Api.eliminarHistorial(id);
      setRegistros((actual) => actual.filter((r) => r.id !== id)); // se quita de la lista al instante, sin recargar
    } catch (err) {
      setError(err.message);
    } finally {
      setEliminandoId(null);
    }
  }

  return (
    <section className="seccion">
      <div className="contenedor">
        <div className="titulo-seccion">
          <h1 style={{ color: 'var(--azul-profundo)', fontSize: '1.6rem' }}>Mi historial de huella hídrica</h1>
          <p>Aquí se guardan tus resultados cada vez que usas una de nuestras calculadoras con tu sesión activa.</p>
        </div>

        <div className="panel-calculadora" style={{ marginBottom: '1.5rem' }}>
          <div className="campo" style={{ marginBottom: 0 }}>
            <label htmlFor="filtro-tipo">Filtrar por tipo de cálculo</label>
            <select id="filtro-tipo" value={filtro} onChange={(e) => setFiltro(e.target.value)}>
              <option value="todos">Todos</option>
              <option value="personal">Calculadora personal</option>
              <option value="ampliada">Calculadora ampliada</option>
            </select>
          </div>
        </div>

        {error && <p className="mensaje-error panel-calculadora" role="alert">{error}</p>}

        {cargando ? (
          <div className="panel-calculadora texto-centrado"><Loader texto="Cargando tu historial..." /></div>
        ) : registros.length === 0 ? (
          <div className="panel-calculadora texto-centrado">
            <p>Todavía no tienes cálculos guardados con este filtro.</p>
            <Link to="/herramientas/calculadora-personal" className="btn btn-primario" style={{ marginTop: '1rem' }}>Hacer mi primer cálculo</Link>
          </div>
        ) : (
          <div className="grid-3">
            {registros.map((registro) => (
              <article className="tarjeta" key={registro.id} style={{ padding: '1.3rem' }}>
                <span className="etiqueta">{registro.tipo_calculo === 'personal' ? 'Calculadora personal' : 'Calculadora ampliada'}</span>
                <p style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--azul-profundo)', margin: '0.5rem 0' }}>
                  {Number(registro.litros_dia).toLocaleString('es-MX')} L/día
                </p>
                <p style={{ fontSize: '0.88rem', marginBottom: '0.6rem' }}>
                  {Number(registro.litros_anio).toLocaleString('es-MX')} L/año · {new Date(registro.fecha_calculo).toLocaleDateString('es-MX')}
                </p>
                <span className={`badge-nivel ${CLASES_BADGE[registro.nivel]}`} style={{ marginBottom: '1rem', display: 'inline-block' }}>{registro.nivel}</span>
                <button
                  className="btn btn-outline btn-chico"
                  onClick={() => manejarEliminar(registro.id)}
                  disabled={eliminandoId === registro.id}
                  aria-label={`Eliminar este registro del ${new Date(registro.fecha_calculo).toLocaleDateString('es-MX')}`}
                >
                  {eliminandoId === registro.id ? 'Eliminando...' : 'Eliminar'}
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
