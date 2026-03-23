import { useScrollReveal } from '../hooks/useScrollReveal'

const PROJECTS = [
  {
    title:'VASTRA AI', badge:'LIVE', badgeCls:'badge-orange', period:"Sept '25 — Oct '25",
    tagline:'AI Fashion Design Platform', pv:'pv-1',
    img:'/assets/project-vastra.png',
    bullets:['Built an AI-powered fashion design platform integrating Google Generative AI for real-time outfit visualization — reducing design iteration time by ~85–90%.','Engineered a full-stack MERN architecture with AppWrite BaaS, Firestore, and secure OAuth; implemented location-based store discovery with proximity filtering.','Deployed ML recommendation engine that personalizes style suggestions based on user behavior, body type, and regional fashion trends.'],
    metrics:['~85–90% Faster Design Viz','ML Recommendations','Location-based Discovery'],
    tags:[{label:'React',cls:'tag-orange'},{label:'Node.js',cls:'tag-orange'},{label:'Python (ML)',cls:'tag-orange'},{label:'Firestore',cls:'tag-orange'},{label:'AppWrite',cls:'tag-orange'},{label:'Generative AI',cls:'tag-orange'}],
    btnCls:'btn-orange', delay:'',
    projectUrl:'https://github.com/gurnoors05/Vastra-AI-Weaving-Ideas-into-Reality'
  },
  {
    title:'SWIFTBITE', badge:'SHIPPED', badgeCls:'badge-violet', period:"Jul '25 — Aug '25",
    tagline:'Full-Stack Food Delivery App', pv:'pv-2',
    img:'/assets/project-swiftbite.png',
    bullets:['Architected a full-stack food delivery platform with React + Redux state management, achieving 30% improvement in state synchronization across complex cart and order flows.','Implemented enterprise-grade JWT authentication with refresh token rotation, bcrypt password hashing, and HTTP-only cookie storage — 100% session security compliance.','Optimized MySQL schema with composite indexes and query caching, yielding a 25% reduction in average query execution time on high-traffic endpoints.'],
    metrics:['30% Better State Sync','100% Session Security','25% Faster Queries'],
    tags:[{label:'React.js'},{label:'Redux'},{label:'Node.js'},{label:'Express'},{label:'MySQL'},{label:'JWT'},{label:'Tailwind'}],
    btnCls:'btn-violet', delay:'reveal-delay-1',
    projectUrl:'https://github.com/gurnoors05/Food-delivery-App-with-basic-Features--React'
  },
  {
    title:'GEMFLIX', badge:'DEPLOYED', badgeCls:'badge-orange', period:"May '25 — Jun '25",
    tagline:'AI-Powered Movie Discovery Engine', pv:'pv-3',
    img:'/assets/project-gemflix.png',
    bullets:['Built an intelligent movie discovery platform powered by Google Gemini API, implementing smart caching via Firebase that reduced redundant API calls by 65–70%.','Integrated multilingual support for 8+ languages and a full WCAG 2.1 AA accessibility overhaul — doubling the reachable user base across demographics.','Engineered Redux-based state architecture with normalized store design and memoized selectors, cutting re-render cycles by 40% on data-heavy browse views.'],
    metrics:['65–70% Fewer API Calls','2× Accessibility','Multilingual (8+ langs)'],
    tags:[{label:'React',cls:'tag-orange'},{label:'Redux',cls:'tag-orange'},{label:'Tailwind',cls:'tag-orange'},{label:'Firebase',cls:'tag-orange'},{label:'Google Generative AI',cls:'tag-orange'}],
    btnCls:'btn-orange', delay:'reveal-delay-2',
    projectUrl:'https://github.com/gurnoors05/GemFlix'
  },
  {
    title:'AGRI NMT', badge:'SHIPPED', badgeCls:'badge-violet', period:"Nov '25 — Dec '25",
    tagline:'Domain-Specific Translation System (English → Hindi)', pv:'pv-2',
    img:'/assets/project-agrinmt.png',
    bullets:['Developed a domain-specific NMT system for English–Hindi agricultural advisory translation with an encoder-decoder architecture, resulting in ~25–30% relative improvement in BLEU score.','Fine-tuned a pre-trained MarianMT model on general, agricultural, and carefully constructed datasets, leading to ~35% relative improvement in domain terminology accuracy.','Implemented a hybrid FastAPI + React translation pipeline with rule-based post-correction, reducing critical semantic errors by ~30–35%.'],
    metrics:['~25–30% BLEU Improvement','~35% Terminology Accuracy','~30–35% Fewer Semantic Errors'],
    tags:[{label:'Transformer'},{label:'MarianMT'},{label:'FastAPI'},{label:'React'},{label:'Tailwind CSS'}],
    btnCls:'btn-violet', delay:'reveal-delay-3',
    projectUrl:'https://github.com/gurnoors05/agri-nmt-translation-system'
  },
]

