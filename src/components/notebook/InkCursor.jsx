import { useEffect, useRef } from 'react'

/**
 * Leaves a short, fading ink stroke that follows the cursor — like drawing
 * on the page with a pen. Only active for fine pointers (mouse), and never
 * when the user prefers reduced motion. Purely decorative; pointer-events off.
 */
function InkCursor() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let raf = null
    let last = null
    let idleFrames = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      canvas.style.width = window.innerWidth + 'px'
      canvas.style.height = window.innerHeight + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    // Gradually erase the stroke so it trails and fades. The loop parks itself
    // once the trail has fully faded so an idle mouse costs nothing per frame.
    const fade = () => {
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = 'rgba(0, 0, 0, 0.09)'
      ctx.fillRect(0, 0, window.innerWidth, window.innerHeight)
      ctx.globalCompositeOperation = 'source-over'
      idleFrames++
      if (idleFrames > 90) { // ~1.5s after the last stroke: trail is invisible
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
        raf = null
        return
      }
      raf = requestAnimationFrame(fade)
    }

    const onMove = (e) => {
      const p = { x: e.clientX, y: e.clientY }
      if (last) {
        ctx.strokeStyle = 'rgba(74, 144, 217, 0.5)'
        ctx.lineWidth = 2.2
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'
        ctx.beginPath()
        ctx.moveTo(last.x, last.y)
        ctx.lineTo(p.x, p.y)
        ctx.stroke()
      }
      last = p
      idleFrames = 0
      if (raf === null) raf = requestAnimationFrame(fade)
    }
    const onLeave = () => { last = null }

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseout', onLeave)
    window.addEventListener('resize', resize)
    return () => {
      if (raf !== null) cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseout', onLeave)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ position: 'fixed', inset: 0, zIndex: 55, pointerEvents: 'none' }}
    />
  )
}

export default InkCursor
