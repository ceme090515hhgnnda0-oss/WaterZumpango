// services/testimonios.service.js
const testimoniosRepo = require('../repositories/testimonios.repository');
const ErrorAplicacion = require('../utils/ErrorAplicacion');
const { quitarEtiquetas } = require('../utils/sanitizar');

async function listar() {
  return testimoniosRepo.listar();
}

async function listarAdmin({ busqueda, destacado }) {
  return testimoniosRepo.listarAdmin({ busqueda: busqueda?.trim(), destacado });
}

function validar({ nombre_autor, texto }) {
  if (!nombre_autor || nombre_autor.trim().length < 2 || nombre_autor.length > 120) {
    throw new ErrorAplicacion('El nombre debe tener entre 2 y 120 caracteres.', 400);
  }
  if (!texto || texto.trim().length < 10 || texto.length > 600) {
    throw new ErrorAplicacion('El testimonio debe tener entre 10 y 600 caracteres.', 400);
  }
}

async function crear(datos) {
  validar(datos);
  return testimoniosRepo.crear({
    nombreAutor: quitarEtiquetas(datos.nombre_autor.trim()),
    institucion: datos.institucion ? quitarEtiquetas(datos.institucion.trim()) : null,
    texto: quitarEtiquetas(datos.texto.trim()),
    imagenUrl: datos.imagen_url
  });
}

async function actualizar(id, datos) {
  validar(datos);
  const ok = await testimoniosRepo.actualizar(id, {
    nombreAutor: quitarEtiquetas(datos.nombre_autor.trim()),
    institucion: datos.institucion ? quitarEtiquetas(datos.institucion.trim()) : null,
    texto: quitarEtiquetas(datos.texto.trim()),
    imagenUrl: datos.imagen_url,
    destacado: datos.destacado
  });
  if (!ok) throw new ErrorAplicacion('No encontramos ese testimonio.', 404);
}

async function eliminar(id) {
  const ok = await testimoniosRepo.eliminar(id);
  if (!ok) throw new ErrorAplicacion('No encontramos ese testimonio.', 404);
}

module.exports = { listar, listarAdmin, crear, actualizar, eliminar };
