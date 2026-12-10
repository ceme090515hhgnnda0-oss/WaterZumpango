// components/Testimonios.jsx
import { useEffect, useState } from 'react';
import { Api } from '../services/api';

const RESPALDO = [
  { id: 'r1', nombre_autor: 'Esc. Primaria Emiliano Zapata, Zumpango', texto: '"Con los talleres de Waterzumpango bajamos el consumo de agua de la escuela casi un 25% en un semestre."' },
  { id: 'r2', nombre_autor: 'Daniela R., voluntaria', texto: '"La calculadora me abrió los ojos: no sabía cuánto influía mi dieta en mi huella hídrica."' },
  { id: 'r3', nombre_autor: 'Fundación Laguna Viva', texto: '"Como organización colaboradora, vemos de primera mano el impacto de educar sobre la huella hídrica en Zumpango."' }
];

export default function Testimonios() {
  const [testimonios, setTestimonios] = useState(RESPALDO);
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    let activo = true;
    Api.listarTestimonios()
      .then(({ testimonios: datos }) => { if (activo && datos && datos.length > 0) setTestimonios(datos); })
      .catch(() => {});
    return () => { activo = false; };
  }, []);

  function anterior() { setIndice((i) => (i === 0 ? testimonios.length - 1 : i - 1)); }
  function siguiente() { setIndice((i) => (i === testimonios.length - 1 ? 0 : i + 1)); }

  const actual = testimonios[indice];

  return (
    <div className="carrusel">
      <div className="tarjeta" style={{ padding: '1.6rem', minHeight: '130px' }} aria-live="polite">
        <p style={{ fontStyle: 'italic' }}>{actual.texto}</p>
        <p style={{ marginTop: '1rem', fontWeight: 700, color: 'var(--azul-profundo)' }}>— {actual.nombre_autor}</p>
      </div>
      <div className="carrusel-controles">
        <button onClick={anterior} aria-label="Testimonio anterior">‹</button>
        <button onClick={siguiente} aria-label="Testimonio siguiente">›</button>
      </div>
    </div>
  );
}
