import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useTheme } from '../App'
import './Navbar.css'

const LINKS = [
  { to: '/',        label: 'Home' },
  { to: '/hotels',  label: 'Hotels' },
  { to: '/buses',   label: 'Buses' },
  { to: '/rentals', label: 'Rentals' },
  { to: '/about',   label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen]       = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { isDark, toggleTheme } = useTheme()
  const { pathname }          = useLocation()
  const menuRef               = useRef(null)

  /* scroll shadow */
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  /* close on route change */
  useEffect(() => setOpen(false), [pathname])

  /* close on outside click */
  useEffect(() => {
    const fn = e => { if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false) }
    document.addEventListener('mousedown', fn)
    return () => document.removeEventListener('mousedown', fn)
  }, [])

  /* lock body scroll */
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <header className={`nav ${scrolled ? 'nav--shadow' : ''}`}>
      <div className="nav__inner">

        {/* Logo */}
        <Link to="/" className="nav__logo">
          <span className="nav__logo-plane">✈️</span>
          Rent<span>Par</span>
        </Link>

        {/* Desktop links */}
        <nav className="nav__links">
          {LINKS.map(({ to, label }) => (
            <NavLink key={to} to={to} end={to === '/'}
              className={({ isActive }) => `nav__link ${isActive ? 'nav__link--active' : ''}`}>
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="nav__actions">
          <button className="nav__theme" onClick={toggleTheme}
            aria-label={isDark ? 'Light mode' : 'Dark mode'}>
            {isDark ? '☀️' : '🌙'}
          </button>
          <Link to="/booking" className="btn btn-primary btn-sm nav__cta">Book Now</Link>
          <button
            className={`nav__burger ${open ? 'nav__burger--open' : ''}`}
            onClick={() => setOpen(p => !p)}
            aria-expanded={open} aria-label="Toggle menu">
            <span/><span/><span/>
          </button>
        </div>
      </div>

      {/* Mobile overlay */}
      {open && <div className="nav__backdrop" onClick={() => setOpen(false)} />}

      {/* Mobile drawer */}
      <div ref={menuRef} className={`nav__drawer ${open ? 'nav__drawer--open' : ''}`}>
        {LINKS.map(({ to, label }) => (
          <NavLink key={to} to={to} end={to === '/'}
            className={({ isActive }) => `nav__drawer-link ${isActive ? 'nav__drawer-link--active' : ''}`}>
            {label}
          </NavLink>
        ))}
        <div className="nav__drawer-foot">
          <Link to="/booking" className="btn btn-primary btn-full">Book Now</Link>
        </div>
      </div>
    </header>
  )
}
