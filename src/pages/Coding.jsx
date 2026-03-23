import { useEffect, useState } from 'react'
import { useScrollReveal } from '../hooks/useScrollReveal'

const CODING_STYLES = `
.cp-grid{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-bottom:40px}
.platform-hero{grid-column:1/-1;display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.platform-card{padding:28px 24px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.07);border-top:2px solid var(--orange);border-radius:2px;display:flex;flex-direction:column;gap:14px;transition:transform .3s ease,box-shadow .3s ease;position:relative;overflow:hidden;text-decoration:none}
.platform-card::before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,77,0,0.04) 0%,transparent 60%);opacity:0;transition:opacity .3s}
.platform-card:hover{transform:translateY(-4px);box-shadow:0 8px 40px rgba(255,77,0,0.12)}
.platform-card:hover::before{opacity:1}
.platform-card.violet{border-top-color:var(--violet)}.platform-card.violet:hover{box-shadow:0 8px 40px rgba(155,93,229,0.12)}
.platform-card.green{border-top-color:#2f8d46}.platform-card.green:hover{box-shadow:0 8px 40px rgba(47,141,70,0.12)}
.platform-card.brown{border-top-color:#b28766}.platform-card.brown:hover{box-shadow:0 8px 40px rgba(178,135,102,0.12)}
.pc-header{display:flex;align-items:center;gap:12px}
.pc-icon{width:40px;height:40px;border-radius:8px;display:flex;align-items:center;justify-content:center;background:rgba(255,77,0,0.08);border:1px solid rgba(255,77,0,0.18);flex-shrink:0}
.pc-icon.violet-bg{background:rgba(155,93,229,0.08);border-color:rgba(155,93,229,0.18)}
.pc-icon.green-bg{background:rgba(47,141,70,0.08);border-color:rgba(47,141,70,0.18)}
.pc-icon.brown-bg{background:rgba(178,135,102,0.08);border-color:rgba(178,135,102,0.18)}
.pc-name{font-family:var(--font-head);font-size:0.72rem;letter-spacing:0.14em;color:var(--gray2);text-transform:uppercase}
.pc-stat{font-family:var(--font-head);font-size:2.2rem;font-weight:800;color:var(--orange);line-height:1}
.pc-stat.violet{color:var(--violet)}.pc-stat.green{color:#2f8d46}.pc-stat.brown{color:#b28766}
.pc-label{font-family:var(--font-code);font-size:0.68rem;color:var(--gray3);letter-spacing:0.08em}
.pc-link{font-family:var(--font-code);font-size:0.68rem;color:var(--orange);letter-spacing:0.06em;display:inline-flex;align-items:center;gap:4px;margin-top:auto}
.pc-link.violet{color:var(--violet)}.pc-link.green{color:#2f8d46}.pc-link.brown{color:#b28766}
.lc-breakdown{grid-column:1/-1;padding:32px 36px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.07);border-radius:2px}
.lc-title{font-family:var(--font-head);font-size:0.75rem;letter-spacing:0.18em;color:var(--gray2);text-transform:uppercase;margin-bottom:28px;display:flex;align-items:center;gap:12px}
.lc-title::after{content:'';flex:1;height:1px;background:rgba(255,255,255,0.06)}
.lc-bars{display:flex;flex-direction:column;gap:18px}
.lc-row{display:grid;grid-template-columns:90px 1fr 60px;align-items:center;gap:16px}
.lc-difficulty{font-family:var(--font-code);font-size:0.75rem;font-weight:600;letter-spacing:0.06em}
.lc-difficulty.easy{color:#28ca41}.lc-difficulty.medium{color:#ffbd2e}.lc-difficulty.hard{color:#ff5f57}
.lc-track{height:8px;background:rgba(255,255,255,0.05);border-radius:4px;overflow:hidden}
.lc-fill{height:100%;border-radius:4px;width:0;transition:width 1.4s cubic-bezier(0.4,0,0.2,1)}
.lc-fill.easy{background:linear-gradient(90deg,#28ca41,#1a9e30);box-shadow:0 0 10px rgba(40,202,65,0.4)}
.lc-fill.medium{background:linear-gradient(90deg,#ffbd2e,#e0a020);box-shadow:0 0 10px rgba(255,189,46,0.4)}
.lc-fill.hard{background:linear-gradient(90deg,#ff5f57,#cc3030);box-shadow:0 0 10px rgba(255,95,87,0.35)}
.lc-count{font-family:var(--font-code);font-size:0.78rem;color:var(--gray1);text-align:right}
.lang-stats{padding:32px 36px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.07);border-radius:2px}
.lang-row{display:flex;align-items:center;gap:14px;margin-bottom:16px}
.lang-name{font-family:var(--font-code);font-size:0.75rem;color:var(--gray1);min-width:80px}
.lang-bar-track{flex:1;height:6px;background:rgba(255,255,255,0.05);border-radius:3px;overflow:hidden}
.lang-bar-fill{height:100%;width:0;border-radius:3px;background:linear-gradient(90deg,var(--orange),var(--violet));transition:width 1.3s cubic-bezier(0.4,0,0.2,1);box-shadow:0 0 8px rgba(255,77,0,0.35)}
.lang-pct{font-family:var(--font-code);font-size:0.68rem;color:var(--gray3);min-width:36px;text-align:right}
.cp-achievements{grid-column:1/-1}
.cp-ach-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.cp-ach-item{padding:20px 22px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);border-left:2px solid var(--orange);border-radius:2px;display:flex;gap:14px;align-items:center;transition:transform .25s ease,box-shadow .25s}
.cp-ach-item:hover{transform:translateX(4px);box-shadow:-3px 0 20px rgba(255,77,0,0.1)}
.cp-ach-item.violet{border-left-color:var(--violet)}.cp-ach-item.violet:hover{box-shadow:-3px 0 20px rgba(155,93,229,0.1)}
.cp-ach-icon{width:38px;height:38px;border-radius:8px;display:flex;align-items:center;justify-content:center;background:rgba(255,77,0,0.07);border:1px solid rgba(255,77,0,0.15);flex-shrink:0}
.cp-ach-icon.violet-bg{background:rgba(155,93,229,0.07);border-color:rgba(155,93,229,0.15)}
.cp-ach-val{font-family:var(--font-head);font-size:1.1rem;color:var(--orange);font-weight:700;line-height:1;margin-bottom:3px}
.cp-ach-val.violet{color:var(--violet)}
.cp-ach-lbl{font-family:var(--font-code);font-size:0.65rem;color:var(--gray3);letter-spacing:0.06em}
.github-section{grid-column:1/-1;padding:32px 36px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.07);border-radius:2px}
.gh-stats-row{display:flex;gap:16px;flex-wrap:wrap}
.gh-stat-img{border-radius:4px;overflow:hidden;flex:1;min-width:280px}
.gh-stat-img img{width:100%;opacity:0.9;border-radius:4px}
.activity-feed{display:flex;flex-direction:column;gap:12px}
.activity-item{display:flex;align-items:center;gap:16px;padding:14px 20px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.05);border-left:2px solid #28ca41;border-radius:4px;transition:transform .2s,box-shadow .2s;text-decoration:none}
.activity-item:hover{transform:translateX(4px);box-shadow:-2px 0 12px rgba(40,202,65,0.15);background:rgba(255,255,255,0.03)}
.ac-time{font-family:var(--font-code);font-size:0.75rem;color:var(--gray2);min-width:80px}
.ac-badge{font-family:var(--font-code);font-size:0.65rem;font-weight:700;color:#28ca41;background:rgba(40,202,65,0.12);padding:4px 8px;border-radius:4px;letter-spacing:0.1em}
.ac-lang{font-family:var(--font-code);font-size:0.7rem;color:var(--white);font-weight:600;min-width:40px;text-transform:capitalize}
.ac-title{font-family:var(--font-body);font-size:0.9rem;color:var(--gray1);flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.github-section{width:100%;max-width:100%;overflow-x:auto;}
.heatmap-section{padding:24px;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);border-radius:6px;overflow-x:auto;overflow-y:hidden;display:flex;flex-direction:column;gap:16px;max-width:100%;width:100%;}
.heatmap-stats{display:flex;gap:16px;font-family:var(--font-code);font-size:0.75rem;color:var(--gray1);flex-wrap:wrap;}
.heatmap-stats span{color:#28ca41;font-weight:700}
.heatmap-grid{display:inline-grid;width:max-content;grid-template-rows:repeat(7,12px);grid-auto-flow:column;grid-auto-columns:12px;gap:4px;padding-bottom:8px;min-width:100%;}
.activity-feed{display:inline-flex;gap:10px;overflow-x:auto;width:100%;}
.activity-item{min-width:300px;white-space:nowrap;}


@media(max-width:660px){
  .heatmap-grid{grid-template-rows:repeat(7,9px);grid-auto-columns:9px;gap:2px;min-width:min(100%, 680px)}
  .heatmap-section{padding:16px}
}

@media(max-width:480px){
  .heatmap-grid{grid-template-rows:repeat(7,8px);grid-auto-columns:8px;gap:2px;min-width:min(100%, 560px)}
}

.hm-cell{width:12px;height:12px;border-radius:2px;background:rgba(255,255,255,0.06);transition:transform .2s;cursor:crosshair;position:relative}
.hm-cell:hover{transform:scale(1.25);z-index:2}
.hm-cell.l1{background:rgba(40,202,65,0.3)}.hm-cell.l2{background:rgba(40,202,65,0.55)}.hm-cell.l3{background:rgba(40,202,65,0.8);box-shadow:0 0 6px rgba(40,202,65,0.3)}.hm-cell.l4{background:rgba(40,202,65,1);box-shadow:0 0 10px rgba(40,202,65,0.6)}
.hm-cell[data-title]::after{content:attr(data-title);position:absolute;bottom:100%;left:50%;transform:translateX(-50%) translateY(-6px);background:rgba(0,0,0,0.9);color:#fff;font-family:var(--font-code);font-size:0.65rem;padding:5px 10px;border-radius:4px;white-space:nowrap;opacity:0;visibility:hidden;transition:.2s;pointer-events:none;border:1px solid rgba(255,255,255,0.15);z-index:10}
.hm-cell[data-title]:hover::after{opacity:1;visibility:visible;transform:translateX(-50%) translateY(-4px)}
@media(max-width:900px){.platform-hero,.cp-ach-grid{grid-template-columns:1fr 1fr}.cp-grid{grid-template-columns:1fr}.gh-stats-row{flex-direction:column}}
@media(max-width:560px){.platform-hero{grid-template-columns:1fr}.cp-ach-grid{grid-template-columns:1fr}.lc-row{grid-template-columns:70px 1fr 48px}.activity-item{flex-wrap:wrap;gap:8px}.ac-title{min-width:100%}}
`

