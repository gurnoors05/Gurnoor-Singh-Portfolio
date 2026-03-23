import { useEffect } from 'react'

export function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!els.length) return
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible')
          obs.unobserve(e.target)
        }
      }),
      { threshold: 0.12 }
    )
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}

export function useSkillBars() {
  useEffect(() => {
    const bars = document.querySelectorAll('.skill-bar-fill')
    if (!bars.length) return
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.style.width = (e.target.dataset.pct || 0) + '%'
          obs.unobserve(e.target)
        }
      })
    }, { threshold: 0.3 })
    bars.forEach(b => obs.observe(b))
    return () => obs.disconnect()
  }, [])
}

export function useCounters() {
  useEffect(() => {
    const counters = document.querySelectorAll('[data-count]')
    if (!counters.length) return
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const el = e.target
          const target = parseFloat(el.dataset.count)
          const suffix = el.dataset.suffix || ''
          const decimals = el.dataset.decimals || 0
          const duration = 1200
          const start = performance.now()
          function update(now) {
            const progress = Math.min((now - start) / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            el.textContent = (eased * target).toFixed(decimals) + suffix
            if (progress < 1) requestAnimationFrame(update)
          }
          requestAnimationFrame(update)
          obs.unobserve(el)
        }
      })
    }, { threshold: 0.3 })
    counters.forEach(c => obs.observe(c))
    return () => obs.disconnect()
  }, [])
}

export function useTerminalLines() {
  useEffect(() => {
    const lines = document.querySelectorAll('.t-reveal-line')
    if (!lines.length) return
    const container = lines[0].closest('.terminal-panel')
    if (!container) return
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          lines.forEach((line, i) => {
            setTimeout(() => {
              line.style.opacity = '1'
              line.style.transform = 'translateX(0)'
            }, i * 90)
          })
          obs.unobserve(e.target)
        }
      })
    }, { threshold: 0.2 })
    obs.observe(container)
    return () => obs.disconnect()
  }, [])
}
