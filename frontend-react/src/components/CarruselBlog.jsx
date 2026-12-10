// components/CarruselBlog.jsx
// Trae los últimos 3 artículos desde la API (sin recargar la página). Si el
// backend no responde o no hay artículos aún, se queda con el contenido de
// respaldo para que la sección nunca se vea vacía.
import { useEffect, useState } from 'react';
import { Api } from '../services/api';

const RESPALDO = [
  {
    id: 'r1',
    titulo: 'Sensores comunitarios contra fugas en la red de Zumpango',
    resumen: 'Vecinos de dos colonias probaron sensores de bajo costo y redujeron fugas detectadas en semanas, no meses.',
    imagen_url: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'r2',
    titulo: 'La Laguna de Zumpango y el reto de los mantos acuíferos',
    resumen: 'Un repaso sencillo de por qué nuestros acuíferos en el Estado de México están bajo presión, y qué podemos hacer hoy.',
    imagen_url: 'https://images.unsplash.com/photo-1569163139394-de4798d9c2e5?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'r3',
    titulo: 'Una escuela de Zumpango que cosecha su propia agua de lluvia',
    resumen: 'Conoce cómo un sistema sencillo de captación cambió el día a día de una primaria local.',
    imagen_url: 'https://images.unsplash.com/photo-1472152576616-20c8f6a0f0f8?q=80&w=600&auto=format&fit=crop'
  }
];

export default function CarruselBlog() {
  const [articulos, setArticulos] = useState(RESPALDO);

  useEffect(() => {
    let activo = true;
    Api.listarBlog()
      .then(({ articulos: datos }) => {
        if (activo && datos && datos.length > 0) setArticulos(datos);
      })
      .catch(() => { /* se queda con el respaldo estático, sin molestar al usuario */ });
    return () => { activo = false; };
  }, []);

  return (
    <div className="grid-3">
      {articulos.map((articulo) => (
        <article className="tarjeta" key={articulo.id}>
          <img src={articulo.imagen_url} alt={`Imagen del artículo: ${articulo.titulo}`} loading="lazy" />
          <div className="tarjeta-cuerpo">
            <span className="etiqueta">Comunidad</span>
            <h3>{articulo.titulo}</h3>
            <p>{articulo.resumen}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
