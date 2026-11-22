import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/resume.js'
import { useActiveSection } from '../hooks/hooks.js'
import { CloseIcon, DownloadIcon, MenuIcon, MoonIcon, SunIcon } from './Icons.jsx'
import './Nav.css'

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]
const OBSERVED = ['top', ...LINKS.map((l) => l.id)]

export default function Nav({ theme, onToggleTheme }) {
  const active = useActiveSection(OBSERVED)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const progressRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${progress})`
      setScrolled(window.scrollY > 16)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth > 960 && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const isDark = theme === 'dark'

  return (
    <header className={`nav${scrolled || open ? ' nav--solid' : ''}`}>
      <div className="nav-progress" ref={progressRef} aria-hidden="true" />
      <nav className="nav-inner container" aria-label="Primary">
        <a href="#top" className="nav-logo" onClick={() => setOpen(false)}>
          <span className="nav-logo-mark">{profile.initials}</span>
          <span className="nav-logo-text">
            {profile.shortName}
            <span className="accent">.</span>
          </span>
        </a>

        <ul className="nav-links">
          {LINKS.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={active === link.id ? 'is-active' : undefined}
                aria-current={active === link.id ? 'true' : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Light theme' : 'Dark theme'}
          >
            {isDark ? <SunIcon size={18} /> : <MoonIcon size={18} />}
          </button>
          <a className="btn btn-outline btn-sm nav-resume" href={profile.resume} download>
            <DownloadIcon size={16} />
            Résumé
          </a>
          <button
            type="button"
            className="icon-btn nav-menu-btn"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </nav>

      <div id="mobile-menu" className={`mobile-menu${open ? ' is-open' : ''}`} hidden={!open}>
        <ul className="container">
          {LINKS.map((link, i) => (
            <li key={link.id} style={{ '--i': i }}>
              <a href={`#${link.id}`} onClick={() => setOpen(false)}>
                <span className="mobile-index">0{i + 1}</span>
                {link.label}
              </a>
            </li>
          ))}
          <li style={{ '--i': LINKS.length }}>
            <a className="btn btn-primary" href={profile.resume} download onClick={() => setOpen(false)}>
              <DownloadIcon size={18} />
              Download résumé
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
