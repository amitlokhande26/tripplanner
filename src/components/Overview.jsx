import './Overview.css'
import SydneyNotices, { GoldCoastNotices } from './SydneyNotices'

function Overview() {
  return (
    <div className="overview">
      <div className="hero-section">
        <div className="hero-content">
          <h2>Your Australian East Coast Adventure</h2>
          <p className="hero-description">
            Join us for an unforgettable 11-day journey along Australia's stunning coastline,
            from Sydney's iconic harbour to the Gold Coast's golden beaches, celebrating
            Christmas and exploring breathtaking destinations along the way.
          </p>
        </div>
      </div>

      <div className="info-grid">
        <div className="info-card">
          <div className="info-icon">📅</div>
          <h3>Duration</h3>
          <p className="info-detail">19–29 December 2026</p>
          <p className="info-subdesc">11 days of adventure</p>
        </div>

        <div className="info-card">
          <div className="info-icon">👨‍👩‍👧‍👦</div>
          <h3>Travellers</h3>
          <p className="info-detail">4 Adults</p>
          <p className="info-subdesc">Family adventure</p>
        </div>

        <div className="info-card">
          <div className="info-icon">🚗</div>
          <h3>Distance</h3>
          <p className="info-detail">~1,400 km</p>
          <p className="info-subdesc">Scenic coastal drive</p>
        </div>

        <div className="info-card">
          <div className="info-icon">💰</div>
          <h3>Budget</h3>
          <p className="info-detail">$9,000–$12,000 AUD</p>
          <p className="info-subdesc">Target range</p>
        </div>
      </div>

      <SydneyNotices />
      <GoldCoastNotices />

      <div className="route-section">
        <h2>The Route</h2>
        <div className="route-map">
          <div className="route-item">
            <span className="route-dot start">✈️</span>
            <div className="route-details">
              <h4>Avalon</h4>
              <p>Starting point</p>
            </div>
          </div>
          <div className="route-line"></div>
          <div className="route-item">
            <span className="route-dot">🏙️</span>
            <div className="route-details">
              <h4>Sydney</h4>
              <p>4 nights • Zoo, city and a sunset cruise</p>
            </div>
          </div>
          <div className="route-line"></div>
          <div className="route-item">
            <span className="route-dot">🏜️</span>
            <div className="route-details">
              <h4>Stockton Sand Dunes</h4>
              <p>Quad bikes · 3 riders</p>
            </div>
          </div>
          <div className="route-line"></div>
          <div className="route-item">
            <span className="route-dot">🌊</span>
            <div className="route-details">
              <h4>Port Macquarie</h4>
              <p>1 night • Coastal charm</p>
            </div>
          </div>
          <div className="route-line"></div>
          <div className="route-item">
            <span className="route-dot">🐨</span>
            <div className="route-details">
              <h4>Coffs Harbour</h4>
              <p>Stop & explore</p>
            </div>
          </div>
          <div className="route-line"></div>
          <div className="route-item">
            <span className="route-dot">🏄</span>
            <div className="route-details">
              <h4>Byron Bay</h4>
              <p>Beach paradise</p>
            </div>
          </div>
          <div className="route-line"></div>
          <div className="route-item">
            <span className="route-dot">🎢</span>
            <div className="route-details">
              <h4>Gold Coast</h4>
              <p>5 nights • Theme parks & beaches</p>
            </div>
          </div>
          <div className="route-line"></div>
          <div className="route-item">
            <span className="route-dot">🌴</span>
            <div className="route-details">
              <h4>Sunshine Coast</h4>
              <p>Day trip • Noosa</p>
            </div>
          </div>
          <div className="route-line"></div>
          <div className="route-item">
            <span className="route-dot end">✈️</span>
            <div className="route-details">
              <h4>Return to Avalon</h4>
              <p>Via Gold Coast Airport</p>
            </div>
          </div>
        </div>
      </div>

      <div className="highlights-section">
        <h2>Highlights</h2>
        <div className="highlights-grid">
          <div className="highlight-card">
            <div className="highlight-emoji">🦘</div>
            <h4>Taronga Zoo</h4>
            <p>Sunday 20 December. A$320 charges on 17 December, and the four tickets follow that payment.</p>
          </div>
          <div className="highlight-card">
            <div className="highlight-emoji">🏖️</div>
            <h4>Bondi Beach</h4>
            <p>Australia's most famous beach and coastal walk</p>
          </div>
          <div className="highlight-card">
            <div className="highlight-emoji">🏍️</div>
            <h4>Quad Biking</h4>
            <p>Confirmed for Amit, Ashwini and Vasudeo on 23 December. Alka’s ticket was cancelled.</p>
          </div>
          <div className="highlight-card">
            <div className="highlight-emoji">🎄</div>
            <h4>Christmas Day</h4>
            <p>Celebrate at the Broadwater Parklands, Gold Coast</p>
          </div>
          <div className="highlight-card">
            <div className="highlight-emoji">🎢</div>
            <h4>Theme Parks</h4>
            <p>Sea World and Movie World share Boxing Day. Paradise Country follows the boat on Sunday.</p>
          </div>
          <div className="highlight-card">
            <div className="highlight-emoji">🌊</div>
            <h4>Noosa National Park</h4>
            <p>Pristine coastal walks and stunning beaches</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Overview
