// components/TarjetaEstadistica.jsx
export default function TarjetaEstadistica({ numero, texto }) {
  return (
    <div className="tarjeta-stat">
      <div className="numero">{numero}</div>
      <p>{texto}</p>
    </div>
  );
}
