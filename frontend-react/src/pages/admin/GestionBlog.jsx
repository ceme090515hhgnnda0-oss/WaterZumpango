// pages/admin/GestionBlog.jsx
// Web app #2: Gestión de artículos del blog (solo administradores).
// CRUD completo (Crear, Leer, Actualizar, Eliminar) + filtros por texto y
// estado, con interacción dinámica: nada de esto recarga la página.
import { useEffect, useState } from 'react';
import { Api } from '../../services/api';
import Loader from '../../components/Loader';

const VALORES_VACIOS = { titulo: '', resumen: '', contenido: '', imagen_url: '', publicado: true };

export default function GestionBlog() {
  const [articulos, setArticulos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  const [busqueda, setBusqueda] = useState('');
  const [estado, setEstado] = useState('');

  const [editandoId, setEditandoId] = useState(null); // null = creando uno nuevo
  const [formulario, setFormulario] = useState(VALORES_VACIOS);
  const [erroresForm, setErroresForm] = useState({});
  const [guardando, setGuardando] = useState(false);
  const [mensajeExito, setMensajeExito] = useState('');

  async function cargar() {
    setCargando(true);
    setError('');
    try {
      const { articulos } = await Api.listarBlogAdmin({ busqueda, estado });
      setArticulos(articulos);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => { cargar(); /* eslint-disable-next-line */ }, [estado]);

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

  function iniciarEdicion(articulo) {
    setEditandoId(articulo.id);
    setFormulario({
      titulo: articulo.titulo, resumen: articulo.resumen, contenido: articulo.contenido || '',
      imagen_url: articulo.imagen_url || '', publicado: !!articulo.publicado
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
    if (formulario.titulo.trim().length < 5) errores.titulo = 'El título debe tener al menos 5 caracteres.';
    if (formulario.resumen.trim().length < 10) errores.resumen = 'El resumen debe tener al menos 10 caracteres.';
    if (formulario.contenido.trim().length < 20) errores.contenido = 'Cuéntanos un poco más: al menos 20 caracteres.';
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
        await Api.crearArticulo(formulario);
        setMensajeExito('¡Artículo publicado!');
      } else {
        await Api.actualizarArticulo(editandoId, formulario);
        setMensajeExito('Artículo actualizado.');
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
      await Api.eliminarArticulo(id);
      setArticulos((actual) => actual.filter((a) => a.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section className="seccion">
      <div className="contenedor">
        <div className="titulo-seccion">
          <h1 style={{ color: 'var(--azul-profundo)', fontSize: '1.6rem' }}>Gestión de blog</h1>
          <p>Crea, edita, filtra y elimina los artículos que aparecen en la sección de comunidad.</p>
        </div>

        {/* --- Filtros --- */}
        <form className="panel-calculadora" onSubmit={manejarBuscar} style={{ marginBottom: '1.5rem' }}>
          <div className="fila-campos">
            <div className="campo" style={{ marginBottom: 0 }}>
              <label htmlFor="busqueda-blog">Buscar por título</label>
              <input id="busqueda-blog" type="text" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} placeholder="Ej. Laguna de Zumpango" />
            </div>
            <div className="campo" style={{ marginBottom: 0 }}>
              <label htmlFor="estado-blog">Estado</label>
              <select id="estado-blog" value={estado} onChange={(e) => setEstado(e.target.value)}>
                <option value="">Todos</option>
                <option value="publicado">Publicados</option>
                <option value="no_publicado">No publicados</option>
              </select>
            </div>
          </div>
          <button type="submit" className="btn btn-outline" style={{ marginTop: '1rem' }}>Buscar</button>
          <button type="button" className="btn btn-primario" style={{ marginTop: '1rem', marginLeft: '0.6rem' }} onClick={iniciarCreacion}>
            + Nuevo artículo
          </button>
        </form>

        {error && <p className="mensaje-error panel-calculadora" role="alert">{error}</p>}
        {mensajeExito && <p className="mensaje-exito">{mensajeExito}</p>}

        {/* --- Formulario de creación/edición --- */}
        {editandoId && (
          <form className="panel-calculadora" onSubmit={manejarGuardar} style={{ marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.1rem', color: 'var(--azul-profundo)', marginBottom: '1rem' }}>
              {editandoId === 'nuevo' ? 'Nuevo artículo' : 'Editando artículo'}
            </h2>
            <div className="campo">
              <label htmlFor="form-titulo">Título</label>
              <input id="form-titulo" type="text" value={formulario.titulo} onChange={(e) => setFormulario({ ...formulario, titulo: e.target.value })} maxLength={200} />
              {erroresForm.titulo && <p className="mensaje-error">{erroresForm.titulo}</p>}
            </div>
            <div className="campo">
              <label htmlFor="form-resumen">Resumen</label>
              <input id="form-resumen" type="text" value={formulario.resumen} onChange={(e) => setFormulario({ ...formulario, resumen: e.target.value })} maxLength={500} />
              {erroresForm.resumen && <p className="mensaje-error">{erroresForm.resumen}</p>}
            </div>
            <div className="campo">
              <label htmlFor="form-contenido">Contenido</label>
              <textarea
                id="form-contenido" rows={5} value={formulario.contenido}
                onChange={(e) => setFormulario({ ...formulario, contenido: e.target.value })}
                style={{ width: '100%', padding: '0.7rem 0.9rem', border: '1.5px solid var(--borde)', borderRadius: '8px', fontFamily: 'inherit', background: 'var(--fondo)', color: 'var(--gris-texto)' }}
              />
              {erroresForm.contenido && <p className="mensaje-error">{erroresForm.contenido}</p>}
            </div>
            <div className="campo">
              <label htmlFor="form-imagen">URL de imagen (opcional, Unsplash recomendado)</label>
              <input id="form-imagen" type="url" value={formulario.imagen_url} onChange={(e) => setFormulario({ ...formulario, imagen_url: e.target.value })} placeholder="https://images.unsplash.com/..." />
            </div>
            <div className="campo" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <input type="checkbox" id="form-publicado" checked={formulario.publicado} onChange={(e) => setFormulario({ ...formulario, publicado: e.target.checked })} style={{ width: 'auto' }} />
              <label htmlFor="form-publicado" style={{ marginBottom: 0, fontWeight: 400 }}>Publicado (visible en la home)</label>
            </div>

            <button type="submit" className="btn btn-primario" disabled={guardando}>
              {guardando ? <Loader texto="Guardando..." /> : 'Guardar artículo'}
            </button>
            <button type="button" className="btn btn-outline" style={{ marginLeft: '0.6rem' }} onClick={cancelar}>Cancelar</button>
          </form>
        )}

        {/* --- Listado --- */}
        {cargando ? (
          <div className="panel-calculadora texto-centrado"><Loader texto="Cargando artículos..." /></div>
        ) : articulos.length === 0 ? (
          <div className="panel-calculadora texto-centrado"><p>No hay artículos que coincidan con tu búsqueda.</p></div>
        ) : (
          <div className="grid-3">
            {articulos.map((articulo) => (
              <article className="tarjeta" key={articulo.id}>
                {articulo.imagen_url && <img src={articulo.imagen_url} alt={`Imagen del artículo ${articulo.titulo}`} loading="lazy" />}
                <div className="tarjeta-cuerpo">
                  <span className="etiqueta">{articulo.publicado ? 'Publicado' : 'Borrador'}</span>
                  <h3>{articulo.titulo}</h3>
                  <p>{articulo.resumen}</p>
                  <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
                    <button className="btn btn-outline btn-chico" onClick={() => iniciarEdicion(articulo)}>Editar</button>
                    <button className="btn btn-chico" style={{ background: '#e0574a', color: '#fff' }} onClick={() => manejarEliminar(articulo.id)}>Eliminar</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
