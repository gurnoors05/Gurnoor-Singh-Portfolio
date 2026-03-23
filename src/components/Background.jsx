import { useEffect, useRef } from 'react'

// ── Geo shapes data (same as HTML) ──────────────────────────
const GEO_SHAPES = [
  { style: { left:'8%', top:'18%', width:'80px', height:'80px' },
    svg: `<svg viewBox="0 0 80 80" width="80" height="80"><polygon points="20,15 60,15 60,55 20,55"/><polygon points="30,5 70,5 70,45 30,45"/><line x1="20" y1="15" x2="30" y2="5"/><line x1="60" y1="15" x2="70" y2="5"/><line x1="60" y1="55" x2="70" y2="45"/><line x1="20" y1="55" x2="30" y2="45"/></svg>` },
  { style: { left:'75%', top:'22%', width:'70px', height:'70px' },
    svg: `<svg viewBox="0 0 70 70" width="70" height="70"><polygon points="35,5 65,60 5,60"/><line x1="35" y1="5" x2="35" y2="60"/><line x1="5" y1="60" x2="50" y2="30"/></svg>` },
  { style: { left:'85%', top:'55%', width:'65px', height:'65px' },
    svg: `<svg viewBox="0 0 65 65" width="65" height="65"><polygon points="32,5 60,32 32,60 5,32"/><line x1="32" y1="5" x2="32" y2="60"/><line x1="5" y1="32" x2="60" y2="32"/></svg>` },
  { style: { left:'3%', top:'65%', width:'55px', height:'55px' },
    svg: `<svg viewBox="0 0 55 55" width="55" height="55"><polygon points="10,12 40,12 40,42 10,42"/><polygon points="18,4 48,4 48,34 18,34"/><line x1="10" y1="12" x2="18" y2="4"/><line x1="40" y1="12" x2="48" y2="4"/><line x1="40" y1="42" x2="48" y2="34"/><line x1="10" y1="42" x2="18" y2="34"/></svg>` },
  { style: { left:'55%', top:'8%', width:'55px', height:'55px' },
    svg: `<svg viewBox="0 0 55 55" width="55" height="55"><polygon points="27,4 52,48 2,48"/><line x1="27" y1="4" x2="27" y2="48"/><line x1="2" y1="48" x2="38" y2="24"/></svg>` },
  { style: { left:'42%', top:'78%', width:'60px', height:'60px' },
    svg: `<svg viewBox="0 0 60 60" width="60" height="60"><polygon points="30,4 56,30 30,56 4,30"/><line x1="30" y1="4" x2="30" y2="56"/><line x1="4" y1="30" x2="56" y2="30"/><line x1="4" y1="30" x2="30" y2="4"/><line x1="56" y1="30" x2="30" y2="56"/></svg>` },
  { style: { left:'22%', top:'82%', width:'48px', height:'48px' },
    svg: `<svg viewBox="0 0 48 48" width="48" height="48"><polygon points="8,10 36,10 36,38 8,38"/><polygon points="14,4 42,4 42,32 14,32"/><line x1="8" y1="10" x2="14" y2="4"/><line x1="36" y1="10" x2="42" y2="4"/><line x1="36" y1="38" x2="42" y2="32"/><line x1="8" y1="38" x2="14" y2="32"/></svg>` },
  { style: { left:'65%', top:'68%', width:'52px', height:'52px' },
    svg: `<svg viewBox="0 0 52 52" width="52" height="52"><polygon points="26,4 50,46 2,46"/><line x1="26" y1="4" x2="26" y2="46"/><line x1="2" y1="46" x2="36" y2="22"/></svg>` },
]

