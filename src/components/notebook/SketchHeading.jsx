import { useState } from 'react'
import { motion } from 'framer-motion'

/**
 * Section heading in the hero's handwriting style: letters land one by one
 * with a springy settle, then the highlighter swipes underneath.
 *
 * Each letter span carries padding + negative margin so its GPU layer is
 * rasterized larger than its layout box — Caveat's strokes overshoot the em
 * box and get visibly clipped mid-animation otherwise.
 */
function SketchHeading({ text, style }) {
  const [swiped, setSwiped] = useState(false)
  const letters = text.split('')

  return (
    <motion.h2
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-70px' }}
      onViewportEnter={() => setTimeout(() => setSwiped(true), letters.length * 32 + 300)}
      aria-label={text}
      className="font-caveat font-bold inline-block"
      style={{ fontSize: 'clamp(40px, 6vw, 60px)', color: 'var(--ink)', ...style }}
    >
      <span className={`highlight-underline${swiped ? ' swiped' : ''}`}>
        {letters.map((ch, i) => (
          <motion.span
            key={i}
            aria-hidden="true"
            variants={{
              hidden: { opacity: 0, y: 14, rotate: -6 },
              show: {
                opacity: 1,
                y: 0,
                rotate: 0,
                transition: { delay: i * 0.032, type: 'spring', stiffness: 340, damping: 22 },
              },
            }}
            style={{
              display: 'inline-block',
              whiteSpace: 'pre',
              padding: '0.18em 0.08em',
              margin: '-0.18em -0.08em',
            }}
          >
            {ch}
          </motion.span>
        ))}
      </span>
    </motion.h2>
  )
}

export default SketchHeading
