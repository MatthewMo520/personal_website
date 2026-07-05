import { useState } from 'react'
import { motion } from 'framer-motion'

const techColors = {
  'Python': '#4a90d9',
  'Scikit-learn': '#f0a86f',
  'NLTK': '#6bc47a',
  'Pandas': '#f5c842',
  'TF-IDF': '#f09696',
  'Matplotlib': '#4a90d9',
  'React': '#4a90d9',
  'Flask': '#6bc47a',
  'Selenium': '#f0a86f',
  'BeautifulSoup': '#f5c842',
  'Streamlit': '#f09696',
  'Plotly': '#4a90d9',
  'MongoDB': '#6bc47a',
  'Express': '#f0a86f',
  'YOLOv8': '#f5c842',
  'Tailwind CSS': '#4a90d9',
  'SQLAlchemy': '#f0a86f',
  'scikit-learn': '#f0a86f',
  'FastAPI': '#6bc47a',
  'PostgreSQL': '#4a90d9',
  'Plaid API': '#f0a86f',
  'Docker': '#4a90d9',
  'LangChain': '#6bc47a',
  'FAISS': '#f5c842',
  'Groq': '#f09696',
  'PyTorch': '#f0a86f',
  'HuggingFace': '#f5c842',
}

const rotations = [-1.5, 0, 1.5, -1, 1]

const tapeVariants = [
  { left: '28%', rotate: -2 },
  { left: '52%', rotate: 0.5 },
  { left: '68%', rotate: 2.5 },
  { left: '38%', rotate: -1.5 },
  { left: '60%', rotate: 1.5 },
]

const faceBase = {
  position: 'absolute',
  inset: 0,
  backfaceVisibility: 'hidden',
  WebkitBackfaceVisibility: 'hidden',
  background: 'var(--card)',
  border: '2px dashed var(--line)',
  borderRadius: '6px',
  // no overflow:hidden — it clips the tape strip that overhangs the top edge;
  // the photo and the scrollable back description contain themselves
}

function TechBadge({ tech }) {
  const c = techColors[tech] || '#4a90d9'
  return (
    <span
      className="text-xs font-semibold px-2 py-0.5 rounded-full flex items-center gap-1"
      style={{ backgroundColor: `${c}18`, color: c, border: `1px solid ${c}40`, fontFamily: "'Nunito', sans-serif" }}
    >
      <span className="inline-block rounded-full" style={{ width: '6px', height: '6px', backgroundColor: c, flexShrink: 0 }} />
      {tech}
    </span>
  )
}

