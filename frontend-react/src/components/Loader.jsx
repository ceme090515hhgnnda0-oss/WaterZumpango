// components/Loader.jsx
// Loader "amigable" reutilizable: por defecto un spinner; con tipo="vaso" se
// usa la animación de un vaso llenándose de agua (pensada para el botón
// "Calcular" de las calculadoras, como pidió la consigna).
export default function Loader({ texto = 'Cargando...', tipo = 'spinner' }) {
  return (
    <span role="status" aria-live="polite">
      {tipo === 'vaso' ? (
        <span className="vaso-cargando" aria-hidden="true"></span>
      ) : (
        <span className="loader-spinner" aria-hidden="true"></span>
      )}
      {texto}
    </span>
  );
}
