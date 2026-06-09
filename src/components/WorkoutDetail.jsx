import React, { useState } from 'react'

const difficultyColors = {
  Beginner: '#4CAF50',
  Intermediate: '#FF9800',
  Advanced: '#f44336',
}

const categoryIcons = {
  Yoga: '🧘',
  HIIT: '⚡',
  Strength: '💪',
  Cardio: '🏃',
  Pilates: '🌀',
  Stretching: '🤸',
  Dance: '💃',
  Meditation: '🧠',
}

function WorkoutDetail({ workout, onBack }) {
  const [videoLoaded, setVideoLoaded] = useState(false)
  const diffColor = difficultyColors[workout.difficulty] || '#999'
  const icon = categoryIcons[workout.category] || '▶'

  return (
    <section className="workout-detail">
      <div className="container">
        <button className="workout-detail__back" onClick={onBack}>
          ← Back to workouts
        </button>

        <div className="workout-detail__layout">
          <div className="workout-detail__video-col">
            <div className="workout-detail__video-wrap">
              {!videoLoaded ? (
                <div
                  className="workout-detail__video-placeholder"
                  style={{ background: `linear-gradient(135deg, ${workout.gradientFrom}, ${workout.gradientTo})` }}
                >
                  <button
                    className="workout-detail__play-big"
                    onClick={() => setVideoLoaded(true)}
                    aria-label="Play video"
                  >
                    <span>▶</span>
                  </button>
                  <div className="workout-detail__placeholder-text">
                    <p>{workout.title}</p>
                    <p className="workout-detail__placeholder-sub">Click to play</p>
                  </div>
                </div>
              ) : (
                <div className="workout-detail__video-embed">
                  <iframe
                    src={`https://www.youtube.com/embed/${workout.youtubeId}?autoplay=1&rel=0`}
                    title={workout.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              )}
            </div>

            <div className="workout-detail__description-card">
              <h2 className="workout-detail__desc-title">About this workout</h2>
              <p className="workout-detail__desc">{workout.description}</p>
            </div>
          </div>

          <div className="workout-detail__info-col">
            <div className="workout-detail__info-card">
              <div className="workout-detail__badges">
                <span
                  className="workout-detail__difficulty"
                  style={{ color: diffColor, background: diffColor + '15', border: `1px solid ${diffColor}40` }}
                >
                  {workout.difficulty}
                </span>
                <span className="workout-detail__category-badge">
                  {icon} {workout.category}
                </span>
              </div>

              <h1 className="workout-detail__title">{workout.title}</h1>
              <p className="workout-detail__trainer">with {workout.trainer}</p>

              <div className="workout-detail__stats">
                <div className="workout-detail__stat">
                  <span className="workout-detail__stat-icon">⏱</span>
                  <div>
                    <strong>{workout.duration} min</strong>
                    <span>Duration</span>
                  </div>
                </div>
                <div className="workout-detail__stat">
                  <span className="workout-detail__stat-icon">📊</span>
                  <div>
                    <strong>{workout.difficulty}</strong>
                    <span>Level</span>
                  </div>
                </div>
                <div className="workout-detail__stat">
                  <span className="workout-detail__stat-icon">🎯</span>
                  <div>
                    <strong>{workout.category}</strong>
                    <span>Type</span>
                  </div>
                </div>
              </div>

              <div className="workout-detail__section">
                <h3>Equipment needed</h3>
                <ul className="workout-detail__list">
                  {workout.equipment.map(eq => (
                    <li key={eq}>
                      <span className="workout-detail__check">✓</span>
                      {eq}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="workout-detail__section">
                <h3>Muscle groups</h3>
                <div className="workout-detail__muscles">
                  {workout.muscleGroups.map(m => (
                    <span key={m} className="workout-detail__muscle-tag">{m}</span>
                  ))}
                </div>
              </div>

              <button
                className="workout-detail__play-btn"
                onClick={() => setVideoLoaded(true)}
              >
                <span>▶</span> Start Workout
              </button>
            </div>

            <div className="workout-detail__free-notice">
              <span>🎉</span>
              <div>
                <strong>100% Free</strong>
                <p>No subscription needed. Train at your own pace.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WorkoutDetail
