import { useState } from 'react'
import './App.css'
import Overview from './components/Overview'
import Itinerary from './components/Itinerary'
import Bookings from './components/Bookings'
import Budget from './components/Budget'
import Checklist from './components/Checklist'

function App() {
  const [activeSection, setActiveSection] = useState('overview')

  const sections = [
    { id: 'overview', label: 'Overview', icon: '🏖️' },
    { id: 'itinerary', label: 'Itinerary', icon: '📅' },
    { id: 'bookings', label: 'Bookings', icon: '✓' },
    { id: 'budget', label: 'Budget', icon: '💰' },
    { id: 'checklist', label: 'Checklist', icon: '📋' }
  ]

  const renderSection = () => {
    switch(activeSection) {
      case 'overview':
        return <Overview />
      case 'itinerary':
        return <Itinerary />
      case 'bookings':
        return <Bookings />
      case 'budget':
        return <Budget />
      case 'checklist':
        return <Checklist />
      default:
        return <Overview />
    }
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1 className="title">Coastlines & Christmas Lights</h1>
          <p className="subtitle">A Christmas family adventure across Australia's east coast</p>
        </div>
      </header>

      <nav className="navigation">
        <div className="nav-wrapper">
          {sections.map(section => (
            <button
              key={section.id}
              className={`nav-button ${activeSection === section.id ? 'active' : ''}`}
              onClick={() => setActiveSection(section.id)}
            >
              <span className="nav-icon">{section.icon}</span>
              <span className="nav-label">{section.label}</span>
            </button>
          ))}
        </div>
      </nav>

      <main className="main-content">
        {renderSection()}
      </main>

      <footer className="footer">
        <p>19–29 December 2026 • 4 Adults • Avalon to Gold Coast & Return</p>
      </footer>
    </div>
  )
}

export default App
