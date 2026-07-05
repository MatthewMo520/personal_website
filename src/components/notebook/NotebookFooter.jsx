import { motion } from 'framer-motion'

const quickLinks = [
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
]

function NotebookFooter() {
  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer
      className="py-10 text-center"
      style={{
        paddingLeft: 'var(--gutter)',
        borderTop: '2px dashed rgba(74,144,217,0.2)',
        backgroundColor: 'var(--footer-bg)',
      }}
    >
      {/* Quick links */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-5"
      >
        {quickLinks.map(({ label, id }) => (
          <button
            key={id}
            onClick={() => scrollTo(id)}
            className="font-caveat text-base font-semibold transition-colors duration-200"
            style={{ color: 'var(--body)' }}
            onMouseEnter={(e) => { e.currentTarget.style.color = '#4a90d9' }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--body)' }}
          >
            {label}
          </button>
        ))}
        <button
          onClick={() => scrollTo('home')}
          className="font-caveat text-base font-semibold transition-colors duration-200"
          style={{ color: 'var(--body)' }}
          onMouseEnter={(e) => { e.currentTarget.style.color = '#4a90d9' }}
          onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--body)' }}
        >
          ↑ Back to top
        </button>
      </motion.div>

      <p className="font-caveat text-lg" style={{ color: 'var(--body)' }}>
        © 2026 Matthew Mo. All rights reserved.
      </p>
    </footer>
  )
}

export default NotebookFooter
