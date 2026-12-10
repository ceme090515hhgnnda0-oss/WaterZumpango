// components/Layout.jsx
import { Outlet, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout() {
  const ubicacion = useLocation();

  // Al cambiar de página en la SPA, sube el scroll al inicio (mejor UX que quedarse a la mitad)
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [ubicacion.pathname]);

  return (
    <>
      <a href="#contenido-principal" className="saltar-contenido">Saltar al contenido principal</a>
      <Navbar />
      <main id="contenido-principal">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
