import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useScrollReveal } from '../hooks/useScrollReveal'

// Slot machine heading
function useSlotHeading() {
  const line1Ref = useRef(null)
  const line2Ref = useRef(null)

  useEffect(() => {
    const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-+/'
    const states = [
      { line1: 'FULL-STACK', line2: 'DEVELOPER' },
      { line1: 'ML',         line2: 'ENGINEER'  },
    ]
    const maxL1 = Math.max(...states.map(s => s.line1.length))
    const maxL2 = Math.max(...states.map(s => s.line2.length))

    function buildSlots(el, count) {
      el.innerHTML = ''
      const slots = []
      for (let i = 0; i < count; i++) {
        const outer = document.createElement('span')
        outer.className = 'flip-char'
        const inner = document.createElement('span')
        inner.className = 'flip-char-inner'
        inner.textContent = ' '
        outer.appendChild(inner)
        el.appendChild(outer)
        slots.push({ outer, inner })
      }
      return slots
    }

    const slots1 = buildSlots(line1Ref.current, maxL1)
    const slots2 = buildSlots(line2Ref.current, maxL2)

    function applyState(slots, maxLen, text) {
      for (let i = 0; i < maxLen; i++) {
        const ch = text[i] || ''
        slots[i].inner.textContent = ch || '\u00A0'
        slots[i].outer.classList.toggle('pad', !ch)
      }
    }
    applyState(slots1, maxL1, states[0].line1)
    applyState(slots2, maxL2, states[0].line2)

    function animateSlot(slot, targetChar, staggerMs) {
      const { outer, inner } = slot
      const SCRAMBLE_COUNT = 6, STEP_MS = 60
      setTimeout(() => {
        let step = 0
        const scramble = setInterval(() => {
          inner.textContent = CHARS[Math.floor(Math.random() * CHARS.length)]
          outer.classList.remove('slot-out', 'slot-in', 'slot-scramble')
          outer.classList.add('slot-scramble')
          step++
          if (step >= SCRAMBLE_COUNT) {
            clearInterval(scramble)
            outer.classList.remove('slot-scramble')
            outer.classList.add('slot-out')
            setTimeout(() => {
              outer.classList.remove('slot-out')
              inner.textContent = targetChar || '\u00A0'
              outer.classList.toggle('pad', !targetChar)
              outer.classList.add('slot-in')
              setTimeout(() => outer.classList.remove('slot-in'), 200)
            }, 140)
          }
        }, STEP_MS)
      }, staggerMs)
    }

    let current = 0
    function doFlip() {
      current = (current + 1) % states.length
      const { line1, line2 } = states[current]
      for (let i = 0; i < maxL1; i++) animateSlot(slots1[i], line1[i] || '', i * 28)
      for (let i = 0; i < maxL2; i++) animateSlot(slots2[i], line2[i] || '', i * 28)
    }
    const interval = setInterval(doFlip, 4200)
    return () => clearInterval(interval)
  }, [])

  return { line1Ref, line2Ref }
}

// Typewriter
function useTypewriter(elementId) {
  useEffect(() => {
    const el = document.getElementById(elementId)
    if (!el) return
    const roles = [
      'AI/ML Integration Specialist',
      '500+ LeetCode Problems Solved',
      'Open Source Contributor @ GSSoC',
      'MERN Stack Engineer',
    ]
    let ri = 0, ci = 0, deleting = false
    let tid
    function type() {
      const current = roles[ri]
      if (!deleting) {
        el.textContent = current.slice(0, ++ci)
        if (ci === current.length) { deleting = true; tid = setTimeout(type, 1800); return }
        tid = setTimeout(type, 60)
      } else {
        el.textContent = current.slice(0, --ci)
        if (ci === 0) { deleting = false; ri = (ri+1) % roles.length; tid = setTimeout(type, 400); return }
        tid = setTimeout(type, 30)
      }
    }
    type()
    return () => clearTimeout(tid)
  }, [elementId])
}

