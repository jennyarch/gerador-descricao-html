'use client'

import { Moon, Sun } from 'lucide-react'
import { THEME_STORAGE_KEY } from '@/lib/theme'

// O ícone é escolhido por CSS (classe .dark no <html>), então não há estado para hidratar.
export function ThemeToggle() {
  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle('dark')
    try { localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light') } catch { /* armazenamento bloqueado: vale só nesta visita */ }
  }

  return <button type="button" className="icon-button theme-toggle" onClick={toggleTheme} aria-label="Alternar entre tema claro e escuro" title="Alternar tema"><Moon size={16} className="theme-icon-moon" /><Sun size={16} className="theme-icon-sun" /></button>
}
