import React from 'react'
import { categories, difficulties, durations } from '../data/workouts.js'

function Filters({ filters, onFilterChange, resultCount }) {
  return (
    <div className="filters">
      <div className="filters__search-row">
        <div className="filters__search-wrap">
          <span className="filters__search-icon">🔍</span>
          <input
            type="text"
            className="filters__search"
            placeholder="Search workouts..."
            value={filters.search}
            onChange={(e) => onFilterChange('search', e.target.value)}
          />
          {filters.search && (
            <button className="filters__search-clear" onClick={() => onFilterChange('search', '')}>✕</button>
          )}
        </div>
        <span className="filters__count">{resultCount} workout{resultCount !== 1 ? 's' : ''}</span>
      </div>

      <div className="filters__row">
        <div className="filters__group">
          <label className="filters__label">Category</label>
          <div className="filters__pills">
            {categories.map(cat => (
              <button
                key={cat}
                className={`filters__pill${filters.category === cat ? ' active' : ''}`}
                onClick={() => onFilterChange('category', cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="filters__group filters__group--inline">
          <div className="filters__group">
            <label className="filters__label">Difficulty</label>
            <div className="filters__pills">
              {difficulties.map(diff => (
                <button
                  key={diff}
                  className={`filters__pill${filters.difficulty === diff ? ' active' : ''}`}
                  onClick={() => onFilterChange('difficulty', diff)}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>

          <div className="filters__group">
            <label className="filters__label">Duration</label>
            <div className="filters__pills">
              {durations.map(dur => (
                <button
                  key={dur.label}
                  className={`filters__pill${filters.duration === dur.label ? ' active' : ''}`}
                  onClick={() => onFilterChange('duration', dur.label)}
                >
                  {dur.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Filters