export default function Hero() {
  const { line1Ref, line2Ref } = useSlotHeading()
  useTypewriter('typewriter-text')
  useScrollReveal()

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 900)
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px)')
    const handler = e => setIsMobile(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  const photo = (
    <div className="hero-photo-wrap">
      <div className="hero-photo-ring">
        <div className="photo-corner tl" /><div className="photo-corner tr" />
        <div className="photo-corner bl" /><div className="photo-corner br" />
        <div className="hero-photo-circle">
          <img src="/assets/image.png" alt="Gurnoor Singh"
            onError={e => { e.target.style.display='none'; e.target.nextSibling.style.display='flex' }} />
          <div className="hero-photo-placeholder" style={{ display:'none' }}>
            <div className="ph-icon">👤</div>
            <div className="ph-text">Add photo to<br/>assets/image.png</div>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="page-content" style={{ paddingTop:0 }}>
      <style>{`
        .hero-section{min-height:100vh;padding-top:calc(var(--nav-h) + 40px)}
        .flip-heading{display:flex;flex-direction:column;gap:0;margin-bottom:8px;line-height:1}
        .flip-line{display:flex;align-items:flex-end;height:1.05em;overflow:hidden;line-height:1}
        .flip-char{display:inline-flex;align-items:flex-end;position:relative;overflow:hidden;height:0.9em}
        .flip-char-inner{display:block;will-change:transform;line-height:1}
        .flip-char.slot-out .flip-char-inner{animation:slot-exit 0.13s cubic-bezier(0.4,0,1,1) forwards}
        .flip-char.slot-scramble .flip-char-inner{animation:slot-scramble 0.08s steps(1) forwards}
        .flip-char.slot-in .flip-char-inner{transform:translateY(108%);animation:slot-enter 0.15s cubic-bezier(0,0,0.2,1) forwards}
        @keyframes slot-exit{to{transform:translateY(-108%);opacity:0}}
        @keyframes slot-enter{to{transform:translateY(0);opacity:1}}
        @keyframes slot-scramble{0%{transform:translateY(0)}50%{transform:translateY(-4px)}100%{transform:translateY(0)}}
        .flip-char.pad{opacity:0;pointer-events:none;width:0.3em}
        .flip-dot{color:var(--orange)}
        .hero-photo-wrap{display:flex;align-items:center;justify-content:center;width:100%;height:100%}
        .hero-photo-ring{position:relative;width:clamp(220px,30vw,340px);height:clamp(220px,30vw,340px)}
        .hero-photo-ring::before{content:'';position:absolute;inset:-12px;border-radius:50%;border:1.5px dashed rgba(255,77,0,0.35);animation:spin-ring 18s linear infinite}
        .hero-photo-ring::after{content:'';position:absolute;inset:-4px;border-radius:50%;border:1px solid rgba(255,77,0,0.1)}
        @keyframes spin-ring{to{transform:rotate(360deg)}}
        .hero-photo-circle{width:100%;height:100%;border-radius:50%;overflow:hidden;border:2px solid rgba(255,77,0,0.25);box-shadow:0 0 0 1px rgba(255,77,0,0.08),0 0 60px rgba(255,77,0,0.12),inset 0 0 40px rgba(0,0,0,0.5);background:#0a0a18;display:flex;align-items:center;justify-content:center;position:relative}
        .hero-photo-circle img{width:100%;height:100%;object-fit:cover;object-position:center 30%;transform:scale(1.15) translateX(4%);display:block}
        .hero-photo-placeholder{display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:32px;text-align:center}
        .photo-corner{position:absolute;width:20px;height:20px}
        .photo-corner::before,.photo-corner::after{content:'';position:absolute;background:var(--orange)}
        .photo-corner::before{width:100%;height:2px}
        .photo-corner::after{width:2px;height:100%}
        .photo-corner.tl{top:-12px;left:-12px}.photo-corner.tr{top:-12px;right:-12px;transform:scaleX(-1)}
        .photo-corner.bl{bottom:-12px;left:-12px;transform:scaleY(-1)}.photo-corner.br{bottom:-12px;right:-12px;transform:scale(-1)}
        .hero-socials a{font-family:var(--font-code)!important;font-size:0.68rem!important;letter-spacing:0.1em;color:var(--gray1)!important;text-transform:uppercase;padding:6px 14px;border:1px solid rgba(255,255,255,0.13);border-radius:2px;background:rgba(255,255,255,0.03);transition:color .2s,border-color .2s,background .2s,box-shadow .2s;display:inline-flex;align-items:center;gap:6px}
        .hero-socials a:hover{color:var(--orange)!important;border-color:rgba(255,77,0,0.45);background:rgba(255,77,0,0.06);box-shadow:0 0 12px rgba(255,77,0,0.1)}
        @media(max-width:900px){.hero-section{flex-direction:column!important;align-items:flex-start!important;padding:calc(var(--nav-h) + 28px) 28px 60px!important;gap:0}.hero-left{max-width:100%;width:100%;order:1}.hero-right{order:2;max-width:100%;width:100%;display:flex;justify-content:flex-start;margin:24px 0 0}.hero-photo-ring{width:clamp(180px,48vw,280px);height:clamp(180px,48vw,280px)}.scroll-indicator{display:none}.hero-prompt{font-size:0.85rem;margin-bottom:16px;overflow:visible}.flip-heading{overflow:visible}.flip-line{overflow:visible}.hero-name-big{font-size:clamp(2.8rem,10vw,5rem)!important}}
        @media(max-width:480px){.hero-section{padding:calc(var(--nav-h) + 20px) 16px 40px!important}.hero-prompt{font-size:0.8rem;margin-bottom:12px}.hero-name-big{font-size:clamp(2.4rem,9vw,3.3rem)!important}.flip-heading{gap:2px}}
      `}</style>

      <section className="hero-section">
        <div className="hero-left">
          <div className="hero-prompt">
            <div><span className="prompt-symbol">❯</span> whoami</div>
            <div className="prompt-out">Gurnoor Singh</div>
          </div>

          <h1 className="hero-name-big flip-heading" aria-label="Full-Stack Developer / Machine Learning Engineer">
            <span className="flip-line" ref={line1Ref} />
            <span className="flip-line" ref={line2Ref} /><span className="flip-dot">.</span>
          </h1>

          {isMobile && <div className="hero-right" style={{ display:'flex' }}>{photo}</div>}

          <div className="hero-typewriter">
            <span id="typewriter-text" /><span className="tw-cursor" />
          </div>

          <p className="hero-bio">
            I build end-to-end systems — from neural network fashion designers to full-stack food delivery platforms.
          </p>

          <div className="hero-cta">
            <Link to="/projects" className="btn btn-orange">&gt; ./view_projects</Link>
            <a href="/assets/Gurnoor_CV.pdf" download className="btn btn-violet">&gt; ./download_cv</a>
          </div>

          <div className="hero-socials" style={{ marginTop:32 }}>
            <div className="hero-socials-inner">
              <a href="https://linkedin.com/in/gurnoorsingh05" target="_blank" rel="noopener">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                LINKEDIN
              </a>
              <a href="https://github.com/gurnoors05" target="_blank" rel="noopener">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
                GITHUB
              </a>
              <a href="mailto:singhgurnoor283@gmail.com">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                EMAIL
              </a>
              <a href="tel:+917740046915">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.6a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.6a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 18z"/></svg>
                +91 7740046915
              </a>
            </div>
          </div>

          <div className="hero-leet-badge" style={{ marginTop:14, display:'inline-block' }}>⚡ 500+ LeetCode Problems</div>
        </div>

        {!isMobile && (
          <div className="hero-right" id="hero-right-desktop">{photo}</div>
        )}

        <div className="scroll-indicator">
          <div className="scroll-line" />
        </div>
      </section>
    </div>
  )
}
