import './Bookings.css'

function Bookings() {
  const confirmedBookings = [
    {
      category: 'Flight',
      name: 'Outbound Flight - Jetstar JQ608',
      date: '19 December 2026',
      details: [
        'Avalon 10:20 am → Sydney 11:50 am',
        'Booking reference: UPJVJW',
        '4 adults',
        '70 kg checked baggage (3 bags)'
      ],
      price: '$533.96',
      status: 'Paid',
      icon: '✈️'
    },
    {
      category: 'Flight',
      name: 'Return Flight - Jetstar JQ631',
      date: '29 December 2026',
      details: [
        'Gold Coast 1:10 pm → Avalon 4:25 pm',
        'Booking reference: SM6ZSS',
        '4 adults',
        '70 kg checked baggage'
      ],
      price: '$675.49',
      status: 'Paid',
      icon: '✈️'
    },
    {
      category: 'Accommodation',
      name: 'Sydney Accommodation',
      date: '19–23 December 2026',
      details: [
        '355 Kent Street, Sydney NSW 2000',
        'Unit 1103, 11th floor',
        '4 nights',
        'Free cancellation until 12 Dec 2026'
      ],
      price: '$1,312.34',
      status: 'Paid',
      icon: '🏨'
    },
    {
      category: 'Accommodation',
      name: 'Port Macquarie - Rotary Lodge',
      date: '23–24 December 2026',
      details: [
        '2 Wrights Road, Port Macquarie',
        '1 night',
        '4 single beds'
      ],
      price: '$227.78',
      status: 'Paid',
      icon: '🏨'
    },
    {
      category: 'Accommodation',
      name: 'Gold Coast - Palmerston Tower Resort',
      date: '24–29 December 2026',
      details: [
        '114 Marine Parade, Southport QLD 4215',
        '5 nights',
        'Two-bedroom apartment, 4 adults',
        'One undercover parking space',
        '⚠️ Confirm Kluger height for parking',
        'Non-refundable'
      ],
      price: '$2,046.47',
      status: 'Paid',
      icon: '🏨'
    },
    {
      category: 'Car Rental',
      name: 'Hertz - Toyota Kluger Hybrid',
      date: '23–29 December 2026',
      details: [
        'Pickup: 23 Dec 7:30 am',
        'Alexandria Downtown, 296 Coward Street, Alexandria NSW',
        'Return: 29 Dec 10:30 am, Gold Coast Airport',
        'Confirmation: L748E0FC221',
        'Unlimited kilometres'
      ],
      price: '$1,457.72',
      status: 'Paid',
      icon: '🚗'
    }
  ]

  const scheduledPayments = [
    {
      category: 'Activity',
      name: 'Taronga Zoo',
      date: '20 December 2026',
      details: [
        'Return ferry from Circular Quay Wharf 6',
        '4 adults',
        'Booking reference: 1460584905',
        'Confirmation: 1842530049',
        'Payment scheduled for 17 Dec 2026'
      ],
      price: '$320.00',
      status: 'Scheduled Payment',
      icon: '🦘'
    }
  ]

  const estimates = [
    {
      category: 'Transport',
      name: 'Uber to Hertz Alexandria',
      date: '23 December 2026',
      details: [
        'From Sydney accommodation to Hertz pickup location'
      ],
      price: '$70.00',
      status: 'Estimated',
      icon: '🚕'
    }
  ]

  const requiresConfirmation = [
    {
      category: 'Activity',
      name: 'Quad Bike King - Stockton Sand Dunes',
      date: '23 December 2026',
      details: [
        'Session at noon (arrive 30 min early)',
        '2130 Nelson Bay Road, Williamtown',
        'Booking reference: Q055592',
        '⚠️ REQUIRES CONFIRMATION'
      ],
      price: 'TBC',
      status: 'Needs Confirmation',
      icon: '🏍️'
    }
  ]

  const notBooked = [
    {
      category: 'Activity',
      name: 'SEA LIFE Sydney Aquarium',
      date: '21 December 2026',
      details: ['Darling Harbour', 'Around 2 pm'],
      icon: '🐠'
    },
    {
      category: 'Activity',
      name: 'Sydney Harbour Cruise',
      date: '22 December 2026',
      details: ['Optional sunset cruise'],
      icon: '⛵'
    },
    {
      category: 'Activity',
      name: 'Sea World',
      date: '26 December 2026',
      details: ['Full day', 'Gold Coast'],
      icon: '🐬'
    },
    {
      category: 'Activity',
      name: 'Warner Bros. Movie World',
      date: '27 December 2026',
      details: ['Full day', 'Gold Coast'],
      icon: '🎬'
    }
  ]

  return (
    <div className="bookings">
      <div className="bookings-header">
        <h2>Bookings & Reservations</h2>
        <p className="bookings-subtitle">Your trip bookings organized by status</p>
      </div>

      <section className="booking-section">
        <h3 className="section-title confirmed-title">✓ Confirmed & Paid</h3>
        <div className="bookings-grid">
          {confirmedBookings.map((booking, index) => (
            <div key={index} className="booking-card confirmed">
              <div className="booking-icon">{booking.icon}</div>
              <div className="booking-header">
                <span className="booking-category">{booking.category}</span>
                <h4>{booking.name}</h4>
                <p className="booking-date">{booking.date}</p>
              </div>
              <ul className="booking-details">
                {booking.details.map((detail, idx) => (
                  <li key={idx} className={detail.includes('⚠️') ? 'warning' : ''}>
                    {detail}
                  </li>
                ))}
              </ul>
              <div className="booking-footer">
                <span className="booking-price">{booking.price}</span>
                <span className="booking-status paid">{booking.status}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="booking-section">
        <h3 className="section-title scheduled-title">⏰ Scheduled Payment</h3>
        <div className="bookings-grid">
          {scheduledPayments.map((booking, index) => (
            <div key={index} className="booking-card scheduled">
              <div className="booking-icon">{booking.icon}</div>
              <div className="booking-header">
                <span className="booking-category">{booking.category}</span>
                <h4>{booking.name}</h4>
                <p className="booking-date">{booking.date}</p>
              </div>
              <ul className="booking-details">
                {booking.details.map((detail, idx) => (
                  <li key={idx}>{detail}</li>
                ))}
              </ul>
              <div className="booking-footer">
                <span className="booking-price">{booking.price}</span>
                <span className="booking-status scheduled">{booking.status}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="booking-section">
        <h3 className="section-title estimate-title">📊 Estimated</h3>
        <div className="bookings-grid">
          {estimates.map((booking, index) => (
            <div key={index} className="booking-card estimate">
              <div className="booking-icon">{booking.icon}</div>
              <div className="booking-header">
                <span className="booking-category">{booking.category}</span>
                <h4>{booking.name}</h4>
                <p className="booking-date">{booking.date}</p>
              </div>
              <ul className="booking-details">
                {booking.details.map((detail, idx) => (
                  <li key={idx}>{detail}</li>
                ))}
              </ul>
              <div className="booking-footer">
                <span className="booking-price">{booking.price}</span>
                <span className="booking-status estimate">{booking.status}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="booking-section">
        <h3 className="section-title warning-title">⚠️ Requires Confirmation</h3>
        <div className="bookings-grid">
          {requiresConfirmation.map((booking, index) => (
            <div key={index} className="booking-card warning">
              <div className="booking-icon">{booking.icon}</div>
              <div className="booking-header">
                <span className="booking-category">{booking.category}</span>
                <h4>{booking.name}</h4>
                <p className="booking-date">{booking.date}</p>
              </div>
              <ul className="booking-details">
                {booking.details.map((detail, idx) => (
                  <li key={idx} className={detail.includes('⚠️') ? 'warning' : ''}>
                    {detail}
                  </li>
                ))}
              </ul>
              <div className="booking-footer">
                <span className="booking-price">{booking.price}</span>
                <span className="booking-status warning">{booking.status}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="booking-section">
        <h3 className="section-title not-booked-title">📝 Not Yet Booked</h3>
        <div className="bookings-grid">
          {notBooked.map((booking, index) => (
            <div key={index} className="booking-card not-booked">
              <div className="booking-icon">{booking.icon}</div>
              <div className="booking-header">
                <span className="booking-category">{booking.category}</span>
                <h4>{booking.name}</h4>
                <p className="booking-date">{booking.date}</p>
              </div>
              <ul className="booking-details">
                {booking.details.map((detail, idx) => (
                  <li key={idx}>{detail}</li>
                ))}
              </ul>
              <div className="booking-footer">
                <span className="booking-status not-booked">Not Booked</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Bookings