function ProjectCard({ project, index }) {
  const [flipped, setFlipped] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [imgError, setImgError] = useState(false)
  const [burst, setBurst] = useState(0) // increments per flip; keys a fresh star burst
  const rotation = rotations[index % rotations.length]
  const tape = tapeVariants[index % tapeVariants.length]

  const flip = () => {
    setFlipped((f) => !f)
    setBurst((b) => b + 1)
  }

  return (
    <motion.div
      // Card gets "placed down" on the desk: rises in flat, then settles into
      // its resting tilt with a springy overshoot.
      initial={{ opacity: 0, y: 44, rotate: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, rotate: rotation, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ type: 'spring', stiffness: 90, damping: 14, mass: 0.8, delay: index * 0.1 }}
      whileHover={{ y: -8, transition: { duration: 0.25 } }}
      whileTap={{ scale: 0.97 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={flip}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          flip()
        }
      }}
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={`${project.title} — click to ${flipped ? 'see photo' : 'read details'}`}
      className="cursor-pointer"
      style={{ position: 'relative', height: '430px', perspective: '1500px' }}
    >
      {/* Little stars burst off the tape each time the card flips */}
      {burst > 0 && (
        <span
          key={burst}
          aria-hidden="true"
          style={{ position: 'absolute', top: '-4px', left: '50%', zIndex: 4, pointerEvents: 'none' }}
        >
          {[-1, 0, 1].map((d) => (
            <motion.span
              key={d}
              initial={{ opacity: 1, x: 0, y: 0, scale: 0.3, rotate: 0 }}
              animate={{ opacity: 0, x: d * 30, y: -30 - Math.abs(d) * 8, scale: 1, rotate: d * 50 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              style={{ position: 'absolute', color: '#f5c842', fontSize: '15px', lineHeight: 1 }}
            >
              ✦
            </motion.span>
          ))}
        </span>
      )}
      {/* Card is "picked up" while it turns — scales up mid-flip, settles back
          down. initial={false} stops the pickup from firing on mount. */}
      <motion.div
        initial={false}
        animate={flipped ? 'back' : 'front'}
        variants={{
          front: { rotateY: 0, scale: [null, 1.05, 1] },
          back: { rotateY: 180, scale: [null, 1.05, 1] },
        }}
        transition={{
          rotateY: { type: 'spring', stiffness: 260, damping: 26 },
          scale: { duration: 0.5, times: [0, 0.5, 1], ease: 'easeInOut' },
        }}
        style={{ position: 'relative', width: '100%', height: '100%', transformStyle: 'preserve-3d' }}
      >
        {/* ---------- FRONT ---------- */}
        <div style={{ ...faceBase, paddingTop: '20px' }}>
          {/* Tape presses down after the card lands; peels up slightly on hover.
              Explicit animate (not variants): the flip wrapper's own `animate`
              blocks variant propagation from the card root. */}
          <motion.div
            className="tape-strip"
            initial={{ opacity: 0, scale: 1.3 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            animate={{ y: hovered ? -3 : 0, rotate: hovered ? tape.rotate - 4 : tape.rotate }}
            transition={{ type: 'spring', stiffness: 480, damping: 20, delay: index * 0.1 + 0.4 }}
            style={{ left: tape.left, x: '-50%' }}
          />

          {/* Polaroid photo */}
          <div style={{ padding: '14px 14px 4px' }}>
            <div
              style={{
                background: '#ffffff',
                padding: '7px 7px 12px',
                border: '1px solid #e6e1d8',
                borderRadius: '3px',
                boxShadow: '0 2px 8px rgba(26,26,46,0.12)',
                transform: 'rotate(-1deg)',
              }}
            >
              <div className="overflow-hidden flex items-center justify-center" style={{ borderRadius: '2px', background: '#f0ede6', height: '160px' }}>
                {imgError ? (
                  <span className="font-caveat font-bold text-center px-3" style={{ color: '#9aa5b1', fontSize: '18px', lineHeight: 1.2 }}>
                    {project.title}
                    <span style={{ display: 'block', fontSize: '13px', fontWeight: 400, marginTop: '4px' }}>screenshot coming soon ✎</span>
                  </span>
                ) : (
                  <motion.img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    onError={() => setImgError(true)}
                    className="w-full h-40 object-cover"
                    style={{ display: 'block' }}
                    initial={{ filter: 'grayscale(1)', opacity: 0.35, scale: 1.06 }}
                    whileInView={{ filter: 'grayscale(0)', opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.9, ease: 'easeOut', delay: 0.25 }}
                  />
                )}
              </div>
              <p className="font-caveat font-bold text-center mt-2" style={{ fontSize: '15px', color: 'var(--body)', lineHeight: 1 }}>
                {project.category}
              </p>
            </div>
          </div>

          <div className="px-5 pt-1">
            <h3 className="font-caveat font-bold mb-1" style={{ fontSize: '22px', color: 'var(--ink)', lineHeight: 1.2 }}>
              {project.title}
            </h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--body)', fontFamily: "'Nunito', sans-serif", lineHeight: 1.55 }}>
              {project.description.length > 96 ? project.description.slice(0, 96) + '…' : project.description}
            </p>
          </div>

          {/* flip hint */}
          <div
            className="absolute font-caveat font-bold flex items-center gap-1"
            style={{ bottom: '12px', right: '16px', color: '#4a90d9', fontSize: '15px' }}
          >
            flip ↻
          </div>

          {project.featured && (
            <div
              className="absolute top-3 right-3 font-caveat font-bold text-xs px-2 py-1 rounded"
              style={{ backgroundColor: '#f5c842', color: 'var(--ink)', transform: 'rotate(2deg)' }}
            >
              ★ Featured
            </div>
          )}
        </div>

        {/* ---------- BACK ---------- */}
        <div
          style={{
            ...faceBase,
            transform: 'rotateY(180deg)',
            background: 'var(--card)',
            borderColor: '#e0c9a0',
            display: 'flex',
            flexDirection: 'column',
            padding: '22px 20px 16px',
          }}
        >
          <div className="tape-strip" style={{ left: '50%', transform: 'translateX(-50%) rotate(-1deg)', background: 'rgba(224,201,160,0.6)' }} />

          <h3 className="font-caveat font-bold mb-1" style={{ fontSize: '24px', color: 'var(--ink)', lineHeight: 1.1 }}>
            {project.title}
          </h3>
          {project.impact && (
            <p className="font-caveat font-bold mb-2" style={{ fontSize: '15px', color: '#f0a86f' }}>
              ★ {project.impact}
            </p>
          )}

          <p
            className="text-sm leading-relaxed mb-3"
            style={{ color: 'var(--body)', fontFamily: "'Nunito', sans-serif", lineHeight: 1.55, overflowY: 'auto', flex: '1 1 auto', minHeight: 0 }}
          >
            {project.detailedDescription || project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-3">
            {project.tech.map((t) => <TechBadge key={t} tech={t} />)}
          </div>

          {/* dashed rule */}
          <div className="mb-2" style={{ height: '1px', background: 'repeating-linear-gradient(90deg, #e0c9a0 0 5px, transparent 5px 10px)' }} />

          <div className="flex flex-wrap gap-4 items-center" onClick={(e) => e.stopPropagation()}>
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="font-caveat font-bold text-base" style={{ color: '#4a90d9' }}>
              GitHub →
            </a>
            {project.liveLink && (
              <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="font-caveat font-bold text-base" style={{ color: '#6bc47a' }}>
                Live Demo →
              </a>
            )}
            {project.devpost && (
              <a href={project.devpost} target="_blank" rel="noopener noreferrer" className="font-caveat font-bold text-base" style={{ color: '#f0a86f' }}>
                Devpost →
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default ProjectCard
