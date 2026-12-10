// CalculadoraHuella.jsx
//
// Versión en React de la calculadora de huella hídrica personal, tal como se
// pide en el stack tecnológico (React para el renderizado dinámico de vistas
// y manejo de datos en el navegador). Para usarlo:
//
//   1) Crea el proyecto con Vite:  npm create vite@latest waterzumpango-react -- --template react
//   2) Copia este archivo a src/components/CalculadoraHuella.jsx
//   3) Impórtalo en App.jsx:  import CalculadoraHuella from './components/CalculadoraHuella';
//   4) El backend Node.js (carpeta /backend) debe estar corriendo en el puerto 4000.
//
// Este componente consume el mismo endpoint POST /api/calculadora/personal
// que usa la versión en JavaScript puro (frontend/js/calculadora.js), por lo
// que ambas versiones comparten exactamente la misma lógica de negocio del backend.

import { useState } from 'react';

const API_URL = 'http://https://waterzumpango-9yg8.onrender.com/:4000/api/calculadora/personal';

const VALORES_INICIALES = {
  minutosDucha: 8,
  duchasDia: 1,
  vecesInodoro: 5,
  cargasLavadora: 3,
  dietaSemana: 'mixta'
};

function CalculadoraHuella() {
  const [valores, setValores] = useState(VALORES_INICIALES);
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  function manejarCambio(evento) {
    const { name, value } = evento.target;
    setValores((anterior) => ({ ...anterior, [name]: value }));
  }

  function validar() {
    const camposNumericos = ['minutosDucha', 'duchasDia', 'vecesInodoro', 'cargasLavadora'];
    for (const campo of camposNumericos) {
      if (valores[campo] === '' || Number(valores[campo]) < 0) {
        return `El campo "${campo}" debe ser un número mayor o igual a 0.`;
      }
    }
    return null;
  }

  async function manejarEnvio(evento) {
    evento.preventDefault(); // evita que la página se recargue
    setError('');
    setResultado(null);

    const errorValidacion = validar();
    if (errorValidacion) {
      setError(errorValidacion);
      return;
    }

    setCargando(true);
    try {
      const token = localStorage.getItem('ww_token'); // opcional, si el usuario inició sesión
      const respuesta = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {})
        },
        body: JSON.stringify(valores)
      });

      const datos = await respuesta.json();
      if (!respuesta.ok) throw new Error(datos.mensaje || 'No se pudo calcular tu huella hídrica.');

      setResultado(datos.resultado);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="panel-calculadora">
      <form onSubmit={manejarEnvio}>
        <div className="fila-campos">
          <div className="campo">
            <label htmlFor="minutosDucha">Minutos promedio por ducha</label>
            <input
              type="number" id="minutosDucha" name="minutosDucha" min="0"
              value={valores.minutosDucha} onChange={manejarCambio}
            />
          </div>
          <div className="campo">
            <label htmlFor="duchasDia">Duchas por día</label>
            <input
              type="number" id="duchasDia" name="duchasDia" min="0"
              value={valores.duchasDia} onChange={manejarCambio}
            />
          </div>
        </div>

        <div className="fila-campos">
          <div className="campo">
            <label htmlFor="vecesInodoro">Descargas de inodoro al día</label>
            <input
              type="number" id="vecesInodoro" name="vecesInodoro" min="0"
              value={valores.vecesInodoro} onChange={manejarCambio}
            />
          </div>
          <div className="campo">
            <label htmlFor="cargasLavadora">Cargas de lavadora por semana</label>
            <input
              type="number" id="cargasLavadora" name="cargasLavadora" min="0"
              value={valores.cargasLavadora} onChange={manejarCambio}
            />
          </div>
        </div>

        <div className="campo">
          <label htmlFor="dietaSemana">¿Cómo describirías tu dieta?</label>
          <select id="dietaSemana" name="dietaSemana" value={valores.dietaSemana} onChange={manejarCambio}>
            <option value="vegetariana">Vegetariana / baja en carne</option>
            <option value="mixta">Mixta (carne algunas veces por semana)</option>
            <option value="alta_carne">Alto consumo de carne roja</option>
          </select>
        </div>

        {error && <p className="mensaje-error visible">{error}</p>}

        <button type="submit" className="btn btn-primario" style={{ width: '100%' }} disabled={cargando}>
          {cargando ? 'Calculando...' : 'Calcular mi huella hídrica'}
        </button>
      </form>

      {resultado && (
        <div className="resultado-calculadora visible">
          <p>Tu consumo estimado es de:</p>
          <div className="litros-grandes">{resultado.litrosDia.toLocaleString('es-MX')} L / día</div>
          <p>equivalente a <strong>{resultado.litrosAnio.toLocaleString('es-MX')} litros al año</strong></p>
          <span className={`badge-nivel badge-${resultado.nivel.replace(' ', '-')}`}>
            Nivel de consumo: {resultado.nivel}
          </span>
        </div>
      )}
    </div>
  );
}

export default CalculadoraHuella;
