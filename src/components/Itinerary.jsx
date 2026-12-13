import { useState } from 'react'
import './Itinerary.css'
import SydneyNotices, { GoldCoastNotices } from './SydneyNotices'
import { itineraryDays } from '../data/trip'

function Itinerary() {
  const [selected, setSelected] = useState(null)

  function selectDay(index) {
    setSelected(index)
    document.getElementById('itinerary-top')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const visibleDays = itineraryDays
    .map((day, index) => ({ day, index }))
    .filter(({ index }) => selected === null || index === selected)

  return (
    <div className="itinerary" id="itinerary-top">
      <div className="itinerary-header">
        <h2>Day-by-Day Itinerary</h2>
        <p className="itinerary-subtitle">Pick a day, or keep the full 11-day trip</p>
      </div>

      <nav className="day-jump" aria-label="Jump to a day">
        <button
          type="button"
          className={`day-chip ${selected === null ? 'active' : ''}`}
          aria-pressed={selected === null}
          aria-label="All days, full trip"
          onClick={() => selectDay(null)}
        >
          <span className="day-chip-kicker">All</span>
          <span className="day-chip-date">11 days</span>
        </button>
        {itineraryDays.map((day, index) => (
          <button
            key={day.date}
            type="button"
            className={`day-chip ${selected === index ? 'active' : ''}`}
            aria-pressed={selected === index}
            aria-label={`Day ${index + 1}, ${day.date}, ${day.title}`}
            onClick={() => selectDay(index)}
          >
            <span className="day-chip-kicker">Day {index + 1}</span>
            <span className="day-chip-date">{day.date.replace(' Dec', '')}</span>
            <span className="day-chip-title">{day.title}</span>
          </button>
        ))}
      </nav>

      {selected === null && <SydneyNotices />}
      {selected === null && <GoldCoastNotices />}

      <div className="timeline">
        {visibleDays.map(({ day, index }) => (
          <div key={day.date} className={`day-card ${day.special ? 'special' : ''} ${day.important ? 'important' : ''}`}>
            <div className="day-marker">
              <span className="day-number">Day {index + 1}</span>
            </div>
            <div className="day-content">
              <div className="day-header">
                <h3>{day.date}</h3>
                <h4>{day.title}</h4>
                <p className="location-badge">{day.location}</p>
              </div>
              {day.alerts?.map((alert) => (
                <p key={alert} className="day-alert">{alert}</p>
              ))}
              {day.schedule ? (
                <ol className="schedule">
                  {day.schedule.map((row) => (
                    <li key={`${row.time}-${row.text}`} className={row.warning ? 'warning' : ''}>
                      <span className="schedule-time">{row.time}</span>
                      <span className="schedule-text">{row.text}</span>
                    </li>
                  ))}
                </ol>
              ) : (
                <ul className="activities-list">
                  {day.activities.map((activity) => (
                    <li key={activity} className={activity.includes('⚠️') ? 'warning' : ''}>
                      {activity}
                    </li>
                  ))}
                </ul>
              )}
              {day.notes?.map((note) => (
                <p key={note} className="day-note">{note}</p>
              ))}
              {day.badges && (
                <div className="badge-row">
                  {day.badges.map((badge) => (
                    <span key={badge.label} className={`badge ${badge.type}`}>{badge.label}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Itinerary