const DSA_TOPICS = [
  { val:'DP', lbl:'Dynamic Programming', cls:'', iconCls:'',
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ff4d00" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg> },
  { val:'Graphs', lbl:'BFS / DFS / Dijkstra', cls:'violet', iconCls:'violet-bg',
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9b5de5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="5" cy="12" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="19" cy="19" r="2"/><line x1="7" y1="11" x2="17" y2="6"/><line x1="7" y1="13" x2="17" y2="18"/></svg> },
  { val:'Trees', lbl:'BST / AVL / Segment', cls:'', iconCls:'',
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ff4d00" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="2" x2="12" y2="8"/><circle cx="12" cy="14" r="6"/><line x1="8" y1="18" x2="8" y2="22"/><line x1="16" y1="18" x2="16" y2="22"/></svg> },
  { val:'Sliding', lbl:'Window / Two Pointers', cls:'violet', iconCls:'violet-bg',
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9b5de5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/></svg> },
  { val:'Binary', lbl:'Search Patterns', cls:'', iconCls:'',
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ff4d00" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 002 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/></svg> },
  { val:'O(n)', lbl:'Time/Space Optimization', cls:'violet', iconCls:'violet-bg',
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9b5de5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg> },
]

export default function Coding() {
  useScrollReveal()
  const [lcData, setLcData] = useState(null)
  const [submissions, setSubmissions] = useState([])
  const [heatmap, setHeatmap] = useState({ cells:[], activeDays:'--', streak:'--' })
  const [easyPct, setEasyPct] = useState(88)
  const [medPct, setMedPct] = useState(68)
  const [hardPct, setHardPct] = useState(28)
  const [easyCnt, setEasyCnt] = useState('~220')
  const [medCnt, setMedCnt] = useState('~210')
  const [hardCnt, setHardCnt] = useState('~70')
  const [totalSolved, setTotalSolved] = useState('500+')

  useEffect(() => {
    const CACHE_KEY = 'leetcode_stats_gurnoor'
    const CACHE_TTL = 60 * 60 * 1000

    async function safeFetchJson(url) {
      const res = await fetch(url)
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`)
      }
      const text = await res.text()
      try {
        return JSON.parse(text)
      } catch (err) {
        throw new Error(`JSON parse error for ${url}: ${err.message}`)
      }
    }

    async function fetchData() {
      try {
        let data, acData, calData
        let staleBackup = null

        // 1-hour cache in localStorage so refresh happens minimally (persisted across reloads)
        const cached = localStorage.getItem(CACHE_KEY) || sessionStorage.getItem(CACHE_KEY)
        if (cached) {
          const parsed = JSON.parse(cached)
          staleBackup = parsed
          if (Date.now() - parsed.timestamp < CACHE_TTL) {
            data = parsed.data; acData = parsed.acData; calData = parsed.calData
          }
        }

        if (!data) {
          try {
            const [r1, r2, r3] = await Promise.all([
              safeFetchJson('https://alfa-leetcode-api.onrender.com/GurnoorSingh07/solved'),
              safeFetchJson('https://alfa-leetcode-api.onrender.com/GurnoorSingh07/acSubmission'),
              safeFetchJson('https://alfa-leetcode-api.onrender.com/GurnoorSingh07/calendar'),
            ])
            ;[data, acData, calData] = [r1, r2, r3]
            if (data?.solvedProblem) {
              const payload = JSON.stringify({ timestamp: Date.now(), data, acData, calData })
              try {
                localStorage.setItem(CACHE_KEY, payload)
              } catch (e) {
                sessionStorage.setItem(CACHE_KEY, payload)
              }
            }
          } catch (err) {
            console.warn('LeetCode API fetch failed, using stale cache if available', err.message)
            if (staleBackup) {
              data = staleBackup.data
              acData = staleBackup.acData
              calData = staleBackup.calData
            }
          }
        }

        if (data?.solvedProblem) {
          setTotalSolved(String(data.solvedProblem))
          setEasyCnt(String(data.easySolved))
          setMedCnt(String(data.mediumSolved))
          setHardCnt(String(data.hardSolved))
          setEasyPct(Math.round((data.easySolved / data.solvedProblem) * 100))
          setMedPct(Math.round((data.mediumSolved / data.solvedProblem) * 100))
          setHardPct(Math.round((data.hardSolved / data.solvedProblem) * 100))
        }

        if (acData?.submission?.length) {
          setSubmissions(acData.submission.slice(0, 5))
        }

        if (calData?.submissionCalendar) {
          const subs = JSON.parse(calData.submissionCalendar)
          const subMap = {}
          Object.keys(subs).forEach(ts => {
            const d = new Date(parseInt(ts) * 1000)
            const k = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`
            subMap[k] = (subMap[k] || 0) + subs[ts]
          })
          const today = new Date(); today.setHours(0,0,0,0)
          const startDate = new Date(today); startDate.setDate(today.getDate() - 364)
          const startDay = startDate.getDay()
          const cells = []
          for (let i = 0; i < startDay; i++) cells.push({ type:'empty' })
          for (let i = 0; i <= 364; i++) {
            const d = new Date(startDate); d.setDate(startDate.getDate() + i)
            const k = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`
            const cnt = subMap[k] || 0
            const lvl = cnt === 0 ? '' : cnt <= 2 ? 'l1' : cnt <= 4 ? 'l2' : cnt <= 6 ? 'l3' : 'l4'
            const fmt = d.toLocaleDateString('en-GB', { month:'short', day:'numeric', year:'numeric' })
            cells.push({ type:'cell', lvl, title: cnt === 0 ? `No submissions on ${fmt}` : `${cnt} submissions on ${fmt}` })
          }
          setHeatmap({ cells, activeDays: calData.totalActiveDays || '--', streak: calData.streak || '--' })
        }
      } catch(e) { console.error('LeetCode fetch failed', e) }
    }
    fetchData()
  }, [])

  // Animate lc bars when visible
  useEffect(() => {
    const fills = document.querySelectorAll('.lc-fill')
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.style.width = (e.target.dataset.pct || 0) + '%'; obs.unobserve(e.target) }
      })
    }, { threshold: 0.3 })
    fills.forEach(f => obs.observe(f))
    return () => obs.disconnect()
  }, [easyPct, medPct, hardPct])

  const extSvg = <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>

  return (
    <div className="page-content">
      <style>{CODING_STYLES}</style>
      <section className="section">
        <h2 className="section-title reveal">CODING_PROFILE.exe</h2>

        <div className="cp-grid">
          {/* Platform Cards */}
          <div className="platform-hero reveal">
            <a href="https://leetcode.com/GurnoorSingh07" target="_blank" rel="noopener" className="platform-card">
              <div className="pc-header">
                <div className="pc-icon"><svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M13.483 0a1.374 1.374 0 00-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 00-1.209 2.104 5.527 5.527 0 00.062 2.362 5.83 5.83 0 00.349 1.017 5.938 5.938 0 001.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 00-1.951-.003l-2.396 2.392a3.021 3.021 0 01-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.545 2.545 0 01.619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 00-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.68-1.154l2.857-3.06A1.374 1.374 0 0013.483 0z" fill="#ffa116"/></svg></div>
                <div className="pc-name">LeetCode</div>
              </div>
              <div className="pc-stat">{totalSolved}</div>
              <div className="pc-label">Problems Solved</div>
              <div className="pc-link">{extSvg} Visit Profile ↗</div>
            </a>

            <a href="https://github.com/gurnoors05" target="_blank" rel="noopener" className="platform-card violet">
              <div className="pc-header">
                <div className="pc-icon violet-bg"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#9b5de5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22"/></svg></div>
                <div className="pc-name">GitHub</div>
              </div>
              <div className="pc-stat violet">4+</div>
              <div className="pc-label">Projects Shipped</div>
              <div className="pc-link violet">{extSvg} github.com/gurnoors05 ↗</div>
            </a>

            <a href="https://linkedin.com/in/gurnoorsingh05" target="_blank" rel="noopener" className="platform-card violet">
              <div className="pc-header">
                <div className="pc-icon violet-bg"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#9b5de5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg></div>
                <div className="pc-name">LinkedIn</div>
              </div>
              <div className="pc-stat violet">8.48</div>
              <div className="pc-label">CGPA · LPU CSE</div>
              <div className="pc-link violet">{extSvg} gurnoorsingh05 ↗</div>
            </a>
          </div>

          {/* GFG + CodeChef */}
          <a href="http://geeksforgeeks.org/profile/singhgurc08y" target="_blank" rel="noopener" className="platform-card green">
            <div className="pc-header">
              <div className="pc-icon green-bg"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2f8d46" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg></div>
              <div className="pc-name">GeeksForGeeks</div>
            </div>
            <div className="pc-stat green">100+</div>
            <div className="pc-label">Problems Solved</div>
            <div className="pc-link green">{extSvg} View Profile ↗</div>
          </a>

          <a href="https://www.codechef.com/users/lush_eagle_68" target="_blank" rel="noopener" className="platform-card brown">
            <div className="pc-header">
              <div className="pc-icon brown-bg"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#b28766" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M6 13.5V21h12v-7.5M6 13.5C6 10 3 10 3 7s3-3 6-3 3 2 3 2M18 13.5c0-3.5 3-3.5 3-6.5s-3-3-6-3-3 2-3 2M9 6c0-3.5 3-3.5 3-3s3 .5 3 4M9 13v8M15 13v8"/></svg></div>
              <div className="pc-name">CodeChef</div>
            </div>
            <div className="pc-stat brown">2★</div>
            <div className="pc-label">Max Rating</div>
            <div className="pc-link brown">{extSvg} gurnoorsingh05 ↗</div>
          </a>

          {/* LeetCode breakdown */}
          <div className="lc-breakdown reveal">
            <div className="lc-title">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ff4d00" strokeWidth="2"><path d="M13.483 0a1.374 1.374 0 00-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 00-1.209 2.104 5.527 5.527 0 00.062 2.362 5.83 5.83 0 00.349 1.017 5.938 5.938 0 001.271 1.818l4.277 4.193c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 00-1.951-.003l-2.396 2.392a3.021 3.021 0 01-4.205.038l-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.545 2.545 0 01.619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 00-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.68-1.154l2.857-3.06A1.374 1.374 0 0013.483 0z" fill="#ffa116"/></svg>
              LeetCode Problem Breakdown — {totalSolved} Total
            </div>
            <div className="lc-bars">
              {[
                { cls:'easy',   pct:easyPct,  cnt:easyCnt  },
                { cls:'medium', pct:medPct,   cnt:medCnt   },
                { cls:'hard',   pct:hardPct,  cnt:hardCnt  },
              ].map(r => (
                <div key={r.cls} className="lc-row">
                  <div className={`lc-difficulty ${r.cls}`} style={{ textTransform:'capitalize' }}>{r.cls}</div>
                  <div className="lc-track"><div className={`lc-fill ${r.cls}`} data-pct={r.pct} /></div>
                  <div className="lc-count">{r.cnt}</div>
                </div>
              ))}
            </div>
          </div>

          {/* DSA Topics */}
          <div className="cp-achievements reveal">
            <div className="lc-title" style={{ marginBottom:20 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ff4d00" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              DSA Mastery Topics
            </div>
            <div className="cp-ach-grid">
              {DSA_TOPICS.map((t, i) => (
                <div key={t.val} className={`cp-ach-item ${t.cls} reveal${i>0?` reveal-delay-${Math.min(i,3)}`:''}`}>
                  <div className={`cp-ach-icon ${t.iconCls}`}>{t.icon}</div>
                  <div>
                    <div className={`cp-ach-val ${t.cls}`}>{t.val}</div>
                    <div className="cp-ach-lbl">{t.lbl}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Heatmap */}
          <div className="github-section reveal">
            <div className="lc-title" style={{ marginBottom:24 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#28ca41" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              Submission Heatmap
            </div>
            <div className="heatmap-section">
              <div className="heatmap-stats">
                <div>Total Active Days: <span>{heatmap.activeDays}</span></div>
                <div>Max Streak: <span>{heatmap.streak}</span></div>
              </div>
              <div className="heatmap-grid">
                {heatmap.cells.length === 0
                  ? <div style={{ fontFamily:'var(--font-code)', color:'var(--gray3)', fontSize:'0.8rem' }}>Loading calendar...</div>
                  : heatmap.cells.map((c, i) =>
                      c.type === 'empty'
                        ? <div key={i} style={{ visibility:'hidden' }} />
                        : <div key={i} className={`hm-cell ${c.lvl}`} data-title={c.title} />
                    )
                }
              </div>
            </div>
          </div>

          {/* Recent Submissions */}
          <div className="github-section reveal" style={{ marginTop:0 }}>
            <div className="lc-title" style={{ marginBottom:24 }}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#28ca41" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
              Recent Submissions
            </div>
            <div className="activity-feed">
              {submissions.length === 0
                ? <div style={{ color:'var(--gray3)', fontFamily:'var(--font-code)', fontSize:'0.8rem' }}>Fetching recent activity...</div>
                : submissions.map((s, i) => {
                    const d = new Date(parseInt(s.timestamp)*1000)
                    const dateStr = d.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'2-digit'}).replace(/ /g,'.')
                    return (
                      <a key={i} href={`https://leetcode.com/problems/${s.titleSlug}/`} target="_blank" rel="noopener" className="activity-item">
                        <span className="ac-time">{dateStr}</span>
                        <span className="ac-badge">AC</span>
                        <span className="ac-lang">{s.lang}</span>
                        <span className="ac-title">{s.title}</span>
                      </a>
                    )
                  })
              }
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
