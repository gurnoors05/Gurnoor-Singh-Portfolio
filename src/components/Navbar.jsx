import { useState, useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { useTheme } from '../hooks/useTheme'

const NAV_ITEMS = [
  { to: '/',               label: 'INIT'  },
  { to: '/about',          label: 'ABOUT' },
  { to: '/skills',         label: 'STACK' },
  { to: '/projects',       label: 'BUILD' },
  { to: '/education',      label: 'EDU'   },
  { to: '/certifications', label: 'CERTS' },
  { to: '/achievements',   label: 'WIN'   },
  { to: '/coding',         label: 'CODE'  },
  { to: '/resume',         label: 'CV'    },
  { to: '/contact',        label: 'PING'  },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const navRef = useRef(null)
  useTheme()

  // Close menu when clicking outside
  useEffect(() => {
    if (!open) return
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [open])

  return (
    <nav id="navbar" ref={navRef}>
      <div className="nav-logo">G<span>.</span>SINGH</div>

      <ul className={`nav-links${open ? ' open' : ''}`} id="nav-links">
        {NAV_ITEMS.map(item => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => isActive ? 'active' : ''}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>

      <button
        className="nav-menu-btn"
        onClick={() => setOpen(o => !o)}
        aria-label="Toggle navigation"
      >
        ☰ MENU
      </button>
    </nav>
  )
}
