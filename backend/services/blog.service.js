// services/blog.service.js
const articulosRepo = require('../repositories/articulos.repository');
const ErrorAplicacion = require('../utils/ErrorAplicacion');
const { quitarEtiquetas } = require('../utils/sanitizar');

async function listar(limite = 20) {
  const limiteSeguro = Math.min(Math.max(parseInt(limite) || 20, 1), 50); // nunca más de 50 por petición
  return articulosRepo.listarPublicados(limiteSeguro);
}

async function listarAdmin({ busqueda, estado }) {
  return articulosRepo.listarTodosAdmin({ busqueda: busqueda?.trim(), estado });
}

async function obtener(id) {
  const articulo = await articulosRepo.buscarPorId(id);
  if (!articulo) throw new ErrorAplicacion('No encontramos ese artículo.', 404);
  return articulo;
}

function validar({ titulo, resumen, contenido }) {
  if (!titulo || titulo.trim().length < 5 || titulo.length > 200) {
    throw new ErrorAplicacion('El título debe tener entre 5 y 200 caracteres.', 400);
  }
  if (!resumen || resumen.trim().length < 10 || resumen.length > 500) {
    throw new ErrorAplicacion('El resumen debe tener entre 10 y 500 caracteres.', 400);
  }
  if (!contenido || contenido.trim().length < 20) {
    throw new ErrorAplicacion('El contenido es muy corto, cuéntanos un poco más.', 400);
  }
}

async function crear(datos, autorId) {
  validar(datos);
  const id = await articulosRepo.crear({
    titulo: quitarEtiquetas(datos.titulo.trim()),
    resumen: quitarEtiquetas(datos.resumen.trim()),
    contenido: quitarEtiquetas(datos.contenido.trim()),
    imagenUrl: datos.imagen_url,
    autorId
  });
  return id;
}

async function actualizar(id, datos) {
  validar(datos);
  const actualizado = await articulosRepo.actualizar(id, {
    titulo: quitarEtiquetas(datos.titulo.trim()),
    resumen: quitarEtiquetas(datos.resumen.trim()),
    contenido: quitarEtiquetas(datos.contenido.trim()),
    imagenUrl: datos.imagen_url,
    publicado: datos.publicado
  });
  if (!actualizado) throw new ErrorAplicacion('No encontramos ese artículo.', 404);
}

async function eliminar(id) {
  const eliminado = await articulosRepo.eliminar(id);
  if (!eliminado) throw new ErrorAplicacion('No encontramos ese artículo.', 404);
}

module.exports = { listar, listarAdmin, obtener, crear, actualizar, eliminar };
