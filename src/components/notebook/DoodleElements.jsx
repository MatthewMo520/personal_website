import {
  Volleyball as LuVolleyball,
  Coffee as LuCoffee,
  CupSoda as LuCupSoda,
  RectangleGoggles as LuGoggles,
} from 'lucide-react'

/* All idle loops are CSS animations (see .doodle-* in index.css), not
   framer-motion: JS-driven infinite loops on ~25 decorative elements kept the
   main thread busy every frame and competed with scrolling. */

/* Wraps a lucide icon in the notebook doodle style: ink stroke, soft opacity, gentle float. */
function LucideDoodle({ Icon, size = 50, animClass, style }) {
  return (
    <div
      className={animClass}
      style={{ opacity: 0.5, color: 'var(--ink)', display: 'inline-block', lineHeight: 0, ...style }}
    >
      <Icon size={size} strokeWidth={1.6} absoluteStrokeWidth />
    </div>
  )
}

/* Atom doodle */
function Atom({ style }) {
  return (
    <svg
      className="doodle-float"
      width="64" height="64" viewBox="0 0 64 64" fill="none"
      style={{ opacity: 0.55, ...style }}
    >
      <ellipse cx="32" cy="32" rx="24" ry="10" stroke="#4a90d9" strokeWidth="2" strokeDasharray="3 2" fill="none" />
      <ellipse cx="32" cy="32" rx="24" ry="10" stroke="#4a90d9" strokeWidth="2" strokeDasharray="3 2" fill="none" transform="rotate(60 32 32)" />
      <ellipse cx="32" cy="32" rx="24" ry="10" stroke="#4a90d9" strokeWidth="2" strokeDasharray="3 2" fill="none" transform="rotate(-60 32 32)" />
      <circle cx="32" cy="32" r="4" fill="#f5c842" />
    </svg>
  )
}

/* Rocket doodle */
function Rocket({ style }) {
  return (
    <svg
      className="doodle-float-slow"
      width="52" height="72" viewBox="0 0 52 72" fill="none"
      style={{ opacity: 0.5, ...style }}
    >
      <path d="M26 4 C26 4 36 16 36 32 L26 42 L16 32 C16 16 26 4 26 4Z"
        fill="#f0a86f" stroke="var(--ink)" strokeWidth="1.5" />
      <circle cx="26" cy="24" r="5" fill="white" stroke="#4a90d9" strokeWidth="1.5" />
      <path d="M16 32 L10 40 L16 38Z" fill="#f5c842" stroke="var(--ink)" strokeWidth="1" />
      <path d="M36 32 L42 40 L36 38Z" fill="#f5c842" stroke="var(--ink)" strokeWidth="1" />
      <path d="M22 42 L20 54 L26 50 L32 54 L30 42Z" fill="#e8e8e8" stroke="#aaa" strokeWidth="1" />
      <path d="M22 54 Q24 60 26 62 Q28 60 30 54" stroke="#f0a86f" strokeWidth="2" fill="none" />
    </svg>
  )
}

