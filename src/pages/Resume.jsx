import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Resume() {
  useScrollReveal()

  return (
    <div className="page-content">
      <section className="section resume-container">
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:32, flexWrap:'wrap', gap:20 }}>
          <h2 className="section-title reveal" style={{ marginBottom:0 }}>CURRICULUM_VITAE</h2>
          <div className="resume-actions reveal">
            <a href="/assets/Gurnoor_CV.pdf" download className="btn btn-orange btn-sm">⬇ Download</a>
            <a href="/assets/Gurnoor_CV.pdf" target="_blank" rel="noopener" className="btn btn-violet btn-sm">↗ Open in Tab</a>
            <button onClick={() => window.print()} className="btn btn-orange btn-sm" style={{ background:'none' }}>🖨 Print</button>
          </div>
        </div>

        <div className="resume-frame-wrap reveal">
          <iframe
            src="/assets/Gurnoor_CV.pdf"
            title="Gurnoor Singh Resume"
          />
        </div>
      </section>
    </div>
  )
}
