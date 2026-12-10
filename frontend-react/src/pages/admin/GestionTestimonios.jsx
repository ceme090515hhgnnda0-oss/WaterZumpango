// pages/admin/GestionTestimonios.jsx
// Web app #3: Gestión de testimonios (solo administradores).
// CRUD completo + filtros por texto y por "destacado".
import { useEffect, useState } from 'react';
import { Api } from '../../services/api';
import Loader from '../../components/Loader';

const VALORES_VACIOS = { nombre_autor: '', institucion: '', texto: '', imagen_url: '', destacado: false };

export default function GestionTestimonios() {
  const [testimonios, setTestimonios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  const [busqueda, setBusqueda] = useState('');
  const [destacado, setDestacado] = useState('');

  const [editandoId, setEditandoId] = useState(null);
  const [formulario, setFormulario] = useState(VALORES_VACIOS);
  const [erroresForm, setErroresForm] = useState({});
  const [guardando, setGuardando] = useState(false);
  const [mensajeExito, setMensajeExito] = useState('');

  async function cargar() {
    setCargando(true);
    setError('');
    try {
      const { testimonios } = await Api.listarTestimoniosAdmin({ busqueda, destacado });
      setTestimonios(testimonios);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => { cargar(); /* eslint-disable-next-line */ }, [destacado]);

  function manejarBuscar(evento) {
    evento.preventDefault();
    cargar();
  }

  function iniciarCreacion() {
    setEditandoId('nuevo');
    setFormulario(VALORES_VACIOS);
    setErroresForm({});
    setMensajeExito('');
  }

  function iniciarEdicion(testimonio) {
    setEditandoId(testimonio.id);
    setFormulario({
      nombre_autor: testimonio.nombre_autor, institucion: testimonio.institucion || '',
      texto: testimonio.texto, imagen_url: testimonio.imagen_url || '', destacado: !!testimonio.destacado
    });
    setErroresForm({});
    setMensajeExito('');
  }

  function cancelar() {
    setEditandoId(null);
    setFormulario(VALORES_VACIOS);
    setErroresForm({});
  }

  function validarFormulario() {
    const errores = {};
    if (formulario.nombre_autor.trim().length < 2) errores.nombre_autor = 'El nombre debe tener al menos 2 caracteres.';
    if (formulario.texto.trim().length < 10) errores.texto = 'El testimonio debe tener al menos 10 caracteres.';
    setErroresForm(errores);
    return Object.keys(errores).length === 0;
  }

  async function manejarGuardar(evento) {
    evento.preventDefault();
    if (!validarFormulario()) return;

    setGuardando(true);
    setError('');
    try {
      if (editandoId === 'nuevo') {
        await Api.crearTestimonio(formulario);
        setMensajeExito('¡Testimonio agregado!');
      } else {
        await Api.actualizarTestimonio(editandoId, formulario);
        setMensajeExito('Testimonio actualizado.');
      }
      cancelar();
      await cargar();
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  }

  async function manejarEliminar(id) {
    setError('');
    try {
      await Api.eliminarTestimonio(id);
      setTestimonios((actual) => actual.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="seccion">
      <div className="contenedor">
        <div className="titulo-seccion">
          <h1 style={{ color: 'var(--azul-profundo)', fontSize: '1.6rem' }}>Gestión de testimonios</h1>
          <p>Administra las voces de la comunidad que aparecen en la home.</p>
        </div>

        <form className="panel-calculadora" onSubmit={manejarBuscar} style={{ marginBottom: '1.5rem' }}>
          <div className="fila-campos">
            <div className="campo" style={{ marginBottom: 0 }}>
              <label htmlFor="busqueda-test">Buscar por nombre o texto</label>
              <input id="busqueda-test" type="text" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} placeholder="Ej. escuela" />
            </div>
            <div className="campo" style={{ marginBottom: 0 }}>
              <label htmlFor="destacado-test">Destacado</label>
              <select id="destacado-test" value={destacado} onChange={(e) => setDestacado(e.target.value)}>
                <option value="">Todos</option>
                <option value="si">Solo destacados</option>
                <option value="no">No destacados</option>
              </select>
            </div>
          </div>
          <button type="submit" className="btn btn-outline" style={{ marginTop: '1rem' }}>Buscar</button>
          <button type="button" className="btn btn-primario" style={{ marginTop: '1rem', marginLeft: '0.6rem' }} onClick={iniciarCreacion}>
            + Nuevo testimonio
          </button>
        </form>

        {error && <p className="mensaje-error panel-calculadora" role="alert">{error}</p>}
        {mensajeExito && <p className="mensaje-exito">{mensajeExito}</p>}

        {editandoId && (
          <form className="panel-calculadora" onSubmit={manejarGuardar} style={{ marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.1rem', color: 'var(--azul-profundo)', marginBottom: '1rem' }}>
              {editandoId === 'nuevo' ? 'Nuevo testimonio' : 'Editando testimonio'}
            </h2>
            <div className="fila-campos">
              <div className="campo">
                <label htmlFor="t-nombre">Nombre del autor</label>
                <input id="t-nombre" type="text" value={formulario.nombre_autor} onChange={(e) => setFormulario({ ...formulario, nombre_autor: e.target.value })} maxLength={120} />
                {erroresForm.nombre_autor && <p className="mensaje-error">{erroresForm.nombre_autor}</p>}
              </div>
              <div className="campo">
                <label htmlFor="t-institucion">Institución (opcional)</label>
                <input id="t-institucion" type="text" value={formulario.institucion} onChange={(e) => setFormulario({ ...formulario, institucion: e.target.value })} maxLength={150} />
              </div>
            </div>
            <div className="campo">
              <label htmlFor="t-texto">Testimonio</label>
              <input id="t-texto" type="text" value={formulario.texto} onChange={(e) => setFormulario({ ...formulario, texto: e.target.value })} maxLength={600} />
              {erroresForm.texto && <p className="mensaje-error">{erroresForm.texto}</p>}
            </div>
            <div className="campo">
              <label htmlFor="t-imagen">URL de imagen (opcional)</label>
              <input id="t-imagen" type="url" value={formulario.imagen_url} onChange={(e) => setFormulario({ ...formulario, imagen_url: e.target.value })} />
            </div>
            <div className="campo" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input type="checkbox" id="t-destacado" checked={formulario.destacado} onChange={(e) => setFormulario({ ...formulario, destacado: e.target.checked })} style={{ width: 'auto' }} />
              <label htmlFor="t-destacado" style={{ marginBottom: 0, fontWeight: 400 }}>Destacado (aparece primero en el carrusel)</label>
            </div>

            <button type="submit" className="btn btn-primario" disabled={guardando}>
              {guardando ? <Loader texto="Guardando..." /> : 'Guardar testimonio'}
            </button>
            <button type="button" className="btn btn-outline" style={{ marginLeft: '0.6rem' }} onClick={cancelar}>Cancelar</button>
          </form>
        )}

        {cargando ? (
          <div className="panel-calculadora texto-centrado"><Loader texto="Cargando testimonios..." /></div>
        ) : testimonios.length === 0 ? (
          <div className="panel-calculadora texto-centrado"><p>No hay testimonios que coincidan con tu búsqueda.</p></div>
        ) : (
          <div className="grid-3">
            {testimonios.map((t) => (
              <article className="tarjeta" key={t.id} style={{ padding: '1.3rem' }}>
                <span className="etiqueta">{t.destacado ? 'Destacado' : 'Regular'}</span>
                <p style={{ fontStyle: 'italic', margin: '0.6rem 0' }}>{t.texto}</p>
                <p style={{ fontWeight: 700, color: 'var(--azul-profundo)' }}>— {t.nombre_autor}{t.institucion ? `, ${t.institucion}` : ''}</p>
                <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
                  <button className="btn btn-outline btn-chico" onClick={() => iniciarEdicion(t)}>Editar</button>
                  <button className="btn btn-chico" style={{ background: '#e0574a', color: '#fff' }} onClick={() => manejarEliminar(t.id)}>Eliminar</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
