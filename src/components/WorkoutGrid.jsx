import React, { useState, useMemo } from 'react'
import { workouts, durations } from '../data/workouts.js'
import WorkoutCard from './WorkoutCard.jsx'
import Filters from './Filters.jsx'

function WorkoutGrid({ onSelectWorkout, isLibraryView, onViewAll }) {
  const [filters, setFilters] = useState({
    search: '',
    category: 'All',
    difficulty: 'All',
    duration: 'All',
  })

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  const filtered = useMemo(() => {
    let list = isLibraryView ? workouts : workouts.filter(w => w.featured)
    const { search, category, difficulty, duration } = filters

    if (search) {
      const q = search.toLowerCase()
      list = list.filter(w =>
        w.title.toLowerCase().includes(q) ||
        w.category.toLowerCase().includes(q) ||
        w.trainer.toLowerCase().includes(q)
      )
    }
    if (category !== 'All') list = list.filter(w => w.category === category)
    if (difficulty !== 'All') list = list.filter(w => w.difficulty === difficulty)
    if (duration !== 'All') {
      const range = durations.find(d => d.label === duration)
      if (range) list = list.filter(w => w.duration >= range.min && w.duration < range.max)
    }
    return list
  }, [filters, isLibraryView])

  return (
    <section className="workout-grid-section">
      <div className="container">
        {isLibraryView ? (
          <>
            <div className="workout-grid-section__header">
              <h2 className="section-title">All Workouts</h2>
              <p className="section-subtitle">Find the perfect workout for your goals and fitness level</p>
            </div>
            <Filters filters={filters} onFilterChange={handleFilterChange} resultCount={filtered.length} />
          </>
        ) : (
          <div className="workout-grid-section__header">
            <h2 className="section-title">Featured Workouts</h2>
            <p className="section-subtitle">Handpicked sessions to get you started</p>
          </div>
        )}

        {filtered.length === 0 ? (
          <div className="workout-grid-section__empty">
            <div className="workout-grid-section__empty-icon">🔍</div>
            <h3>No workouts found</h3>
            <p>Try adjusting your filters or search term</p>
            <button
              className="btn-reset"
              onClick={() => setFilters({ search: '', category: 'All', difficulty: 'All', duration: 'All' })}
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="workout-grid">
            {filtered.map(workout => (
              <WorkoutCard key={workout.id} workout={workout} onClick={onSelectWorkout} />
            ))}
          </div>
        )}

        {!isLibraryView && (
          <div className="workout-grid-section__view-all">
            <button className="btn-view-all" onClick={onViewAll}>
              View All Workouts →
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

export default WorkoutGrid
