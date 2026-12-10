// components/Navbar.jsx
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import BotonModoOscuro from './BotonModoOscuro';

export default function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [submenuAbierto, setSubmenuAbierto] = useState(null);
  const { usuario, cargandoSesion, cerrarSesion } = useAuth();
  const esAdmin = usuario?.rol === 'admin';

  function claseActiva({ isActive }) {
    return isActive ? 'activo' : undefined;
  }

  function alternarSubmenu(nombre) {
    setSubmenuAbierto((actual) => (actual === nombre ? null : nombre));
  }

  return (
    <header className="header">
      <nav className="navbar contenedor" aria-label="Navegación principal">
        <NavLink to="/" className="logo" aria-label="Ir al inicio de Waterzumpango">
          <span className="logo-icono" aria-hidden="true">💧</span> Waterzumpango
        </NavLink>

        <ul className={`nav-links ${menuAbierto ? 'abierto' : ''}`}>
          <li><NavLink to="/" className={claseActiva} onClick={() => setMenuAbierto(false)}>Inicio</NavLink></li>
          <li><NavLink to="/sobre-nosotros" className={claseActiva} onClick={() => setMenuAbierto(false)}>Sobre nosotros</NavLink></li>

          <li className={`tiene-submenu ${submenuAbierto === 'huella' ? 'abierto' : ''}`}>
            <a href="#submenu-huella" onClick={(e) => { e.preventDefault(); alternarSubmenu('huella'); }}
               aria-haspopup="true" aria-expanded={submenuAbierto === 'huella'}>
              Huella hídrica <span className="icono-submenu" aria-hidden="true">▾</span>
            </a>
            <ul className="submenu" id="submenu-huella">
              <li><NavLink to="/huella-hidrica/que-es" onClick={() => setMenuAbierto(false)}>¿Qué es una huella hídrica?</NavLink></li>
              <li><NavLink to="/huella-hidrica/evaluacion" onClick={() => setMenuAbierto(false)}>¿Qué es la evaluación hídrica?</NavLink></li>
              <li><NavLink to="/huella-hidrica/glosario" onClick={() => setMenuAbierto(false)}>Glosario</NavLink></li>
              <li><NavLink to="/huella-hidrica/preguntas-frecuentes" onClick={() => setMenuAbierto(false)}>Preguntas frecuentes</NavLink></li>
            </ul>
          </li>

          <li className={`tiene-submenu ${submenuAbierto === 'herramientas' ? 'abierto' : ''}`}>
            <a href="#submenu-herramientas" onClick={(e) => { e.preventDefault(); alternarSubmenu('herramientas'); }}
               aria-haspopup="true" aria-expanded={submenuAbierto === 'herramientas'}>
              Herramientas <span className="icono-submenu" aria-hidden="true">▾</span>
            </a>
            <ul className="submenu" id="submenu-herramientas">
              <li><NavLink to="/herramientas/calculadora-personal" onClick={() => setMenuAbierto(false)}>Calculadora personal</NavLink></li>
              <li><NavLink to="/herramientas/calculadora-ampliada" onClick={() => setMenuAbierto(false)}>Calculadora ampliada</NavLink></li>
              <li><NavLink to="/herramientas/evaluacion-huella" onClick={() => setMenuAbierto(false)}>Herramienta de evaluación</NavLink></li>
            </ul>
          </li>

          {usuario && (
            <li><NavLink to="/mi-historial" className={claseActiva} onClick={() => setMenuAbierto(false)}>Mi historial</NavLink></li>
          )}
          {esAdmin && (
            <li className={`tiene-submenu ${submenuAbierto === 'admin' ? 'abierto' : ''}`}>
              <a href="#submenu-admin" onClick={(e) => { e.preventDefault(); alternarSubmenu('admin'); }}
                 aria-haspopup="true" aria-expanded={submenuAbierto === 'admin'}>
                Administración <span className="icono-submenu" aria-hidden="true">▾</span>
              </a>
              <ul className="submenu" id="submenu-admin">
                <li><NavLink to="/admin/blog" onClick={() => setMenuAbierto(false)}>Gestión de blog</NavLink></li>
                <li><NavLink to="/admin/testimonios" onClick={() => setMenuAbierto(false)}>Gestión de testimonios</NavLink></li>
              </ul>
            </li>
          )}
        </ul>

        <div className="nav-auth">
          <BotonModoOscuro />
          {cargandoSesion ? null : usuario ? (
            <>
              <span style={{ fontWeight: 600, color: 'var(--azul-profundo)' }}>Hola, {usuario.nombre.split(' ')[0]}</span>
              <button className="btn btn-outline btn-chico" onClick={cerrarSesion}>Cerrar sesión</button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="btn btn-outline btn-chico">Iniciar sesión</NavLink>
              <NavLink to="/registro" className="btn btn-primario btn-chico">Registrarte</NavLink>
            </>
          )}
        </div>

        <button
          className="menu-toggle"
          aria-label={menuAbierto ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
          aria-expanded={menuAbierto}
          onClick={() => setMenuAbierto((actual) => !actual)}
        >
          {menuAbierto ? '✕' : '☰'}
        </button>
      </nav>
    </header>
  );
}