const SCREENSHOT_STYLES = `
  .project-screenshot-wrap {
    position: relative;
    flex-shrink: 0;
    width: clamp(280px, 40%, 480px);
    border-radius: 6px;
    overflow: hidden;
    border: 1px solid rgba(255,77,0,0.18);
    box-shadow:
      0 0 0 1px rgba(255,77,0,0.08),
      0 8px 40px rgba(0,0,0,0.45),
      0 0 60px rgba(255,77,0,0.06);
    transition: transform 0.35s cubic-bezier(0.4,0,0.2,1), box-shadow 0.35s;
    align-self: flex-start;
    margin-top: 6px;
    background: #08080f;
  }
  .project-card:hover .project-screenshot-wrap {
    transform: translateY(-4px) scale(1.015);
    box-shadow:
      0 0 0 1px rgba(255,77,0,0.22),
      0 16px 56px rgba(0,0,0,0.55),
      0 0 80px rgba(255,77,0,0.12);
  }
  .project-screenshot-wrap::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      160deg,
      rgba(255,77,0,0.08) 0%,
      transparent 40%,
      transparent 60%,
      rgba(0,0,0,0.35) 100%
    );
    z-index: 1;
    pointer-events: none;
    transition: opacity 0.35s;
  }
  .project-card:hover .project-screenshot-wrap::before {
    opacity: 0.6;
  }
  /* Corner bracket decorations */
  .project-screenshot-wrap::after {
    content: '';
    position: absolute;
    top: 0; left: 0;
    width: 20px; height: 20px;
    border-top: 2px solid var(--orange);
    border-left: 2px solid var(--orange);
    z-index: 2;
    pointer-events: none;
  }
  .screenshot-corner-br {
    position: absolute;
    bottom: 0; right: 0;
    width: 20px; height: 20px;
    border-bottom: 2px solid var(--orange);
    border-right: 2px solid var(--orange);
    z-index: 2;
    pointer-events: none;
  }
  .project-screenshot-wrap img {
    display: block;
    width: 100%;
    object-fit: contain;
    object-position: top center;
    filter: brightness(0.88) saturate(0.92);
    transition: filter 0.35s;
  }
  .project-card:hover .project-screenshot-wrap img {
    filter: brightness(1) saturate(1.05);
  }
  /* Browser chrome bar at top */
  .screenshot-bar {
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 7px 10px;
    background: rgba(10,10,18,0.92);
    border-bottom: 1px solid rgba(255,255,255,0.07);
    position: relative;
    z-index: 3;
  }
  .sc-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
  }
  .sc-dot.r { background: #ff5f57; }
  .sc-dot.y { background: #ffbd2e; }
  .sc-dot.g { background: #28ca41; }
  .sc-url {
    flex: 1;
    font-family: var(--font-code);
    font-size: 0.58rem;
    color: var(--gray3);
    letter-spacing: 0.04em;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    margin-left: 6px;
  }
  @media (max-width: 900px) {
    .project-screenshot-wrap {
      width: 100%;
      max-width: 100%;
    }
  }
`

const PROJECT_URLS = {
  'VASTRA AI':  'vastra-ai.vercel.app',
  'SWIFTBITE':  'food-delivery-app.vercel.app',
  'GEMFLIX':    'gemflix.vercel.app',
  'AGRI NMT':   'agri-nmt.vercel.app',
}

export default function Projects() {
  useScrollReveal()

  return (
    <div className="page-content">
      <style>{SCREENSHOT_STYLES}</style>
      <section className="section">
        <h2 className="section-title reveal">SHIPPED_WORK</h2>
        <div className="projects-list">
          {PROJECTS.map(p => (
            <div
              key={p.title}
              className={`project-card reveal ${p.delay}`}
              onClick={() => window.open(p.projectUrl || 'https://github.com/gurnoors05', '_blank')}
              style={{ cursor: 'pointer' }}
            >
              {/* LEFT: project info — unchanged */}
              <div className="project-info">
                <div className="project-header">
                  <span className="project-title">{p.title}</span>
                  <span className={`status-badge ${p.badgeCls}`}>{p.badge}</span>
                  <span className="project-period">{p.period}</span>
                </div>
                <p className="project-tagline">{p.tagline}</p>
                <ul className="project-highlights">
                  {p.bullets.map((b,i) => <li key={i}>{b}</li>)}
                </ul>
                <div className="project-metrics">
                  {p.metrics.map(m => <span key={m} className="metric-badge">{m}</span>)}
                </div>
                <div className="project-tech">
                  <span>STACK:</span>
                  {p.tags.map(t => <span key={t.label} className={`tag ${t.cls||''}`}>{t.label}</span>)}
                </div>
                <div style={{ marginTop:8 }}>
                  <a
                    href={p.projectUrl || 'https://github.com/gurnoors05'}
                    target="_blank"
                    rel="noopener"
                    className={`btn ${p.btnCls} btn-sm`}
                    onClick={e => e.stopPropagation()}
                  >
                    &gt; View on GitHub
                  </a>
                </div>
              </div>

              {/* RIGHT: real screenshot replacing the abstract gradient block */}
              <div className="project-screenshot-wrap">
                <div className="screenshot-bar">
                  <span className="sc-dot r"/><span className="sc-dot y"/><span className="sc-dot g"/>
                  <span className="sc-url">{PROJECT_URLS[p.title]}</span>
                </div>
                <img
                  src={p.img}
                  alt={`${p.title} screenshot`}
                  loading="lazy"
                />
                <span className="screenshot-corner-br" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
