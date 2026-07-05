import { useEffect, useState } from 'react'
import { motion, useScroll, useMotionValueEvent } from 'framer-motion'
import ThemeToggle from './ThemeToggle'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

function NotebookNav() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')

  // Nav "lifts off the page" once you scroll — flat at the top, soft paper
  // shadow after. Threshold toggle only; no per-frame work.
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()
  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 12))

  // Scroll-spy: highlight the link for whichever section is centered in view.
  useEffect(() => {
    const sections = links
      .map(({ href }) => document.getElementById(href.replace('#', '')))
      .filter(Boolean)
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id.replace('#', ''))
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setMenuOpen(false)
  }

  return (
    <motion.nav
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-40"
      style={{
        backgroundColor: 'var(--nav-bg)',
        backdropFilter: 'blur(8px)', // lighter blur — backdrop-filter re-blurs on every scroll frame
        borderBottom: '1px solid rgba(74, 144, 217, 0.15)',
        boxShadow: scrolled ? '0 4px 16px rgba(26, 26, 46, 0.10)' : '0 4px 16px rgba(26, 26, 46, 0)',
        transition: 'box-shadow 0.35s ease',
        paddingLeft: 'var(--gutter)' // offset for spiral binding
      }}
    >
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.button
          onClick={() => scrollTo('#home')}
          whileHover={{ rotate: -4, scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          className="font-caveat text-2xl font-bold"
          style={{ color: 'var(--ink)', letterSpacing: '-0.02em' }}
        >
          MM
          <span style={{ color: '#4a90d9' }}>.</span>
        </motion.button>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          <ThemeToggle />
          {links.map(({ label, href }) => {
            const isActive = active === href.replace('#', '')
            return (
              <button
                key={label}
                onClick={() => scrollTo(href)}
                className="font-caveat text-xl font-bold relative group transition-colors duration-200"
                style={{ color: isActive ? '#4a90d9' : 'var(--ink)' }}
              >
                {label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0"
                    style={{ backgroundColor: '#f5c842', height: '3px', bottom: '-3px', width: '100%', originY: '0px' }}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                ) : (
                  <span
                    className="absolute left-0 w-0 group-hover:w-full transition-all duration-300"
                    style={{ backgroundColor: '#f5c842', height: '3px', bottom: '-3px' }}
                  />
                )}
              </button>
            )
          })}

          <a
            href="mailto:mzmo@uwaterloo.ca"
            className="font-caveat text-lg font-bold px-5 py-2 rounded-md transition-all duration-200"
            style={{
              backgroundColor: '#4a90d9',
              color: '#ffffff',
              boxShadow: '2px 3px 0 var(--shadow)'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translate(-1px, -1px)'
              e.currentTarget.style.boxShadow = '3px 4px 0 var(--shadow)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'translate(0, 0)'
              e.currentTarget.style.boxShadow = '2px 3px 0 var(--shadow)'
            }}
          >
            Get in Touch →
          </a>
        </div>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-3">
          <ThemeToggle />
          <button
          className="p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          style={{ color: 'var(--ink)' }}
        >
          <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden border-t px-6 py-4 flex flex-col gap-4"
          style={{ backgroundColor: 'var(--paper)', borderColor: 'rgba(74,144,217,0.15)' }}
        >
          {links.map(({ label, href }) => (
            <button
              key={label}
              onClick={() => scrollTo(href)}
              className="font-caveat text-xl font-bold text-left"
              style={{ color: 'var(--ink)' }}
            >
              {label}
            </button>
          ))}
          <a
            href="mailto:mzmo@uwaterloo.ca"
            className="font-caveat text-xl font-bold"
            style={{ color: '#4a90d9' }}
          >
            Get in Touch →
          </a>
        </motion.div>
      )}
    </motion.nav>
  )
}

export default NotebookNav
