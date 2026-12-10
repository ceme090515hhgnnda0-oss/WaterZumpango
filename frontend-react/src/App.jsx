// App.jsx
// Define todas las rutas de la Single Page Application. react-router-dom se
// encarga de cambiar de "página" sin recargar el navegador (una SPA real).
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import RutaProtegida from './components/RutaProtegida';

import Home from './pages/Home';
import SobreNosotros from './pages/SobreNosotros';
import Login from './pages/Login';
import Registro from './pages/Registro';
import MiHistorial from './pages/MiHistorial';

import QueEs from './pages/huella-hidrica/QueEs';
import Evaluacion from './pages/huella-hidrica/Evaluacion';
import Glosario from './pages/huella-hidrica/Glosario';
import PreguntasFrecuentes from './pages/huella-hidrica/PreguntasFrecuentes';

import CalculadoraPersonal from './pages/herramientas/CalculadoraPersonal';
import CalculadoraAmpliada from './pages/herramientas/CalculadoraAmpliada';
import EvaluacionHuella from './pages/herramientas/EvaluacionHuella';

import GestionBlog from './pages/admin/GestionBlog';
import GestionTestimonios from './pages/admin/GestionTestimonios';

function NoEncontrado() {
  return (
    <section className="seccion texto-centrado">
      <div className="contenedor">
        <h1 style={{ color: 'var(--azul-profundo)' }}>Esta página se nos secó 💧</h1>
        <p>No encontramos lo que buscabas. Vuelve al inicio e inténtalo de nuevo.</p>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/sobre-nosotros" element={<SobreNosotros />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />

        <Route path="/huella-hidrica/que-es" element={<QueEs />} />
        <Route path="/huella-hidrica/evaluacion" element={<Evaluacion />} />
        <Route path="/huella-hidrica/glosario" element={<Glosario />} />
        <Route path="/huella-hidrica/preguntas-frecuentes" element={<PreguntasFrecuentes />} />

        <Route path="/herramientas/calculadora-personal" element={<CalculadoraPersonal />} />
        <Route path="/herramientas/calculadora-ampliada" element={<CalculadoraAmpliada />} />
        <Route path="/herramientas/evaluacion-huella" element={<EvaluacionHuella />} />

        {/* --- Web app 1: requiere sesión (cualquier usuario) --- */}
        <Route path="/mi-historial" element={<RutaProtegida><MiHistorial /></RutaProtegida>} />

        {/* --- Web apps 2 y 3: requieren sesión + rol admin --- */}
        <Route path="/admin/blog" element={<RutaProtegida soloAdmin><GestionBlog /></RutaProtegida>} />
        <Route path="/admin/testimonios" element={<RutaProtegida soloAdmin><GestionTestimonios /></RutaProtegida>} />

        <Route path="*" element={<NoEncontrado />} />
      </Route>
    </Routes>
  );
}
