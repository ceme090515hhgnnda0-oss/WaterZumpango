// utils/asyncHandler.js
// Envuelve cada controlador async: si algo truena (incluyendo errores que no
// pensamos atrapar manualmente), lo manda al middleware central de errores
// en vez de tumbar el servidor o dejar una petición "colgada".
// Así garantizamos que TODA ruta async tiene, en la práctica, un try/catch global.

function asyncHandler(funcionControlador) {
  return function (req, res, next) {
    Promise.resolve(funcionControlador(req, res, next)).catch(next);
  };
}

module.exports = asyncHandler;
