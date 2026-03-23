import { useScrollReveal } from '../hooks/useScrollReveal'

const locSvg = <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
const calSvg = <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>

export default function Education() {
  useScrollReveal()

  return (
    <div className="page-content">
      <section className="section">
        <h2 className="section-title reveal">EDUCATION.db</h2>

        <div className="edu-list">
          <div className="edu-card reveal">
            <div className="edu-icon">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#ff4d00" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
              </svg>
            </div>
            <div className="edu-details">
              <div className="edu-degree">B.Tech — Computer Science &amp; Engineering</div>
              <div className="edu-school">Lovely Professional University</div>
              <div className="edu-meta">
                <span style={{ display:'inline-flex', alignItems:'center', gap:4 }}>{locSvg} Punjab, India</span>
                <span style={{ display:'inline-flex', alignItems:'center', gap:4 }}>{calSvg} Aug 2023 — Present</span>
                <span className="tag tag-orange" style={{ fontSize:'0.65rem', padding:'2px 8px' }}>Currently Enrolled</span>
              </div>
            </div>
            <div className="edu-score">8.48<span style={{ fontSize:'0.9rem', color:'var(--gray2)' }}>/10</span></div>
          </div>

          <div className="edu-card reveal reveal-delay-1">
            <div className="edu-icon">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#9b5de5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5A2.5 2.5 0 016.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/>
              </svg>
            </div>
            <div className="edu-details">
              <div className="edu-degree">Intermediate — 12th Grade (PCM + CS)</div>
              <div className="edu-school">Swami Sant Dass Public School</div>
              <div className="edu-meta">
                <span style={{ display:'inline-flex', alignItems:'center', gap:4 }}>{locSvg} Phagwara, Punjab</span>
                <span style={{ display:'inline-flex', alignItems:'center', gap:4 }}>{calSvg} Apr 2021 — Mar 2023</span>
              </div>
            </div>
            <div className="edu-score">90<span style={{ fontSize:'0.9rem', color:'var(--gray2)' }}>%</span></div>
          </div>

          <div className="edu-card reveal reveal-delay-2">
            <div className="edu-icon">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#ff4d00" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/>
              </svg>
            </div>
            <div className="edu-details">
              <div className="edu-degree">Matriculation — 10th Grade</div>
              <div className="edu-school">Swami Sant Dass Public School</div>
              <div className="edu-meta">
                <span style={{ display:'inline-flex', alignItems:'center', gap:4 }}>{locSvg} Phagwara, Punjab</span>
                <span style={{ display:'inline-flex', alignItems:'center', gap:4 }}>{calSvg} Apr 2020 — Mar 2021</span>
              </div>
            </div>
            <div className="edu-score">94<span style={{ fontSize:'0.9rem', color:'var(--gray2)' }}>%</span></div>
          </div>
        </div>

        <div className="reveal reveal-delay-3" style={{ marginTop:60 }}>
          <div style={{ fontFamily:'var(--font-head)', fontSize:'0.7rem', letterSpacing:'0.2em', color:'var(--gray3)', textTransform:'uppercase', marginBottom:20 }}>// ACADEMIC HIGHLIGHTS</div>
          <div style={{ display:'flex', gap:16, flexWrap:'wrap' }}>
            {[['8.48','Current CGPA'],['2023','Enrollment Year'],['CSE','B.Tech Major'],['LPU','University']].map(([num, lbl]) => (
              <div key={lbl} className="stat-card" style={{ minWidth:200, flex:1 }}>
                <div className="stat-num">{num}</div>
                <div className="stat-label">{lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