// ── Tech icons for floating layer ────────────────────────────
const TECH = [
  { name:'React',    color:'#61dafb', svg:'<circle cx="12" cy="12" r="2.5"/><ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" stroke-width="1.2"/><ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" stroke-width="1.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" stroke-width="1.2" transform="rotate(120 12 12)"/>', vb:'0 0 24 24' },
  { name:'JS',       color:'#f7df1e', svg:'<rect width="24" height="24" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="12" y="16.5" text-anchor="middle" font-size="9" font-weight="700" font-family="monospace" fill="currentColor">JS</text>', vb:'0 0 24 24' },
  { name:'Node',     color:'#8cc84b', svg:'<polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="none" stroke="currentColor" stroke-width="1.4"/><text x="12" y="15" text-anchor="middle" font-size="5.5" font-weight="700" font-family="monospace" fill="currentColor">NODE</text>', vb:'0 0 24 24' },
  { name:'MongoDB',  color:'#47a248', svg:'<path d="M12 2C9 6 7 10 7 14a5 5 0 0010 0c0-4-2-8-5-12z" fill="none" stroke="currentColor" stroke-width="1.4"/><line x1="12" y1="18" x2="12" y2="22" stroke="currentColor" stroke-width="1.4"/>', vb:'0 0 24 24' },
  { name:'GitHub',   color:'#e0e0e0', svg:'<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>', vb:'0 0 24 24' },
  { name:'Redux',    color:'#764abc', svg:'<path d="M16.6 15.5c.8-1.2 1.2-2.7 1-4.2a6.5 6.5 0 00-2-4c-.8-.7-1.8-1-2.8-.9" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><circle cx="12" cy="12" r="2" fill="none" stroke="currentColor" stroke-width="1.3"/>', vb:'0 0 24 24' },
  { name:'MySQL',    color:'#4479a1', svg:'<ellipse cx="12" cy="6" rx="8" ry="3" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M4 6v5c0 1.66 3.58 3 8 3s8-1.34 8-3V6" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M4 11v5c0 1.66 3.58 3 8 3s8-1.34 8-3v-5" fill="none" stroke="currentColor" stroke-width="1.3"/>', vb:'0 0 24 24' },
  { name:'Python',   color:'#4b8bbe', svg:'<path d="M12 2C9.5 2 8 3.5 8 5v3h4v1H6C4.3 9 3 10.3 3 12v4c0 1.7 1.3 3 3 3h2v-3c0-1.7 1.3-3 3-3h4c1.7 0 3-1.3 3-3V5c0-1.7-1.3-3-3-3h-3z" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="10" cy="5.5" r="0.8" fill="currentColor"/><circle cx="14" cy="18.5" r="0.8" fill="currentColor"/>', vb:'0 0 24 24' },
  { name:'HTML5',    color:'#e34f26', svg:'<polygon points="5,3 19,3 17.5,20 12,22 6.5,20" fill="none" stroke="currentColor" stroke-width="1.4"/>', vb:'0 0 24 24' },
  { name:'Tailwind', color:'#38bdf8', svg:'<path d="M6 9c.6-2.4 2.4-3.6 5.4-3.6C16 5.4 17 8.4 15.6 9.6c-.6.6-1.2.9-2.4.9-1.2 0-2 .3-2.4.9-.6.9-.3 2.4 1.8 2.4C15.6 13.8 17.4 15 17.4 18c-.6 2.4-2.4 3.6-5.4 3.6C7.4 21.6 5.4 18.6 7.2 16.8c.6-.6 1.5-.9 2.4-.9 1.2 0 2-.3 2.4-.9.6-.9.3-2.4-1.8-2.4C7.2 12.6 5.4 11.4 6 9z" fill="none" stroke="currentColor" stroke-width="1.4"/>', vb:'0 0 24 24' },
  { name:'Express',  color:'#999999', svg:'<text x="12" y="16" text-anchor="middle" font-size="7" font-weight="700" font-family="monospace" fill="currentColor">EX</text><rect x="2" y="2" width="20" height="20" rx="2" fill="none" stroke="currentColor" stroke-width="1.3"/>', vb:'0 0 24 24' },
  { name:'Django',   color:'#44b78b', svg:'<rect x="2" y="2" width="20" height="20" rx="3" fill="none" stroke="currentColor" stroke-width="1.4"/><text x="12" y="15.5" text-anchor="middle" font-size="6" font-weight="700" font-family="monospace" fill="currentColor">DJ</text>', vb:'0 0 24 24' },
]

