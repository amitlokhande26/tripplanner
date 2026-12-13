import './SydneyNotices.css'
import { sydneyNotices, goldCoastNotices } from '../data/trip'

function WatchNotices({ title, intro, notices, label }) {
  return (
    <section className="watch-section" aria-label={label}>
      <h2>{title}</h2>
      <p className="watch-intro">{intro}</p>
      <div className="watch-grid">
        {notices.map((notice) => (
          <article key={notice.title} className="watch-card">
            <h3>{notice.title}</h3>
            <p>{notice.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function SydneyNotices() {
  return (
    <WatchNotices
      title="Sydney — what to get right"
      intro="From the operator emails and the calendar. These are the facts that decide the Sydney days."
      notices={sydneyNotices}
      label="Sydney booking facts"
    />
  )
}

export function GoldCoastNotices() {
  return (
    <WatchNotices
      title="Gold Coast — what to get right"
      intro="Queensland is one hour behind Hobart in December. The times below are Gold Coast local time unless a row says otherwise."
      notices={goldCoastNotices}
      label="Gold Coast booking facts"
    />
  )
}

export default SydneyNotices
