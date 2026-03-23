import { useScrollReveal } from '../hooks/useScrollReveal'

const CERTS = [
  { num: '01', title: 'MERN Full Stack Development Certificate', issuer: 'Gokboru Tech Pvt. Limited', date: 'Jul 2025', link: 'https://drive.google.com/file/d/1gj0aMU61b3PeIhU_Q47Z0rAvhk0VKw0p/view' },
  { num: '02', title: 'Data Analytics with Python', issuer: 'NPTEL — IIT', date: 'Apr 2025', link: 'https://archive.nptel.ac.in/noc/Ecertificate/?q=NPTEL25CS17S114750012404292346' },
  { num: '03', title: 'Network Architecture & TCP/IP', issuer: 'University of Colorado Systems', date: 'Dec 2025', link: 'https://coursera.org/share/e489e404a3e836a06f24ce889726ff0d' },
  { num: '04', title: 'Build Generative AI Apps & Solutions with No-Code Tools', issuer: 'Infosys', date: 'Aug 2025', link: '#' },
  { num: '05', title: 'Digital Systems: From Logic Gates to Processors & Logic Gates', issuer: 'Universitat Autònoma de Barcelona', date: 'Sep 2024', link: 'https://coursera.org/share/6639b8281ab72b96aa07d2d96b6c02f4' },
  { num: '06', title: 'Packet Switching Networks and Algorithms', issuer: 'University of Colorado System', date: 'Nov 2024', link: 'https://coursera.org/share/1ca5269a8ba4ce0b9012062a77656373' },
  { num: '07', title: 'Fundamentals of Network Communication', issuer: 'University of Colorado System', date: 'Nov 2024', link: 'https://coursera.org/share/e489e404a3e836a06f24ce889726ff0d' },
]

export default function Certifications() {
  useScrollReveal()

  return (
    <div className="page-content">
      <section className="section">
        <h2 className="section-title reveal">VERIFIED_CREDENTIALS</h2>
        <p className="reveal" style={{ fontFamily: 'var(--font-code)', fontSize: '0.8rem', color: 'var(--gray3)', marginBottom: 48, marginTop: -32 }}>
          // hover cards to verify — flip for certificate links
        </p>

        <div className="certs-grid">
          {CERTS.map((c, i) => (
            <div key={c.num} className={`cert-card-wrap reveal${i > 0 ? ` reveal-delay-${Math.min(i, 4)}` : ''}`}>
              <div className="cert-card">
                <div className="cert-front">
                  <span className="cert-num">{c.num}</span>
                  <div className="cert-title">{c.title}</div>
                  <div className="cert-issuer">{c.issuer}</div>
                  <div className="cert-date">{c.date}</div>
                </div>
                <div className="cert-back">
                  <div className="cert-back-title">{c.title}</div>
                  <div style={{ textAlign: 'center', fontFamily: 'var(--font-code)', fontSize: '0.7rem', color: 'var(--gray2)' }}>{c.issuer} · {c.date}</div>
                  <a href={c.link} target="_blank" rel="noopener" className="btn btn-orange btn-sm">&gt; View Certificate</a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal reveal-delay-3" style={{ marginTop: 60, padding: '28px 32px', background: 'rgba(255,77,0,0.03)', border: '1px solid rgba(255,77,0,0.1)', borderLeft: '3px solid var(--orange)' }}>
          <div style={{ fontFamily: 'var(--font-code)', fontSize: '0.78rem', color: 'var(--gray2)', lineHeight: 1.8 }}>
            <span style={{ color: 'var(--orange)' }}>gurnoor@lpu</span><span style={{ color: 'var(--gray3)' }}>:~/certs$</span>
            <span style={{ color: 'var(--gray1)' }}> ls -la | grep verified</span><br />
            <span style={{ color: '#28ca41' }}>✓</span> <span style={{ color: 'var(--gray1)' }}>All 7 certificates are industry-verified and accessible via issuer platforms.</span>
          </div>
        </div>
      </section>
    </div>
  )
}