export default function Background() {
  const canvasRef = useRef(null)
  const containerRef = useRef(null)
  const iconRefsRef = useRef([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let W, H, frame = 0
    let mouseX = -9999, mouseY = -9999
    let animId

    // Stars
    const STAR_COUNT = 480
    const stars = []
    function buildStars() {
      stars.length = 0
      for (let i = 0; i < STAR_COUNT; i++) {
        const layer = Math.random()
        const r = layer < 0.33 ? Math.random() * 0.6 + 0.2
                : layer < 0.66 ? Math.random() * 0.9 + 0.4
                : Math.random() * 1.6 + 0.8
        stars.push({
          x: Math.random(), y: Math.random(), r,
          alpha: Math.random() * 0.6 + 0.3,
          twinkleSpeed: Math.random() * 0.015 + 0.003,
          twinkleOffset: Math.random() * Math.PI * 2,
          warm: Math.random() < 0.18,
          glow: r > 1.0,
        })
      }
    }

    // Shooting stars
    const shooters = []
    const shootTimer = setInterval(() => {
      shooters.push({
        x: Math.random() * W, y: Math.random() * H * 0.5,
        len: 80 + Math.random() * 120, speed: 8 + Math.random() * 10,
        angle: Math.PI / 5 + (Math.random() - 0.5) * 0.3,
        life: 1,
      })
    }, 3800 + Math.random() * 4000)

    // Floating icons
    const iconObjs = []
    window._floatIconPts = iconObjs
    const container = containerRef.current
    if (container) {
      container.innerHTML = ''
      TECH.forEach(t => {
        const el = document.createElement('div')
        el.style.cssText = `position:absolute;width:40px;height:40px;display:flex;align-items:center;justify-content:center;border-radius:8px;border:1px solid ${t.color}22;background:rgba(3,3,10,0.55);backdrop-filter:blur(6px);box-shadow:0 0 10px ${t.color}18;transition:box-shadow 0.3s;`
        el.innerHTML = `<svg viewBox="${t.vb}" width="20" height="20" color="${t.color}" style="flex-shrink:0">${t.svg}</svg>`
        container.appendChild(el)
        iconObjs.push({
          el, x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight,
          vx: (Math.random()-0.5)*0.3, vy: (Math.random()-0.5)*0.3,
          rot: Math.random()*360, rotSpeed: (Math.random()-0.5)*0.35,
          bobAmp: 10+Math.random()*14, bobFreq: 0.0003+Math.random()*0.0006,
          bobOffset: Math.random()*Math.PI*2, cx:0, cy:0, color: t.color,
        })
      })
    }

    function resize() {
      W = canvas.width = window.innerWidth
      H = canvas.height = window.innerHeight
      buildStars()
    }
    resize()
    window.addEventListener('resize', resize)

    const geoEls = document.querySelectorAll('.geo-shape')
    const geoShapes = Array.from(geoEls).map(el => {
      const r = el.getBoundingClientRect()
      return { el, cx: r.left + r.width/2, cy: r.top + r.height/2 }
    })

    // Geo shape animation
    const geoStates = geoShapes.map(s => ({
      el: s.el, rx: Math.random()*360, ry: Math.random()*360, rz: Math.random()*360,
      dRx: (Math.random()-0.5)*0.18, dRy: (Math.random()-0.5)*0.22, dRz: (Math.random()-0.5)*0.08,
    }))
    let geoRafId
    function animGeo() {
      geoStates.forEach(s => {
        const rect = s.el.getBoundingClientRect()
        const cx = rect.left + rect.width/2, cy = rect.top + rect.height/2
        const dx = cx - mouseX, dy = cy - mouseY
        const dist = Math.sqrt(dx*dx + dy*dy)
        const speed = dist < 180 ? 1 + (1 - dist/180)*4 : 1
        s.rx += s.dRx * speed; s.ry += s.dRy * speed; s.rz += s.dRz * speed
        s.el.style.transform = `rotateX(${s.rx}deg) rotateY(${s.ry}deg) rotateZ(${s.rz}deg)`
      })
      geoRafId = requestAnimationFrame(animGeo)
    }
    animGeo()

    const onMove = e => { mouseX = e.clientX; mouseY = e.clientY }
    document.addEventListener('mousemove', onMove)

    function draw(t) {
      ctx.clearRect(0, 0, W, H)
      frame++
      const isLight = document.documentElement.getAttribute('data-theme') === 'light'

      // Stars
      stars.forEach(s => {
        const tw = Math.sin(frame * s.twinkleSpeed + s.twinkleOffset)
        const a = s.alpha * (0.65 + 0.35 * tw)
        const sx = s.x * W, sy = s.y * H
        const mdx = sx - mouseX, mdy = sy - mouseY
        const mDist = Math.sqrt(mdx*mdx + mdy*mdy)
        const boost = mDist < 120 ? (1 - mDist/120) * 0.8 : 0
        const fa = Math.min(1, (isLight ? a * 0.55 : a) + boost)
        const fr = s.r + boost * 1.2

        if (s.glow || boost > 0.1) {
          const gr = fr * (s.warm ? 5 : 4)
          const grad = ctx.createRadialGradient(sx,sy,0,sx,sy,gr)
          if (isLight) {
            grad.addColorStop(0, `rgba(200,90,20,${fa*0.45})`); grad.addColorStop(1,'rgba(200,90,20,0)')
          } else if (s.warm) {
            grad.addColorStop(0, `rgba(255,140,40,${fa*0.55})`); grad.addColorStop(1,'rgba(255,80,0,0)')
          } else {
            grad.addColorStop(0, `rgba(255,77,0,${fa*0.22+boost*0.3})`); grad.addColorStop(0.4,`rgba(200,200,255,${fa*0.12})`); grad.addColorStop(1,'rgba(0,0,0,0)')
          }
          ctx.beginPath(); ctx.arc(sx,sy,gr,0,Math.PI*2); ctx.fillStyle = grad; ctx.fill()
        }
        ctx.beginPath(); ctx.arc(sx,sy,fr,0,Math.PI*2)
        const v = Math.floor(tw*20)
        if (isLight) ctx.fillStyle = s.warm ? `rgba(${180+v},${90+v},20,${fa})` : `rgba(${160+v},${100+v},${50+v},${fa*0.7})`
        else ctx.fillStyle = s.warm ? `rgba(255,${190+Math.floor(tw*30)},${80+Math.floor(tw*20)},${fa})` : `rgba(${230+Math.floor(tw*20)},${230+Math.floor(tw*20)},245,${fa})`
        ctx.fill()
      })

      // Shooting stars
      for (let i = shooters.length - 1; i >= 0; i--) {
        const s = shooters[i]
        s.x += Math.cos(s.angle) * s.speed; s.y += Math.sin(s.angle) * s.speed
        s.life -= 0.018
        if (s.life <= 0) { shooters.splice(i, 1); continue }
        const tx = s.x - Math.cos(s.angle)*s.len, ty = s.y - Math.sin(s.angle)*s.len
        const grad = ctx.createLinearGradient(tx,ty,s.x,s.y)
        if (isLight) { grad.addColorStop(0,'rgba(200,100,30,0)'); grad.addColorStop(0.7,`rgba(220,110,30,${s.life*0.35})`); grad.addColorStop(1,`rgba(255,77,0,${s.life*0.7})`) }
        else { grad.addColorStop(0,'rgba(255,255,255,0)'); grad.addColorStop(0.7,`rgba(255,200,150,${s.life*0.5})`); grad.addColorStop(1,`rgba(255,255,255,${s.life*0.9})`) }
        ctx.beginPath(); ctx.moveTo(tx,ty); ctx.lineTo(s.x,s.y)
        ctx.strokeStyle = grad; ctx.lineWidth = 1.5; ctx.stroke()
      }

      // Update geo shapes
      geoEls.forEach((el, i) => {
        if (!geoShapes[i]) return
        const r = el.getBoundingClientRect()
        geoShapes[i].cx = r.left + r.width/2; geoShapes[i].cy = r.top + r.height/2
      })

      // Floating icons update
      iconObjs.forEach(obj => {
        obj.x += obj.vx; obj.y += obj.vy + Math.sin(t * obj.bobFreq + obj.bobOffset) * 0.28
        obj.rot += obj.rotSpeed
        const dx = obj.x - mouseX, dy = obj.y - mouseY
        const dist = Math.sqrt(dx*dx + dy*dy)
        if (dist < 120 && dist > 0) {
          const f = (120-dist)/120
          obj.x += (dx/dist)*f*1.6; obj.y += (dy/dist)*f*1.6
          obj.el.style.boxShadow = isLight ? `0 4px 20px ${obj.color}44` : `0 0 22px ${obj.color}55`
          obj.el.style.background = isLight ? 'rgba(255,248,240,0.88)' : 'rgba(3,3,10,0.55)'
        } else {
          obj.el.style.boxShadow = `0 0 10px ${obj.color}18`
          obj.el.style.background = isLight ? 'rgba(255,248,240,0.75)' : 'rgba(3,3,10,0.55)'
        }
        if (obj.x < -50) obj.x = window.innerWidth+30; if (obj.x > window.innerWidth+50) obj.x = -30
        if (obj.y < -50) obj.y = window.innerHeight+30; if (obj.y > window.innerHeight+50) obj.y = -30
        obj.cx = obj.x; obj.cy = obj.y
        obj.el.style.transform = `translate(${obj.x-20}px,${obj.y-20}px) rotate(${obj.rot}deg)`
      })

      // Constellation lines
      const allPts = [...geoShapes, ...iconObjs]
      for (let i = 0; i < allPts.length; i++) {
        for (let j = i+1; j < allPts.length; j++) {
          const dx = allPts[i].cx-allPts[j].cx, dy = allPts[i].cy-allPts[j].cy
          const dist = Math.sqrt(dx*dx+dy*dy)
          if (dist < 220) {
            const alpha = (1-dist/220)*(isLight?0.18:0.2)
            ctx.setLineDash([4,8]); ctx.beginPath()
            ctx.moveTo(allPts[i].cx,allPts[i].cy); ctx.lineTo(allPts[j].cx,allPts[j].cy)
            ctx.strokeStyle = isLight?`rgba(200,90,20,${alpha})`:`rgba(255,77,0,${alpha})`
            ctx.lineWidth = 0.8; ctx.stroke(); ctx.setLineDash([])
          }
        }
        if (mouseX > -999) {
          const dx = allPts[i].cx-mouseX, dy = allPts[i].cy-mouseY
          const dist = Math.sqrt(dx*dx+dy*dy)
          if (dist < 180) {
            const alpha = (1-dist/180)*(isLight?0.4:0.35)
            ctx.setLineDash([3,6]); ctx.beginPath()
            ctx.moveTo(mouseX,mouseY); ctx.lineTo(allPts[i].cx,allPts[i].cy)
            ctx.strokeStyle = isLight?`rgba(200,90,20,${alpha})`:`rgba(255,77,0,${alpha})`
            ctx.lineWidth = 0.8; ctx.stroke(); ctx.setLineDash([])
          }
          if (i < geoShapes.length) {
            if (dist < 120) geoShapes[i].el.classList.add('lit')
            else geoShapes[i].el.classList.remove('lit')
          }
        }
      }

      animId = requestAnimationFrame(draw)
    }
    animId = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(animId)
      cancelAnimationFrame(geoRafId)
      clearInterval(shootTimer)
      window.removeEventListener('resize', resize)
      document.removeEventListener('mousemove', onMove)
    }
  }, [])

  return (
    <>
      <canvas id="bg-canvas" ref={canvasRef} />
      <div className="dot-grid" />
      <div className="aurora" />
      <div className="shapes-container">
        {GEO_SHAPES.map((shape, i) => (
          <div key={i} className="geo-shape" style={shape.style}
            dangerouslySetInnerHTML={{ __html: shape.svg }} />
        ))}
      </div>
      <div
        id="floating-icons-layer"
        ref={containerRef}
        style={{ position:'fixed', inset:0, zIndex:1, pointerEvents:'none', overflow:'hidden' }}
      />
    </>
  )
}
