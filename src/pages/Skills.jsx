import { useScrollReveal, useSkillBars } from '../hooks/useScrollReveal'

const BARS = [
  { name:'React.js', pct:93 }, { name:'JavaScript', pct:88 }, { name:'HTML / CSS', pct:92 },
  { name:'Python', pct:82 },   { name:'C / C++', pct:85 },   { name:'Java', pct:78 },
  { name:'SQL', pct:80 },      { name:'TypeScript', pct:70 },
]
const BADGES = [
  { label:'⚛️ React.js', cls:'lg' }, { label:'🔄 Redux', cls:'lg' }, { label:'🟢 Node.js', cls:'lg' },
  { label:'🚂 Express.js', cls:'' }, { label:'🐍 Django', cls:'' }, { label:'💨 Tailwind CSS', cls:'lg' },
  { label:'🗄️ MySQL', cls:'' },     { label:'🍃 MongoDB', cls:'lg' }, { label:'🔥 Firebase', cls:'' },
  { label:'📦 AppWrite', cls:'' },  { label:'🔐 JWT Auth', cls:'' }, { label:'🐙 Git', cls:'sm' },
  { label:'🐱 GitHub', cls:'sm' },  { label:'💻 VS Code', cls:'sm' }, { label:'🤖 Python (ML)', cls:'' },
  { label:'✨ Generative AI', cls:'' }, { label:'🔌 REST APIs', cls:'sm' }, { label:'📊 Firestore', cls:'sm' },
]
const COURSES = ['Data Structures & Algorithms','Operating Systems','Database Management Systems','Computer Networks','Object-Oriented Programming','System Design','Discrete Mathematics']
const SOFT = ['Analytical Reasoning','Algorithmic Optimization','Agile Development','Research & Development','Systems Design Thinking','Technical Communication']

export default function Skills() {
  useScrollReveal()
  useSkillBars()

  return (
    <div className="page-content">
      <section className="section">
        <h2 className="section-title reveal">TECH_ARSENAL</h2>

        <div className="skills-grid">
          <div className="skills-left reveal">
            <h3>// LANGUAGES &amp; CORE</h3>
            {BARS.map(b => (
              <div key={b.name} className="skill-bar-row">
                <span className="skill-bar-name">{b.name}</span>
                <div className="skill-bar-track">
                  <div className="skill-bar-fill" data-pct={b.pct} />
                </div>
                <span className="skill-bar-pct">{b.pct}%</span>
              </div>
            ))}
          </div>

          <div className="skills-right reveal reveal-delay-2">
            <h3>// FRAMEWORKS &amp; TOOLS</h3>
            <div className="badge-cloud">
              {BADGES.map(b => (
                <span key={b.label} className={`skill-badge ${b.cls}`}>{b.label}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="coursework-strip reveal">
          <h3>// COURSEWORK</h3>
          <div className="coursework-pills">
            {COURSES.map(c => <span key={c} className="course-pill">{c}</span>)}
          </div>
        </div>

        <div className="reveal reveal-delay-1" style={{ marginTop:28 }}>
          <div style={{ fontFamily:'var(--font-head)', fontSize:'0.7rem', letterSpacing:'0.2em', color:'var(--gray3)', textTransform:'uppercase', marginBottom:14 }}>// CORE COMPETENCIES</div>
          <div className="badge-cloud">
            {SOFT.map(s => (
              <span key={s} className="skill-badge" style={{ borderColor:'rgba(255,77,0,0.25)', color:'var(--gray1)' }}>{s}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
