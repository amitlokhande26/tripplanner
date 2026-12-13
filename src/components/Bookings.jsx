import './Bookings.css'
import {
  confirmedBookings,
  scheduledPayments,
  requiresConfirmation,
  notBooked
} from '../data/trip'

function statusClass(status) {
  if (status === 'Paid') return 'paid'
  if (status === 'Confirmed') return 'reserved'
  if (status === 'Purchased') return 'purchased'
  if (status === 'Scheduled Payment') return 'scheduled'
  if (status === 'Needs Confirmation') return 'warning'
  return 'not-booked'
}

function BookingCard({ booking, cardClass }) {
  return (
    <div className={`booking-card ${cardClass}`}>
      <div className="booking-icon">{booking.icon}</div>
      <div className="booking-header">
        <span className="booking-category">{booking.category}</span>
        <h4>{booking.name}</h4>
        <p className="booking-date">{booking.date}</p>
      </div>
      <ul className="booking-details">
        {booking.details.map((detail) => (
          <li key={detail} className={detail.includes('⚠️') ? 'warning' : ''}>
            {detail}
          </li>
        ))}
      </ul>
      <div className="booking-footer">
        {booking.price && <span className="booking-price">{booking.price}</span>}
        <span className={`booking-status ${statusClass(booking.status)}`}>{booking.status}</span>
      </div>
    </div>
  )
}

function BookingSection({ title, titleClass, cardClass, bookings }) {
  if (!bookings.length) return null

  return (
    <section className="booking-section">
      <h3 className={`section-title ${titleClass}`}>{title}</h3>
      <div className="bookings-grid">
        {bookings.map((booking) => (
          <BookingCard key={booking.name} booking={booking} cardClass={cardClass} />
        ))}
      </div>
    </section>
  )
}

function Bookings() {
  return (
    <div className="bookings">
      <div className="bookings-header">
        <h2>Bookings & Reservations</h2>
        <p className="bookings-subtitle">Sydney updated from the operator confirmations</p>
      </div>

      <BookingSection
        title="✓ Confirmed"
        titleClass="confirmed-title"
        cardClass="confirmed"
        bookings={confirmedBookings}
      />
      <BookingSection
        title="⏰ Scheduled Payment"
        titleClass="scheduled-title"
        cardClass="scheduled"
        bookings={scheduledPayments}
      />
      <BookingSection
        title="⚠️ Still to Confirm"
        titleClass="warning-title"
        cardClass="warning"
        bookings={requiresConfirmation}
      />
      <BookingSection
        title="📝 Not Yet Booked"
        titleClass="not-booked-title"
        cardClass="not-booked"
        bookings={notBooked}
      />
    </div>
  )
}

export default Bookings
