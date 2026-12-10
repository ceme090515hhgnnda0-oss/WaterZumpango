// utils/ErrorAplicacion.js
// Error "controlado": cuando una capa de servicio sabe exactamente qué salió
// mal (correo duplicado, credenciales inválidas, recurso no encontrado...),
// lanza uno de estos en vez de un Error genérico. El middleware central de
// errores lo reconoce y responde con el código HTTP y el mensaje amigable
// que trae, SIN tratarlo como una falla crítica del servidor (no se loguea
// como error 500 ni se expone información interna).

class ErrorAplicacion extends Error {
  constructor(mensaje, codigoHttp = 400) {
    super(mensaje);
    this.name = 'ErrorAplicacion';
    this.codigoHttp = codigoHttp;
    this.esControlado = true; // marca para distinguirlo de una excepción inesperada
  }
}

module.exports = ErrorAplicacion;
