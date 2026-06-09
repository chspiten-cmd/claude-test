import React from 'react'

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

function WorkoutCard({ workout, onClick }) {
  const diffColor = difficultyColors[workout.difficulty] || '#999'
  const icon = categoryIcons[workout.category] || '▶'

  return (
    <article className="workout-card" onClick={() => onClick(workout)} role="button" tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick(workout)}>
      <div
        className="workout-card__thumbnail"
        style={{ background: `linear-gradient(135deg, ${workout.gradientFrom}, ${workout.gradientTo})` }}
        aria-hidden="true"
      >
        <div className="workout-card__play-btn">
          <span>▶</span>
        </div>
        <div className="workout-card__category-badge">
          <span>{icon}</span>
          {workout.category}
        </div>
        {workout.featured && (
          <div className="workout-card__featured-badge">Featured</div>
        )}
      </div>

      <div className="workout-card__body">
        <div className="workout-card__meta">
          <span
            className="workout-card__difficulty"
            style={{ color: diffColor, borderColor: diffColor + '33', background: diffColor + '11' }}
          >
            {workout.difficulty}
          </span>
          <span className="workout-card__duration">
            <span className="workout-card__duration-icon">⏱</span>
            {workout.duration} min
          </span>
        </div>

        <h3 className="workout-card__title">{workout.title}</h3>
        <p className="workout-card__trainer">with {workout.trainer}</p>

        <div className="workout-card__footer">
          <div className="workout-card__muscles">
            {workout.muscleGroups.slice(0, 2).map(m => (
              <span key={m} className="workout-card__muscle-tag">{m}</span>
            ))}
            {workout.muscleGroups.length > 2 && (
              <span className="workout-card__muscle-tag">+{workout.muscleGroups.length - 2}</span>
            )}
          </div>
          <button className="workout-card__cta" onClick={(e) => { e.stopPropagation(); onClick(workout) }}>
            Play →
          </button>
        </div>
      </div>
    </article>
  )
}

export default WorkoutCard
