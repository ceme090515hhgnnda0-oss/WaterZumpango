// components/Acordeon.jsx
// Nota de seguridad: todo el texto se inserta mediante {expresiones} de JSX,
// NUNCA con dangerouslySetInnerHTML, así que React escapa automáticamente
// cualquier carácter especial (<, >, etc.) antes de pintarlo en el DOM —
// es la primera barrera contra XSS en el renderizado, reforzada además por
// la sanitización que hace el backend antes de guardar el dato.
import { useState } from 'react';

export default function Acordeon({ items }) {
  const [abierto, setAbierto] = useState(null);

  return (
    <div>
      {items.map((item, indice) => (
        <div key={indice} className={`acordeon-item ${abierto === indice ? 'abierto' : ''}`}>
          <button
            className="acordeon-pregunta"
            onClick={() => setAbierto(abierto === indice ? null : indice)}
            aria-expanded={abierto === indice}
          >
            {item.titulo} <span className="icono-acordeon" aria-hidden="true">+</span>
          </button>
          <div className="acordeon-respuesta">
            <p>{item.contenido}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
