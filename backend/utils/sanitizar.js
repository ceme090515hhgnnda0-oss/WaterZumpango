// utils/sanitizar.js
// Defensa en profundidad contra XSS: además de que React escapa por defecto
// todo lo que renderiza (ver nota en el frontend), el backend NUNCA confía en
// el cliente, así que limpia cualquier etiqueta/script antes de guardar texto
// libre (títulos de blog, testimonios, nombres, etc.) en la base de datos.

// Quita etiquetas HTML y neutraliza los caracteres que permiten "romper" el
// contexto HTML (equivalente a htmlspecialchars de PHP, pero en Node).
function escaparHtml(texto) {
  if (typeof texto !== 'string') return texto;
  return texto
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}

// Elimina por completo cualquier etiqueta <script>, <style> o HTML embebido
// antes de guardar el dato (para texto que luego se vuelve a mostrar tal cual).
function quitarEtiquetas(texto) {
  if (typeof texto !== 'string') return texto;
  return texto.replace(/<\/?[^>]+(>|$)/g, '').trim();
}

// Recorre un objeto plano (req.body) y limpia todas sus propiedades de texto.
// Se usa como middleware global antes de llegar a cualquier controlador.
function sanitizarObjeto(objeto) {
  if (!objeto || typeof objeto !== 'object') return objeto;
  const limpio = {};
  for (const clave of Object.keys(objeto)) {
    const valor = objeto[clave];
    limpio[clave] = typeof valor === 'string' ? quitarEtiquetas(valor) : valor;
  }
  return limpio;
}

function middlewareSanitizacion(req, res, next) {
  if (req.body) req.body = sanitizarObjeto(req.body);
  if (req.query) req.query = sanitizarObjeto(req.query);
  if (req.params) req.params = sanitizarObjeto(req.params);
  next();
}

module.exports = { escaparHtml, quitarEtiquetas, sanitizarObjeto, middlewareSanitizacion };
