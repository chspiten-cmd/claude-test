import React, { useState, useEffect } from 'react'

function Header({ currentView, onNavClick }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`header${scrolled ? ' header--scrolled' : ''}`}>
      <div className="container header__inner">
        <button className="header__logo" onClick={() => onNavClick('home')}>
          <span className="header__logo-icon">▶</span>
          <span className="header__logo-text">FreeMove</span>
        </button>

        <nav className={`header__nav${menuOpen ? ' header__nav--open' : ''}`}>
          <button
            className={`header__nav-link${currentView === 'home' ? ' active' : ''}`}
            onClick={() => { onNavClick('home'); setMenuOpen(false) }}
          >
            Home
          </button>
          <button
            className={`header__nav-link${currentView === 'library' ? ' active' : ''}`}
            onClick={() => { onNavClick('library'); setMenuOpen(false) }}
          >
            Workouts
          </button>
          <button
            className="header__cta"
            onClick={() => { onNavClick('library'); setMenuOpen(false) }}
          >
            Start Training
          </button>
        </nav>

        <button
          className={`header__hamburger${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}

export default Header
