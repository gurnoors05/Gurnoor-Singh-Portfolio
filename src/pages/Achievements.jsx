import { useScrollReveal } from '../hooks/useScrollReveal'

const ACHIEVEMENTS = [
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ff4d00" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
    title:'Competitive Programmer',
    desc:'500+ LeetCode problems solved with consistent focus on time and space complexity optimization. Core areas: Dynamic Programming, Graph Algorithms, Trees, Binary Search, and Sliding Window patterns.',
    date:'Jan 2026', tags:[{label:'LeetCode',cls:'tag-orange'},{label:'Ongoing',cls:'tag-orange'}],
    delay:''
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#9b5de5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 01-9 9"/></svg>,
    title:'Open Source Contributor',
    desc:'GSSoC 2025 — authored and merged multiple pull requests into real production codebases. Collaborated directly with maintainers on feature implementation, bug fixes, and code quality improvements.',
    date:'Aug 2025', tags:[{label:'GSSoC'},{label:'GitHub'}],
    delay:'reveal-delay-1'
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ff4d00" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 010-5H6"/><path d="M18 9h1.5a2.5 2.5 0 000-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0012 0V2z"/></svg>,
    title:'Technical Quiz Runner Up',
    desc:'Secured 2nd place out of 100+ participants in a comprehensive technical quiz covering DBMS, Operating Systems, and Data Structures — organized by the Synopsis Club at Lovely Professional University.',
    date:'Nov 2024', tags:[{label:'Synopsis Club'},{label:'LPU'}],
    delay:'reveal-delay-2'
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#9b5de5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/><line x1="2" y1="20" x2="22" y2="20"/></svg>,
    title:'CGPA Excellence',
    desc:"Maintaining a 8.48 CGPA in B.Tech CSE at Lovely Professional University while simultaneously building production projects, contributing to open source, and grinding competitive programming — consistently.",
    date:'Ongoing', tags:[{label:'LPU'},{label:'Academic'}],
    delay:'reveal-delay-3'
  },
]

export default function Achievements() {
  useScrollReveal()

  return (
    <div className="page-content">
      <section className="section">
        <h2 className="section-title reveal">UNLOCKED</h2>
        <div className="ach-list">
          {ACHIEVEMENTS.map(a => (
            <div key={a.title} className={`ach-card reveal ${a.delay}`}>
              <div className="ach-icon">{a.icon}</div>
              <div className="ach-content">
                <div className="ach-title">{a.title}</div>
                <p className="ach-desc">{a.desc}</p>
                <div className="ach-meta">
                  <span className="ach-date">{a.date}</span>
                  {a.tags.map(t => <span key={t.label} className={`tag ${t.cls||''}`}>{t.label}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
