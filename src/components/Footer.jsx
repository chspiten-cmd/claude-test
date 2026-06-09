import React from 'react'

function Footer({ onNavClick }) {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <button className="footer__logo" onClick={() => onNavClick('home')}>
            <span className="footer__logo-icon">▶</span>
            <span>FreeMove</span>
          </button>
          <p className="footer__tagline">
            Train anytime, anywhere — for free.<br />
            <em>Tren når du vil, hvor du vil — gratis.</em>
          </p>
          <div className="footer__social">
            <a href="#" aria-label="Instagram" className="footer__social-link">📸</a>
            <a href="#" aria-label="YouTube" className="footer__social-link">▶</a>
            <a href="#" aria-label="Facebook" className="footer__social-link">👥</a>
          </div>
        </div>

        <div className="footer__links">
          <div className="footer__col">
            <h4>Platform</h4>
            <button onClick={() => onNavClick('home')}>Home</button>
            <button onClick={() => onNavClick('library')}>All Workouts</button>
            <a href="#faq">FAQ</a>
          </div>
          <div className="footer__col">
            <h4>Categories</h4>
            <button onClick={() => onNavClick('library')}>Yoga</button>
            <button onClick={() => onNavClick('library')}>HIIT</button>
            <button onClick={() => onNavClick('library')}>Strength</button>
            <button onClick={() => onNavClick('library')}>Dance</button>
          </div>
          <div className="footer__col">
            <h4>More</h4>
            <button onClick={() => onNavClick('library')}>Pilates</button>
            <button onClick={() => onNavClick('library')}>Meditation</button>
            <button onClick={() => onNavClick('library')}>Stretching</button>
            <button onClick={() => onNavClick('library')}>Cardio</button>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>© {year} FreeMove. All workouts are free forever.</p>
          <p className="footer__disclaimer">
            Video content embedded from YouTube. All rights belong to respective creators.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
