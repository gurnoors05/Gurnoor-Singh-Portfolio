import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const dot = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let mx = 0, my = 0, rx = 0, ry = 0
    let rafId

    const onMove = e => {
      mx = e.clientX; my = e.clientY
      dot.style.left = mx + 'px'
      dot.style.top  = my + 'px'
    }

    function lerp() {
      rx += (mx - rx) * 0.1
      ry += (my - ry) * 0.1
      ring.style.left = rx + 'px'
      ring.style.top  = ry + 'px'
      rafId = requestAnimationFrame(lerp)
    }
    lerp()

    const onClick = () => {
      ring.classList.remove('ping')
      void ring.offsetWidth
      ring.classList.add('ping')
      setTimeout(() => ring.classList.remove('ping'), 500)
    }

    const interactSelectors = 'a, button, input, textarea, select, [role="button"], .project-card, .edu-card, .cert-card-wrap, .ach-card, .stat-card'
    const onOver = e => {
      if (e.target.closest(interactSelectors)) {
        dot.classList.add('hovering')
        ring.style.borderColor = 'rgba(255,77,0,0.8)'
      }
    }
    const onOut = e => {
      if (e.target.closest(interactSelectors)) {
        dot.classList.remove('hovering')
        ring.style.borderColor = 'rgba(255,77,0,0.6)'
      }
    }

    document.addEventListener('mousemove', onMove)
    document.addEventListener('click', onClick)
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)

    return () => {
      cancelAnimationFrame(rafId)
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('click', onClick)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
    }
  }, [])

  return (
    <>
      <div id="cursor-dot" ref={dotRef}>
        <div className="cursor-glow-inner" />
      </div>
      <div id="cursor-ring" ref={ringRef} />
    </>
  )
}
