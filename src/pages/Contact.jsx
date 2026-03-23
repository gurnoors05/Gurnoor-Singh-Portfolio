import { useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Contact() {
  useScrollReveal()
  const [formData, setFormData] = useState({ name:'', email:'', subject:'', message:'' })
  const [submitted, setSubmitted] = useState(false)
  const [lines, setLines] = useState([])

  const handleSubmit = e => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.message) return

    const msgs = [
      `<span style="color:var(--orange)">$</span> <span style="color:var(--gray1)">./send_message.sh</span>`,
      `<span style="color:var(--gray2)">&gt; Initializing connection...</span>`,
      `<span style="color:var(--gray2)">&gt; Sender identified: ${formData.name || 'Anonymous'}</span>`,
      `<span style="color:var(--gray2)">&gt; Connecting to singhgurnoor283@gmail.com...</span>`,
      `<span style="color:#28ca41">&gt; Packet transmitted successfully ✓</span>`,
      `<span style="color:#28ca41">&gt; Response ETA: &lt; 24 hours</span>`,
    ]

    setSubmitted(true)
    msgs.forEach((msg, i) => {
      setTimeout(() => {
        setLines(prev => [...prev, msg])
      }, i * 350)
    })
  }

  return (
    <div className="page-content">
      <section className="section">
        <h2 className="section-title reveal">OPEN_CHANNEL</h2>

        <div className="contact-grid">
          {/* Left */}
          <div className="contact-info reveal">
            {[
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff4d00" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>, label:'Email', value:'singhgurnoor283@gmail.com', href:'mailto:singhgurnoor283@gmail.com' },
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff4d00" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.69 13.6a19.79 19.79 0 01-3.07-8.67A2 2 0 013.6 3h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.91 10.6a16 16 0 006 6l.92-.92a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 18z"/></svg>, label:'Mobile', value:'+91 77400 46915', href:'tel:+917740046915' },
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#9b5de5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>, label:'LinkedIn', value:'linkedin.com/in/gurnoorsingh05', href:'https://linkedin.com/in/gurnoorsingh05', ext:true },
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#9b5de5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/></svg>, label:'GitHub', value:'github.com/gurnoors05', href:'https://github.com/gurnoors05', ext:true },
              { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff4d00" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>, label:'Location', value:'Punjab, India', href:null },
            ].map(item => (
              <div key={item.label} className="contact-item">
                <div className="contact-icon">{item.icon}</div>
                <div>
                  <div className="contact-label">{item.label}</div>
                  {item.href
                    ? <a href={item.href} {...(item.ext ? { target:'_blank', rel:'noopener' } : {})} className="contact-value">{item.value}</a>
                    : <div className="contact-value">{item.value}</div>
                  }
                </div>
              </div>
            ))}

            <div style={{ marginTop:8, padding:'20px 24px', background:'rgba(255,77,0,0.04)', border:'1px solid rgba(255,77,0,0.15)', borderLeft:'2px solid var(--orange)' }}>
              <div style={{ fontFamily:'var(--font-code)', fontSize:'0.68rem', color:'var(--orange)', letterSpacing:'0.1em', marginBottom:8 }}>STATUS</div>
              <div style={{ display:'flex', alignItems:'center', gap:8 }}>
                <span style={{ width:8, height:8, borderRadius:'50%', background:'#28ca41', boxShadow:'0 0 8px #28ca41', display:'inline-block', animation:'blink 1.5s ease-in-out infinite' }} />
                <span style={{ fontSize:'0.85rem', color:'var(--gray1)' }}>Open to opportunities</span>
              </div>
              <div style={{ fontFamily:'var(--font-code)', fontSize:'0.72rem', color:'var(--gray3)', marginTop:6 }}>Full-time · Internship · Freelance</div>
            </div>
          </div>

          {/* Terminal Form */}
          <div className="contact-terminal reveal reveal-delay-2">
            <div className="terminal-bar">
              <span className="t-dot t-dot-r"/><span className="t-dot t-dot-y"/><span className="t-dot t-dot-g"/>
              <span style={{ color:'var(--orange)' }}>gurnoor</span>
              <span style={{ color:'var(--gray3)' }}>@</span>
              <span style={{ color:'var(--gray2)' }}>portfolio</span>
              <span style={{ color:'var(--gray3)' }}>:~/contact$</span>
            </div>

            <form onSubmit={handleSubmit} className="terminal-form">
              <div style={{ fontFamily:'var(--font-code)', fontSize:'0.78rem', color:'var(--gray3)', marginBottom:8 }}>
                &gt; transmit_message --secure
              </div>
              {[
                { name:'name',    type:'text',  placeholder:'John Doe',                       label:'name'    },
                { name:'email',   type:'email', placeholder:'john@example.com',               label:'email'   },
                { name:'subject', type:'text',  placeholder:'Opportunity / Collaboration / Query', label:'subject' },
              ].map(f => (
                <div key={f.name} className="form-group">
                  <label className="form-label"><span>→</span> {f.label}</label>
                  <input type={f.type} name={f.name} className="form-input" placeholder={f.placeholder}
                    value={formData[f.name]} onChange={e => setFormData(p => ({ ...p, [f.name]: e.target.value }))} />
                </div>
              ))}
              <div className="form-group">
                <label className="form-label"><span>→</span> message</label>
                <textarea name="message" className="form-input" placeholder="Write your message here..." rows="4"
                  value={formData.message} onChange={e => setFormData(p => ({ ...p, message: e.target.value }))} />
              </div>
              <div className="form-submit">
                <button type="submit" className="btn btn-orange" disabled={submitted}>
                  &gt; ./send_message.sh
                </button>
              </div>
            </form>

            {lines.length > 0 && (
              <div className="terminal-output show" style={{ padding:'20px 24px', borderTop:'1px solid rgba(255,255,255,0.05)', fontSize:'0.78rem', lineHeight:2 }}>
                {lines.map((line, i) => (
                  <div key={i} dangerouslySetInnerHTML={{ __html: line }}
                    style={{ opacity:0, transition:'opacity 0.3s', animation:'fadeIn 0.3s forwards' }} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
      <style>{`.terminal-output div{animation:fadeIn 0.3s forwards}@keyframes fadeIn{from{opacity:0}to{opacity:1}}`}</style>
    </div>
  )
}
