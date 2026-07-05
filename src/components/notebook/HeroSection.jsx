import { motion, useAnimation, useScroll, useTransform } from 'framer-motion'
import { useEffect } from 'react'
import { Atom, Rocket, Lightbulb, Star, ScatterPlot, BarChart, Cloud, Shuttlecock, Volleyball, Frisbee, Goggles, Coffee, Boba } from './DoodleElements'
import PencilWriter from './PencilWriter'
import Magnetic from './Magnetic'

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2
    }
  }
}

const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } }
}

function HeroSection() {
  const scribbleControls = useAnimation()

  // Parallax: doodles drift up and fade slightly as you scroll past the hero.
  // The content rises slower than the doodles for a sense of depth. All
  // transform/opacity-only — no layout work per scroll frame.
  const { scrollY } = useScroll()
  const doodleY = useTransform(scrollY, [0, 700], [0, -130])
  const doodleOpacity = useTransform(scrollY, [0, 500], [1, 0.3])
  const contentY = useTransform(scrollY, [0, 600], [0, -70])
  const contentOpacity = useTransform(scrollY, [0, 450], [1, 0.15])

  useEffect(() => {
    // Underline draws right after the last letter of the name lands.
    const timer = setTimeout(() => {
      scribbleControls.start({ pathLength: 1, opacity: 1, transition: { duration: 1.1, ease: 'easeInOut' } })
    }, 1100)
    return () => clearTimeout(timer)
  }, [scribbleControls])

  const handleScroll = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ paddingLeft: 'var(--gutter)' }} // account for spiral binding
    >
      {/* Decorative doodles — each gets "sketched onto the page" one by one
          after the name lands, scattered across the hero like quick pencil work */}
      <motion.div
        className="absolute inset-0 pointer-events-none overflow-hidden hide-mobile"
        style={{ y: doodleY, opacity: doodleOpacity }}
      >
        {[
          { at: { top: '10%', left: '6%' }, delay: 1.0, el: <Atom /> },
          { at: { top: '8%', right: '4%' }, delay: 1.25, el: <Rocket /> },
          { at: { top: '38%', left: '3%' }, delay: 1.45, el: <BarChart /> },
          { at: { top: '42%', right: '6%' }, delay: 1.1, el: <ScatterPlot /> },
          { at: { bottom: '12%', left: '8%' }, delay: 1.6, el: <Cloud /> },
          { at: { top: '30%', right: '16%' }, delay: 0.95, el: <Lightbulb /> },
          { at: { top: '22%', left: '13%' }, delay: 1.35, el: <Shuttlecock /> },
          { at: { top: '60%', right: '9%' }, delay: 1.5, el: <Volleyball /> },
          { at: { bottom: '20%', right: '20%' }, delay: 1.2, el: <Frisbee /> },
          { at: { bottom: '14%', left: '16%' }, delay: 1.4, el: <Coffee /> },
          { at: { top: '46%', left: '8%' }, delay: 1.7, el: <Boba /> },
          { at: { top: '14%', right: '22%' }, delay: 1.55, el: <Goggles /> },
          { at: { top: '20%', left: '22%' }, delay: 1.15, el: <Star size={18} /> },
          { at: { top: '15%', right: '28%' }, delay: 1.65, el: <Star size={14} color="#f0a86f" /> },
          { at: { bottom: '25%', right: '14%' }, delay: 1.3, el: <Star size={22} /> },
          { at: { bottom: '18%', left: '28%' }, delay: 1.75, el: <Star size={16} color="#4a90d9" /> },
          { at: { top: '52%', left: '14%' }, delay: 1.05, el: <Star size={12} color="#f0a86f" /> },
        ].map(({ at, delay, el }, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={at}
            initial={{ opacity: 0, scale: 0.4, rotate: -12 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay, type: 'spring', stiffness: 220, damping: 13 }}
          >
            {el}
          </motion.div>
        ))}
      </motion.div>

      {/* Hero content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 text-center max-w-3xl mx-auto px-6 py-16"
      >
        {/* Main name — letters land one by one, like being written quickly */}
        <h1
          aria-label="Matthew Mo"
          className="font-caveat font-bold leading-none mb-4"
          style={{
            // 13vw floor keeps the unbreakable letter-span name on one line
            // on phones (each letter is an inline-block; the line can't wrap)
            fontSize: 'clamp(44px, 13vw, 110px)',
            color: 'var(--ink)',
            letterSpacing: '-0.02em'
          }}
        >
          {'Matthew Mo'.split('').map((ch, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              // padding + negative margin: enlarge the span's GPU-layer bounds so
              // Caveat's overshooting strokes aren't clipped while the spring runs
              style={{
                display: 'inline-block',
                whiteSpace: 'pre',
                padding: '0.18em 0.08em',
                margin: '-0.18em -0.08em',
              }}
              initial={{ opacity: 0, y: 20, rotate: -8 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ delay: 0.3 + i * 0.05, type: 'spring', stiffness: 340, damping: 20 }}
            >
              {ch}
            </motion.span>
          ))}
        </h1>

        {/* Scribble underline */}
        <motion.div variants={item} className="flex justify-center mb-2 -mt-2">
          <svg width="340" height="18" viewBox="0 0 340 18" style={{ display: 'block', maxWidth: '90%' }}>
            <motion.path
              d="M 4 12 C 35 5, 70 16, 105 10 C 140 4, 170 15, 200 9 C 230 3, 260 14, 295 8 C 315 4, 328 13, 336 10"
              stroke="#4a90d9"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={scribbleControls}
            />
          </svg>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          variants={item}
          className="font-caveat font-semibold mb-6"
          style={{
            fontSize: 'clamp(20px, 3vw, 28px)',
            color: '#4a90d9',
            letterSpacing: '0.01em'
          }}
        >
          I&apos;m a{' '}
          <PencilWriter
            color="#4a90d9"
            words={[
              'Data Scientist',
              'ML Engineer',
              'Full-Stack Dev',
              'Problem Solver',
            ]}
          />
        </motion.p>

        {/* Description */}
        <motion.p
          variants={item}
          className="text-base md:text-lg mb-10 max-w-xl mx-auto leading-relaxed"
          style={{ color: 'var(--body)', fontFamily: "'Nunito', sans-serif" }}
        >
          University of Waterloo · Building ML systems, predictive models, and data-driven products.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={item}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          {/* Primary */}
          <Magnetic>
          <motion.button
            whileHover={{ x: -2, y: -2, boxShadow: '5px 6px 0 var(--shadow)' }}
            whileTap={{ x: 1, y: 1, boxShadow: '1px 2px 0 var(--shadow)' }}
            onClick={() => handleScroll('projects')}
            className="font-caveat text-lg font-bold px-8 py-3 rounded-md"
            style={{
              backgroundColor: '#4a90d9',
              color: '#ffffff',
              boxShadow: '3px 4px 0 var(--shadow)',
              minWidth: '170px'
            }}
          >
            View Projects
          </motion.button>
          </Magnetic>

          {/* Resume */}
          <Magnetic>
          <motion.a
            whileHover={{ x: -2, y: -2, boxShadow: '5px 6px 0 var(--shadow)' }}
            whileTap={{ x: 1, y: 1, boxShadow: '1px 2px 0 var(--shadow)' }}
            href="/Resume_Matthew_Mo_Fall26.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="font-caveat text-lg font-bold px-8 py-3 rounded-md transition-all duration-200"
            style={{
              border: '2px solid var(--ink)',
              color: 'var(--ink)',
              backgroundColor: 'transparent',
              boxShadow: '3px 4px 0 var(--shadow)',
              minWidth: '170px',
              textAlign: 'center'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.backgroundColor = 'rgba(74,144,217,0.1)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.backgroundColor = 'transparent'
            }}
          >
            Resume
          </motion.a>
          </Magnetic>

          {/* GitHub */}
          <Magnetic>
          <motion.a
            whileHover={{ x: -2, y: -2, boxShadow: '5px 6px 0 var(--shadow)' }}
            whileTap={{ x: 1, y: 1, boxShadow: '1px 2px 0 var(--shadow)' }}
            href="https://github.com/MatthewMo520"
            target="_blank"
            rel="noopener noreferrer"
            className="font-caveat text-lg font-bold px-8 py-3 rounded-md transition-all duration-200 flex items-center gap-2 justify-center"
            style={{
              border: '2px solid var(--ink)',
              color: 'var(--ink)',
              backgroundColor: 'transparent',
              boxShadow: '3px 4px 0 var(--shadow)',
              minWidth: '170px',
              textAlign: 'center'
            }}
            onMouseEnter={e => {
              e.currentTarget.style.backgroundColor = 'rgba(26,26,46,0.07)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.backgroundColor = 'transparent'
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
            </svg>
            GitHub
          </motion.a>
          </Magnetic>
        </motion.div>

        {/* Scroll cue — hand-drawn arrow that sketches itself in, then bobs (CSS) */}
        <motion.div variants={item} className="mt-14 flex justify-center">
          <div className="flex flex-col items-center gap-1 doodle-bob" style={{ color: 'var(--body)' }}>
            <span className="font-caveat text-base font-semibold">scroll</span>
            <svg width="22" height="34" viewBox="0 0 24 40" fill="none" stroke="#4a90d9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <motion.path
                d="M13 2 C 10 10, 15 18, 11 28 M5 22 L11 32 L18 21"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 1.9, duration: 0.7, ease: 'easeInOut' }}
              />
            </svg>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default HeroSection
