import React, { useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import WorkoutGrid from './components/WorkoutGrid.jsx'
import WorkoutDetail from './components/WorkoutDetail.jsx'
import FAQ from './components/FAQ.jsx'
import Footer from './components/Footer.jsx'

function App() {
  const [selectedWorkout, setSelectedWorkout] = useState(null)
  const [currentView, setCurrentView] = useState('home') // 'home' | 'library' | 'detail'

  const handleSelectWorkout = (workout) => {
    setSelectedWorkout(workout)
    setCurrentView('detail')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleBack = () => {
    setSelectedWorkout(null)
    setCurrentView(currentView === 'detail' ? 'library' : 'home')
  }

  const handleNavClick = (view) => {
    setCurrentView(view)
    setSelectedWorkout(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="app">
      <Header currentView={currentView} onNavClick={handleNavClick} />
      <main>
        {currentView === 'detail' && selectedWorkout ? (
          <WorkoutDetail workout={selectedWorkout} onBack={handleBack} />
        ) : (
          <>
            {currentView === 'home' && (
              <Hero onStartTraining={() => handleNavClick('library')} />
            )}
            <WorkoutGrid
              onSelectWorkout={handleSelectWorkout}
              isLibraryView={currentView === 'library'}
              onViewAll={() => handleNavClick('library')}
            />
            {currentView === 'home' && <FAQ />}
          </>
        )}
      </main>
      <Footer onNavClick={handleNavClick} />
    </div>
  )
}

export default App
