// Tema chiaro / scuro.
// Il tema si applica mettendo data-theme="light" o "dark" sul tag <html>:
// i colori veri sono in styles.css (variabili CSS), qui scegliamo solo quale set usare.
import { useEffect } from 'react'
import useLocalState from './useLocalState.js'

const isTheme = (v) => v === 'dark' || v === 'light'

export default function useTheme() {
  const [theme, setTheme] = useLocalState('gymapp.theme', 'dark', isTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    // colore della barra del browser/telefono
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', theme === 'light' ? '#5cff8a' : '#08090a')
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))
  return { theme, toggleTheme }
}
