// context/ThemeContext.jsx
// Modo oscuro ("el agua de noche"): se guarda en localStorage para que la
// preferencia de la persona se respete entre visitas, y se aplica como el
// atributo data-tema en <html> para que todas las variables CSS reaccionen.
import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [tema, setTema] = useState(() => {
    const guardado = localStorage.getItem('ww_tema');
    if (guardado) return guardado;
    // Respeta la preferencia del sistema operativo si no hay nada guardado
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'oscuro' : 'claro';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-tema', tema);
    localStorage.setItem('ww_tema', tema);
  }, [tema]);

  function alternarTema() {
    setTema((actual) => (actual === 'claro' ? 'oscuro' : 'claro'));
  }

  return <ThemeContext.Provider value={{ tema, alternarTema }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const contexto = useContext(ThemeContext);
  if (!contexto) throw new Error('useTheme debe usarse dentro de <ThemeProvider>');
  return contexto;
}
