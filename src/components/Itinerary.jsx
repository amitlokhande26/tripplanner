import './Itinerary.css'

function Itinerary() {
  const days = [
    {
      date: 'Thu 19 Dec',
      title: 'Sydney Arrival',
      location: 'Sydney',
      activities: [
        'Flight JQ608: Avalon 10:20 am → Sydney 11:50 am',
        'Transfer to accommodation (355 Kent Street, Unit 1103)',
        'Check-in after 2 pm',
        'Relaxed exploration of Darling Harbour and CBD'
      ]
    },
    {
      date: 'Fri 20 Dec',
      title: 'Taronga Zoo',
      location: 'Sydney',
      activities: [
        'Return ferry from Circular Quay Wharf 6',
        'Full day at Taronga Zoo (~5 hours)',
        'Booking ref: 1460584905',
        'Confirmation: 1842530049'
      ],
      booked: true
    },
    {
      date: 'Sat 21 Dec',
      title: 'Sydney City Experience',
      location: 'Sydney',
      activities: [
        'Brunch at The Grounds of Alexandria',
        'Explore QVB, George Street, Pitt Street Mall',
        'Stroll through Hyde Park',
        'SEA LIFE Sydney around 2 pm (tickets not yet booked)',
        'Dinner at Darling Harbour'
      ]
    },
    {
      date: 'Sun 22 Dec',
      title: 'Bondi Beach Day',
      location: 'Sydney',
      activities: [
        'Morning at iconic Bondi Beach',
        'Short coastal walk',
        'Lunch near the beach',
        'Afternoon at Barangaroo Reserve',
        'Optional sunset harbour cruise (not booked)'
      ]
    },
    {
      date: 'Mon 23 Dec',
      title: 'Stockton Sand Dunes & Port Macquarie',
      location: 'Sydney → Port Macquarie',
      activities: [
        'Early checkout from Sydney accommodation',
        'Uber to Hertz Alexandria, collect car at 7:30 am',
        'Drive to Quad Bike King, Williamtown',
        'Quad biking session at noon (arrive 30 min early)',
        'Booking ref: Q055592 ⚠️ REQUIRES CONFIRMATION',
        'Continue to Port Macquarie',
        'Check into Rotary Lodge, 2 Wrights Road'
      ],
      important: true
    },
    {
      date: 'Tue 24 Dec',
      title: 'Coastal Road Trip',
      location: 'Port Macquarie → Gold Coast',
      activities: [
        'Visit Tacking Point Lighthouse',
        'Stop at Coffs Harbour Jetty',
        'Explore Byron Bay',
        'Continue to Southport, Gold Coast',
        'Check into Palmerston Tower Resort after 2 pm',
        '⚠️ Confirm Kluger height for undercover parking'
      ],
      important: true
    },
    {
      date: 'Wed 25 Dec',
      title: 'Christmas Day',
      location: 'Gold Coast',
      activities: [
        'Relaxed Christmas morning',
        'Visit Broadwater Parklands',
        'Explore Southport waterfront',
        'Special Christmas meal'
      ],
      special: true
    },
    {
      date: 'Thu 26 Dec',
      title: 'Sea World',
      location: 'Gold Coast',
      activities: [
        'Full day at Sea World',
        'Tickets not yet booked'
      ]
    },
    {
      date: 'Fri 27 Dec',
      title: 'Warner Bros. Movie World',
      location: 'Gold Coast',
      activities: [
        'Full day at Warner Bros. Movie World',
        'Tickets not yet booked'
      ]
    },
    {
      date: 'Sat 28 Dec',
      title: 'Sunshine Coast Day Trip',
      location: 'Gold Coast → Noosa → Gold Coast',
      activities: [
        'Depart ~6:30 am for Sunshine Coast',
        'Walk in Noosa National Park (60-90 min)',
        'Relax at Noosa Main Beach',
        'Lunch on Hastings Street',
        'Optional: Visit Mooloolaba',
        'Return to Southport ~5:30-6 pm'
      ]
    },
    {
      date: 'Sun 29 Dec',
      title: 'Return Home',
      location: 'Gold Coast → Avalon',
      activities: [
        'Checkout from Palmerston Tower before 10 am',
        'Return Hertz at Gold Coast Airport by 10:30 am',
        'Flight JQ631: Gold Coast 1:10 pm → Avalon 4:25 pm',
        'Booking ref: SM6ZSS'
      ]
    }
  ]

  return (
    <div className="itinerary">
      <div className="itinerary-header">
        <h2>Day-by-Day Itinerary</h2>
        <p className="itinerary-subtitle">11 days exploring Australia's east coast</p>
      </div>

      <div className="timeline">
        {days.map((day, index) => (
          <div key={index} className={`day-card ${day.special ? 'special' : ''} ${day.important ? 'important' : ''}`}>
            <div className="day-marker">
              <span className="day-number">Day {index + 1}</span>
            </div>
            <div className="day-content">
              <div className="day-header">
                <h3>{day.date}</h3>
                <h4>{day.title}</h4>
                <p className="location-badge">{day.location}</p>
              </div>
              <ul className="activities-list">
                {day.activities.map((activity, actIndex) => (
                  <li key={actIndex} className={activity.includes('⚠️') ? 'warning' : ''}>
                    {activity}
                  </li>
                ))}
              </ul>
              {day.booked && (
                <div className="badge confirmed">✓ Confirmed & Paid</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Itinerary
