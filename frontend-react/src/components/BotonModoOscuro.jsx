// components/BotonModoOscuro.jsx
import { useTheme } from '../context/ThemeContext';

export default function BotonModoOscuro() {
  const { tema, alternarTema } = useTheme();
  const esOscuro = tema === 'oscuro';

  return (
    <button
      className="boton-tema"
      onClick={alternarTema}
      aria-label={esOscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      title={esOscuro ? 'Modo claro' : 'Modo oscuro'}
    >
      <span aria-hidden="true">{esOscuro ? '☀️' : '🌙'}</span>
    </button>
  );
}
