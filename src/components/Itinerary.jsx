import './Itinerary.css'
import SydneyNotices from './SydneyNotices'
import { itineraryDays } from '../data/trip'

function Itinerary() {
  return (
    <div className="itinerary">
      <div className="itinerary-header">
        <h2>Day-by-Day Itinerary</h2>
        <p className="itinerary-subtitle">11 days exploring Australia's east coast</p>
      </div>

      <SydneyNotices />

      <div className="timeline">
        {itineraryDays.map((day, index) => (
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
