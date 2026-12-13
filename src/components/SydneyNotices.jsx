import './SydneyNotices.css'
import { sydneyNotices } from '../data/trip'

function SydneyNotices() {
  return (
    <section className="watch-section" aria-label="Sydney booking facts">
      <h2>Sydney — three things to get right</h2>
      <p className="watch-intro">
        From the operator emails and the calendar. These are the facts that decide the Sydney days.
      </p>
      <div className="watch-grid">
        {sydneyNotices.map((notice) => (
          <article key={notice.title} className="watch-card">
            <h3>{notice.title}</h3>
            <p>{notice.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default SydneyNotices
