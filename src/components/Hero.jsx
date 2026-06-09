import React from 'react'

function Hero({ onStartTraining }) {
  return (
    <section className="hero">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__orb hero__orb--1" />
        <div className="hero__orb hero__orb--2" />
        <div className="hero__orb hero__orb--3" />
      </div>
      <div className="container hero__content">
        <div className="hero__badge">100% Free · No Equipment Needed</div>
        <h1 className="hero__title">
          Train anytime,<br />
          <span className="hero__title-accent">anywhere</span> — for free
        </h1>
        <p className="hero__subtitle">
          Join thousands of people getting fit with our expert-led video workouts.
          Yoga, HIIT, Strength, Dance, and more — all free, all online.
        </p>
        <div className="hero__actions">
          <button className="hero__btn hero__btn--primary" onClick={onStartTraining}>
            Browse Workouts
            <span className="hero__btn-arrow">→</span>
          </button>
          <button className="hero__btn hero__btn--secondary" onClick={onStartTraining}>
            <span className="hero__btn-play">▶</span>
            Watch Now
          </button>
        </div>
        <div className="hero__stats">
          <div className="hero__stat">
            <strong>15+</strong>
            <span>Free workouts</span>
          </div>
          <div className="hero__stat-divider" aria-hidden="true" />
          <div className="hero__stat">
            <strong>8</strong>
            <span>Categories</span>
          </div>
          <div className="hero__stat-divider" aria-hidden="true" />
          <div className="hero__stat">
            <strong>0kr</strong>
            <span>Always free</span>
          </div>
        </div>
      </div>
      <div className="hero__scroll-hint" aria-hidden="true">
        <span>Scroll</span>
        <span className="hero__scroll-arrow">↓</span>
      </div>
    </section>
  )
}

export default Hero
