import { useRef, useState } from 'react'
import './Itinerary.css'
import SydneyNotices, { GoldCoastNotices } from './SydneyNotices'
import { itineraryDays } from '../data/trip'

function Itinerary() {
  const [selected, setSelected] = useState(null)
  const scrollerRef = useRef(null)
  const chipRefs = useRef({})

  function selectDay(index) {
    setSelected(index)
    const chip = chipRefs.current[index ?? 'all']
    const scroller = scrollerRef.current
    if (chip && scroller) {
      scroller.scrollTo({
        left: chip.offsetLeft - (scroller.clientWidth - chip.offsetWidth) / 2,
        behavior: 'smooth'
      })
    }
    document.getElementById('itinerary-top')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const visibleDays = itineraryDays
    .map((day, index) => ({ day, index }))
    .filter(({ index }) => selected === null || index === selected)

  return (
    <div className="itinerary" id="itinerary-top">
      <div className="itinerary-header">
        <h2>Day-by-Day Itinerary</h2>
        <p className="itinerary-subtitle">11 days exploring Australia's east coast</p>
      </div>

      <nav className="day-jump" aria-label="Jump to a day" ref={scrollerRef}>
        <button
          type="button"
          ref={(node) => { chipRefs.current.all = node }}
          className={`day-chip ${selected === null ? 'active' : ''}`}
          aria-pressed={selected === null}
          onClick={() => selectDay(null)}
        >
          <span className="day-chip-date">All days</span>
          <span className="day-chip-title">Full trip</span>
        </button>
        {itineraryDays.map((day, index) => (
          <button
            key={day.date}
            type="button"
            ref={(node) => { chipRefs.current[index] = node }}
            className={`day-chip ${selected === index ? 'active' : ''}`}
            aria-pressed={selected === index}
            onClick={() => selectDay(index)}
          >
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
