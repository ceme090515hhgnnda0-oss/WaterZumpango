// pages/herramientas/EvaluacionHuella.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';

const PREGUNTAS = [
  { texto: '¿Cuánto duran tus duchas?', opciones: [{ texto: 'Menos de 5 minutos', puntos: 3 }, { texto: 'Entre 5 y 10 minutos', puntos: 2 }, { texto: 'Más de 10 minutos', puntos: 0 }] },
  { texto: '¿Cierras la llave mientras te enjabonas o te cepillas los dientes?', opciones: [{ texto: 'Siempre', puntos: 3 }, { texto: 'A veces', puntos: 1 }, { texto: 'Casi nunca', puntos: 0 }] },
  { texto: '¿Qué tan seguido comes carne roja?', opciones: [{ texto: 'Rara vez o nunca', puntos: 3 }, { texto: 'Algunas veces por semana', puntos: 2 }, { texto: 'Todos los días', puntos: 0 }] },
  { texto: '¿Qué tan seguido compras ropa nueva?', opciones: [{ texto: 'Pocas veces al año', puntos: 3 }, { texto: 'Una vez al mes', puntos: 1 }, { texto: 'Varias veces al mes', puntos: 0 }] },
  { texto: '¿Reutilizas o recolectas agua en casa (lluvia, agua de cocción, etc.)?', opciones: [{ texto: 'Sí, regularmente', puntos: 3 }, { texto: 'A veces', puntos: 1 }, { texto: 'No lo había pensado', puntos: 0 }] }
];

export default function EvaluacionHuella() {
  const [respuestas, setRespuestas] = useState({});
  const [resultado, setResultado] = useState(null);
  const [errorGeneral, setErrorGeneral] = useState('');

  function manejarEnvio(evento) {
    evento.preventDefault();
    setErrorGeneral('');

    if (Object.keys(respuestas).length < PREGUNTAS.length) {
      setErrorGeneral('Por favor responde todas las preguntas antes de ver tu resultado.');
      return;
    }

    const total = Object.values(respuestas).reduce((suma, puntos) => suma + Number(puntos), 0);
    const maximo = PREGUNTAS.length * 3;
    const porcentaje = (total / maximo) * 100;

    let nivel, mensaje, clase;
    if (porcentaje >= 75) { nivel = 'Muy sostenible'; clase = 'badge-bajo'; mensaje = 'Tus hábitos ya cuidan el agua de forma ejemplar. ¡Compártelos con tus vecinos!'; }
    else if (porcentaje >= 50) { nivel = 'Sostenible'; clase = 'badge-moderado'; mensaje = 'Vas por buen camino. Pequeños ajustes pueden reducir aún más tu impacto.'; }
    else if (porcentaje >= 25) { nivel = 'Poco sostenible'; clase = 'badge-alto'; mensaje = 'Hay buenas oportunidades de mejora, nada que no se pueda cambiar poco a poco.'; }
    else { nivel = 'Necesita atención urgente'; clase = 'badge-muy-alto'; mensaje = 'Tu consumo es alto. Usa nuestra calculadora para ver exactamente dónde ahorrar.'; }

    setResultado({ total, maximo, nivel, mensaje, clase });
  }

  return (
    <section className="seccion">
      <div className="contenedor">
        <div className="titulo-seccion">
          <h1 style={{ color: 'var(--azul-profundo)', fontSize: '1.6rem' }}>¿Qué tan sostenible eres con el agua?</h1>
          <p>Un mini-test de 5 preguntas, pensado para la vida real en Zumpango.</p>
        </div>

        <form className="panel-calculadora" onSubmit={manejarEnvio} noValidate>
          {PREGUNTAS.map((pregunta, indicePregunta) => (
            <fieldset className="campo" key={indicePregunta}>
              <legend style={{ fontWeight: 600, marginBottom: '0.4rem', color: 'var(--azul-profundo)' }}>
                {indicePregunta + 1}. {pregunta.texto}
              </legend>
              {pregunta.opciones.map((opcion, indiceOpcion) => (
                <label className="opcion-quiz" key={indiceOpcion}>
                  <input
                    type="radio" name={`pregunta-${indicePregunta}`} value={opcion.puntos}
                    checked={respuestas[indicePregunta] === opcion.puntos}
                    onChange={() => setRespuestas((anterior) => ({ ...anterior, [indicePregunta]: opcion.puntos }))}
                  />
                  {opcion.texto}
                </label>
              ))}
            </fieldset>
          ))}

          {errorGeneral && <p className="mensaje-error" role="alert">{errorGeneral}</p>}

          <button type="submit" className="btn btn-primario" style={{ width: '100%' }}>Ver mi resultado</button>
        </form>

        {resultado && (
          <div className="resultado-calculadora panel-calculadora" role="status">
            <p>Obtuviste <strong>{resultado.total} de {resultado.maximo} puntos</strong></p>
            <span className={`badge-nivel ${resultado.clase}`} style={{ margin: '0.8rem 0', display: 'inline-block' }}>{resultado.nivel}</span>
            <p style={{ marginTop: '0.8rem' }}>{resultado.mensaje}</p>
            <Link to="/herramientas/calculadora-personal" className="btn btn-outline" style={{ marginTop: '1.2rem' }}>Calcular mi huella hídrica exacta</Link>
          </div>
        )}
      </div>
    </section>
  );
}
