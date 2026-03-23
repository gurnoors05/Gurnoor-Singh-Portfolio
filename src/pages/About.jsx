import { useEffect } from 'react'
import { useScrollReveal, useCounters, useTerminalLines } from '../hooks/useScrollReveal'

export default function About() {
  useScrollReveal()
  useCounters()
  useTerminalLines()

  return (
    <div className="page-content">
      <section className="section">
        <h2 className="section-title reveal">ABOUT_ME.sh</h2>

        <div className="about-grid">
          <div className="about-bio reveal">
            <p>I'm a Computer Science Engineering student at Lovely Professional University, Punjab, pursuing B.Tech CSE with a CGPA of 8.48. I build production-grade full-stack applications using the MERN stack, integrate generative AI capabilities, and obsess over algorithmic efficiency through competitive programming.</p>
            <p>My recent work spans AI fashion design platforms, food delivery systems with secure JWT auth, and multilingual movie discovery engines — each one shipped with real performance metrics that demonstrate genuine engineering decisions.</p>
            <p>Outside of building, I contribute to open source (GSSoC 2025), solve DSA problems daily, and study systems design deeply. Every line of code I ship is intentional.</p>
          </div>

          <div className="terminal-panel reveal reveal-delay-2">
            <div className="terminal-bar">
              <span className="t-dot t-dot-r"/><span className="t-dot t-dot-y"/><span className="t-dot t-dot-g"/>
              <span style={{ marginLeft:8, color:'var(--gray2)', fontSize:'0.72rem' }}>bash — gurnoor@lpu</span>
            </div>
            <div className="terminal-body">
              <div className="t-line">
                <span className="t-prompt">gurnoor@lpu</span>
                <span style={{ color:'var(--gray2)' }}>:</span>
                <span style={{ color:'#9b5de5' }}>~</span>
                <span className="t-cmd">$ ./stats.sh</span>
              </div>
              <div className="t-line t-sep">──────────────────────────────────────</div>
              {[
                { key:'CGPA',        val: <span className="t-val t-orange" style={{color:'var(--orange)'}} data-count="8.48" data-decimals="2">0.00</span> , extra: <span className="t-val" style={{color:'var(--gray3)'}}> / 10</span> },
                { key:'LeetCode',    val: <span className="t-val" style={{color:'var(--white)'}}>500+ problems</span> },
                { key:'Projects',    val: <span className="t-val" style={{color:'var(--white)'}}>5+ shipped</span> },
                { key:'Certs',       val: <span className="t-val" style={{color:'var(--white)'}}>5+ verified</span> },
                { key:'Open Source', val: <span className="t-val" style={{color:'var(--white)'}}>GSSoC 2025</span> },
                { key:'Languages',   val: <span className="t-val" style={{color:'var(--white)'}}>6+ languages</span> },
              ].map((row, i) => (
                <div key={i} className="t-line t-reveal-line" style={{ opacity:0, transition:'opacity 0.4s,transform 0.4s', transform:'translateX(-8px)' }}>
                  <span className="t-key">{row.key}</span>
                  <span style={{ color:'var(--gray3)' }}>→</span>
                  {row.val}{row.extra}
                </div>
              ))}
              <div className="t-line t-sep">──────────────────────────────────────</div>
              <div className="t-line">
                <span className="t-prompt">gurnoor@lpu</span>
                <span style={{ color:'var(--gray2)' }}>:</span>
                <span style={{ color:'#9b5de5' }}>~</span>
                <span className="t-cmd">$ </span>
                <span className="t-cursor-blink">▋</span>
              </div>
            </div>
          </div>
        </div>

        <div className="about-stats">
          <div className="stat-card reveal reveal-delay-1">
            <div className="stat-num" data-count="8.48" data-decimals="2">0</div>
            <div className="stat-label">CGPA / 10.0</div>
          </div>
          <div className="stat-card reveal reveal-delay-2">
            <div className="stat-num">500<span style={{ color:'var(--gray2)', fontSize:'1.2rem' }}>+</span></div>
            <div className="stat-label">LeetCode Problems</div>
          </div>
          <div className="stat-card reveal reveal-delay-4">
            <div className="stat-num">4+</div>
            <div className="stat-label">Projects Shipped</div>
          </div>
          <div className="stat-card reveal reveal-delay-4">
            <div className="stat-num" style={{ fontSize:'1.4rem' }}>GSSoC</div>
            <div className="stat-label">Open Source</div>
          </div>
        </div>
      </section>
    </div>
  )
}