/* Lightbulb doodle */
function Lightbulb({ style }) {
  return (
    <svg
      className="doodle-wiggle"
      width="46" height="64" viewBox="0 0 46 64" fill="none"
      style={{ opacity: 0.5, ...style }}
    >
      <path d="M23 4 C12 4 5 13 5 22 C5 29 9 35 15 38 L15 46 L31 46 L31 38 C37 35 41 29 41 22 C41 13 34 4 23 4Z"
        fill="#fff9d0" stroke="var(--ink)" strokeWidth="1.5" />
      <path d="M15 46 L31 46 L31 50 L15 50Z" fill="#e0e0e0" stroke="#aaa" strokeWidth="1" />
      <path d="M17 50 L17 54 L29 54 L29 50" fill="#e0e0e0" stroke="#aaa" strokeWidth="1" />
      <path d="M23 10 L23 16 M17 14 L20 18 M29 14 L26 18" stroke="#f5c842" strokeWidth="2" strokeLinecap="round" />
      <line x1="19" y1="54" x2="27" y2="54" stroke="#888" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

/* Star doodle — duration varies with size so nearby stars don't twinkle in lockstep */
function Star({ style, size = 24, color = '#f5c842' }) {
  return (
    <svg
      className="doodle-twinkle"
      width={size} height={size} viewBox="0 0 24 24" fill="none"
      style={{ opacity: 0.65, animationDuration: `${4 + (size % 5) * 0.6}s`, ...style }}
    >
      <path d="M12 2L14.5 9H22L16 13.5L18.5 20.5L12 16L5.5 20.5L8 13.5L2 9H9.5L12 2Z"
        fill={color} stroke="var(--ink)" strokeWidth="1" />
    </svg>
  )
}

/* Bar chart doodle */
function BarChart({ style }) {
  return (
    <svg
      className="doodle-float"
      width="60" height="50" viewBox="0 0 60 50" fill="none"
      style={{ opacity: 0.45, ...style }}
    >
      <rect x="4" y="30" width="10" height="18" rx="2" fill="#4a90d9" opacity="0.7" />
      <rect x="18" y="18" width="10" height="30" rx="2" fill="#f5c842" opacity="0.8" />
      <rect x="32" y="8" width="10" height="40" rx="2" fill="#f0a86f" opacity="0.8" />
      <rect x="46" y="22" width="10" height="26" rx="2" fill="#6bc47a" opacity="0.7" />
      <line x1="2" y1="48" x2="58" y2="48" stroke="var(--ink)" strokeWidth="1.5" />
    </svg>
  )
}

/* Paper plane doodle */
function PaperPlane({ style }) {
  return (
    <svg
      className="doodle-dart"
      width="64" height="56" viewBox="0 0 64 56" fill="none"
      style={{ opacity: 0.5, ...style }}
    >
      <path d="M4 28 L60 4 L44 52 L28 34 L4 28Z" fill="white" stroke="#4a90d9" strokeWidth="1.5" />
      <path d="M28 34 L36 28 L60 4" stroke="#4a90d9" strokeWidth="1.5" strokeDasharray="3 2" />
      <path d="M28 34 L32 48 L44 52" stroke="#aaa" strokeWidth="1" />
    </svg>
  )
}

/* Gear doodle */
function Gear({ style, size = 52 }) {
  return (
    <svg
      className="doodle-spin"
      width={size} height={size} viewBox="0 0 52 52" fill="none"
      style={{ opacity: 0.4, ...style }}
    >
      <path d="M26 8 L28 4 L30 8 L34 6 L34 10 L38 10 L36 14 L40 16 L37 19 L40 23 L36 23 L36 27 L40 27 L37 31 L40 35 L36 35 L36 39 L38 43 L34 43 L34 47 L30 45 L28 49 L26 45 L22 47 L22 43 L18 43 L16 39 L18 35 L14 35 L17 31 L14 27 L18 27 L18 23 L14 23 L17 19 L14 16 L18 14 L16 10 L20 10 L20 6 L24 8 L26 8Z"
        fill="#e0e0e0" stroke="#aaa" strokeWidth="1" />
      <circle cx="26" cy="26" r="8" fill="white" stroke="#888" strokeWidth="1.5" />
    </svg>
  )
}

/* Scatter plot trend line */
function ScatterPlot({ style }) {
  return (
    <svg
      className="doodle-float"
      width="70" height="55" viewBox="0 0 70 55" fill="none"
      style={{ opacity: 0.45, animationDuration: '6s', ...style }}
    >
      <line x1="4" y1="50" x2="66" y2="50" stroke="#aaa" strokeWidth="1.5" />
      <line x1="4" y1="50" x2="4" y2="6" stroke="#aaa" strokeWidth="1.5" />
      {/* dots */}
      <circle cx="12" cy="42" r="3" fill="#4a90d9" opacity="0.7" />
      <circle cx="20" cy="36" r="3" fill="#f5c842" opacity="0.8" />
      <circle cx="30" cy="30" r="3" fill="#4a90d9" opacity="0.7" />
      <circle cx="38" cy="22" r="3" fill="#f0a86f" opacity="0.8" />
      <circle cx="48" cy="18" r="3" fill="#4a90d9" opacity="0.7" />
      <circle cx="58" cy="12" r="3" fill="#f5c842" opacity="0.8" />
      {/* trend line */}
      <line x1="8" y1="46" x2="62" y2="8" stroke="#f0a86f" strokeWidth="1.5" strokeDasharray="4 2" />
    </svg>
  )
}

/* Cloud doodle */
function Cloud({ style }) {
  return (
    <svg
      className="doodle-drift"
      width="72" height="40" viewBox="0 0 72 40" fill="none"
      style={{ opacity: 0.35, ...style }}
    >
      <path d="M14 32 C14 32 6 32 6 24 C6 17 13 14 19 16 C20 10 26 6 34 8 C42 10 46 17 44 22 C48 21 54 23 54 28 C54 32 50 34 46 34 L14 34Z"
        fill="white" stroke="#c0d4ec" strokeWidth="1.5" />
    </svg>
  )
}

/* Arrow doodle */
function Arrow({ style }) {
  return (
    <svg
      className="doodle-nudge"
      width="56" height="28" viewBox="0 0 56 28" fill="none"
      style={{ opacity: 0.4, ...style }}
    >
      <path d="M4 14 Q20 6 36 14 Q20 22 4 14Z" fill="none" stroke="#4a90d9" strokeWidth="1.5" />
      <path d="M36 14 L52 14 M46 8 L52 14 L46 20" stroke="#4a90d9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/* Pencil doodle */
function Pencil({ style }) {
  return (
    <svg
      className="doodle-wiggle"
      width="20" height="64" viewBox="0 0 20 64" fill="none"
      style={{ opacity: 0.45, animationDuration: '4s', ...style }}
    >
      <rect x="4" y="4" width="12" height="46" rx="2" fill="#f5c842" stroke="var(--ink)" strokeWidth="1" />
      <path d="M4 50 L10 60 L16 50Z" fill="#f0d090" stroke="var(--ink)" strokeWidth="1" />
      <path d="M8 60 L10 64 L12 60Z" fill="#f0a86f" />
      <rect x="4" y="4" width="12" height="8" rx="2" fill="#e0e0e0" stroke="var(--ink)" strokeWidth="1" />
    </svg>
  )
}

/* ---- Personal hobby doodles ---- */

/* Badminton shuttlecock */
function Shuttlecock({ style, size = 50 }) {
  return (
    <svg
      className="doodle-float-slow"
      width={size} height={size * 1.15} viewBox="0 0 48 56" fill="none"
      style={{ opacity: 0.5, ...style }}
    >
      <path d="M16 40 L6 10 Q24 2 42 10 L32 40 Z" fill="white" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M20 40 L14 10 M24 41 L24 6 M28 40 L34 10" stroke="#4a90d9" strokeWidth="1" />
      <path d="M13 24 Q24 20 35 24" stroke="var(--ink)" strokeWidth="1" fill="none" strokeDasharray="2 2" />
      <path d="M16 40 Q24 52 32 40 Z" fill="#f0a86f" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  )
}

/* Volleyball (lucide) */
function Volleyball({ style, size = 50 }) {
  return <LucideDoodle Icon={LuVolleyball} size={size} animClass="doodle-float" style={style} />
}

/* Ultimate frisbee disc */
function Frisbee({ style, size = 60 }) {
  return (
    <svg
      className="doodle-float"
      width={size} height={size * 0.6} viewBox="0 0 64 38" fill="none"
      style={{ opacity: 0.5, animationDuration: '6s', ...style }}
    >
      <path d="M4 17 Q4 23 6 25 Q32 35 58 25 Q60 23 60 17" fill="#5ab06a" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
      <ellipse cx="32" cy="16" rx="28" ry="11" fill="#6bc47a" stroke="var(--ink)" strokeWidth="1.5" />
      <ellipse cx="32" cy="14" rx="19" ry="6.5" fill="none" stroke="#ffffff" strokeWidth="1.5" opacity="0.6" />
    </svg>
  )
}

/* Swimming goggles (lucide) */
function Goggles({ style, size = 52 }) {
  return <LucideDoodle Icon={LuGoggles} size={size} animClass="doodle-wiggle" style={style} />
}

/* Coffee cup / cafés (lucide) */
function Coffee({ style, size = 48 }) {
  return <LucideDoodle Icon={LuCoffee} size={size} animClass="doodle-float" style={style} />
}

/* Boba / bubble tea / food (lucide) */
function Boba({ style, size = 44 }) {
  return <LucideDoodle Icon={LuCupSoda} size={size} animClass="doodle-float-slow" style={style} />
}

export {
  Atom, Rocket, Lightbulb, Star, BarChart, PaperPlane, Gear, ScatterPlot, Cloud, Arrow, Pencil,
  Shuttlecock, Volleyball, Frisbee, Goggles, Coffee, Boba,
}
