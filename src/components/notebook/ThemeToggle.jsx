import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

/* Day (notebook) <-> night (chalkboard) toggle. Persists to localStorage
   and flips the data-theme attribute the CSS color tokens hang off of. */
/* Keeps the mobile browser chrome color in sync with the active theme. */
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) meta.content = theme === 'chalk' ? '#1f282b' : '#fafaf7'
}

function ThemeToggle() {
  const [theme, setTheme] = useState('paper')

  useEffect(() => {
    // Mirror the boot script in index.html: saved choice wins, otherwise
    // first-time visitors get the theme their OS prefers.
    const saved = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const initial = saved === 'chalk' || (!saved && prefersDark) ? 'chalk' : 'paper'
    setTheme(initial)
    applyTheme(initial)
  }, [])

  const toggle = () => {
    const next = theme === 'chalk' ? 'paper' : 'chalk'
    const applyChange = () => {
      setTheme(next)
      applyTheme(next)
      localStorage.setItem('theme', next)
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (typeof document.startViewTransition === 'function' && !reducedMotion) {
      document.startViewTransition(applyChange)
    } else {
      applyChange()
    }
  }

  const isNight = theme === 'chalk'

  return (
    <motion.button
      onClick={toggle}
      whileHover={{ y: -2, rotate: isNight ? -8 : 8 }}
      whileTap={{ scale: 0.9 }}
      aria-label={isNight ? 'Switch to paper (day) theme' : 'Switch to chalkboard (night) theme'}
      title={isNight ? 'Day mode' : 'Night mode'}
      className="flex items-center justify-center rounded-md"
      style={{
        width: '40px',
        height: '40px',
        background: 'var(--card)',
        border: '2px solid var(--ink)',
        boxShadow: '2px 3px 0 var(--shadow)',
        color: isNight ? '#f5c842' : '#f0a86f',
        flexShrink: 0,
      }}
    >
      {isNight ? (
        // hand-drawn crescent moon + a tiny star, sketch style
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.8 4.6 C 10.9 5.7, 8.8 9.1, 9.6 12.9 C 10.3 16.4, 13.4 18.5, 16.9 17.9 C 14.8 20.2, 10.7 20.4, 8.1 18.2 C 5.2 15.7, 4.7 11.2, 6.9 8.2 C 8.7 5.6, 12 4.4, 14.8 4.6 Z" />
          <path d="M17.5 6.5 l0.5 1.3 1.3 0.5 -1.3 0.5 -0.5 1.3 -0.5 -1.3 -1.3 -0.5 1.3 -0.5 Z" strokeWidth="1.2" />
        </svg>
      ) : (
        // hand-drawn sun: wobbly circle, uneven rays
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
          <path d="M12 7.4 C 14.7 7.1, 16.7 9.3, 16.6 11.9 C 16.5 14.6, 14.3 16.6, 11.9 16.5 C 9.4 16.4, 7.5 14.3, 7.5 12 C 7.5 9.5, 9.6 7.6, 12 7.4 Z" />
          <path d="M12 2.6 L 11.9 4.7 M12.2 19.4 L 12 21.3 M3 11.8 L 5 12 M19.2 12.1 L 21.4 11.9 M5.4 5.7 L 6.9 7 M17.2 17 L 18.7 18.5 M5.6 18.4 L 7 17 M17 7 L 18.5 5.5" />
        </svg>
      )}
    </motion.button>
  )
}

export default ThemeToggle
