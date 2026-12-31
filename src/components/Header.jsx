import React, { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { SHOW_AGENTIC, SHOW_AI_VISIBILITY } from '../config'

const links = [
  ['Home', '/'],
  ['About', '/about'],
  ...(SHOW_AGENTIC ? [['Agentic Workflows', '/agentic']] : []),
  ...(SHOW_AI_VISIBILITY ? [['AI Visibility', '/ai-visibility']] : []),
]
export default function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const location = useLocation()
  useEffect(() => setOpen(false), [location])
  useEffect(() => {
    if (!open) return
    const close = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current.focus()
      }
    }
    document.addEventListener('keydown', close)
    return () => document.removeEventListener('keydown', close)
  }, [open])
  return (
    <header
      className="masthead"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <a className="skip" href="#main">
        Skip to content
      </a>
      <nav className="frame" aria-label="Main">
        <Link to="/" className="wordmark">
          <img src="/gridstream-logo-white.svg" alt="Gridstream" />
        </Link>
        <button
          ref={toggle}
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <div id="nav-links" onClick={() => setOpen(false)} className={open ? 'expanded' : ''}>
          {links.map(([name, to]) => (
            <NavLink key={to} to={to} end>
              {name}
            </NavLink>
          ))}
        </div>
        <Link to="/contact" className="contact-link">
          Contact us <ArrowUpRight size={17} />
        </Link>
      </nav>
    </header>
  )
}
