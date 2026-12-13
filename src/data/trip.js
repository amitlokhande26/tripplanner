export const sydneyNotices = [
  {
    title: 'Taronga Zoo — payment on 17 December',
    body: 'A$320 is scheduled to charge the card ending 1003 on 17 December. Tickets are released after that payment. When the charge clears, download all four tickets. If the automatic payment succeeds, that charge is the payment.'
  },
  {
    title: 'Quad bikes — three riders',
    body: 'The 23 December Safari Tour is confirmed for Amit, Ashwini and Vasudeo (reference Q055592). Alka’s ticket was cancelled and a A$69 refund was processed on 21 November. Call 02 4965 0007 to confirm she can wait in the car at the Williamtown office.'
  },
  {
    title: 'Avis — 10:30 pm pickup, counter closes 11:00 pm',
    body: 'Collect the RAV4 Hybrid at the Sydney Airport terminal on 22 December at 10:30 pm (confirmation 31696573AU6). The counter is open 6:00 am–11:00 pm, so the pickup sits 30 minutes before close. The cruise should be back by about 8:15 pm; leave the wharf promptly and aim to reach Avis by 10:00 pm.'
  },
  {
    title: 'Overnight parking — Wilson, 383 Kent Street',
    body: 'After the airport pickup, park the Avis car at Wilson Parking, 383 Kent Street, a short walk from the apartment at 355 Kent Street. It is open all day and the clearance is 2.10 m. The Tuesday night rate (from $17 online, $22 at the gate) needs an exit before 6:00 am. An 8:00 am departure on 23 December is outside that rate, so prepay a stay that covers it, or leave before 6:00 am. This park is not booked yet.'
  }
]

export const itineraryDays = [
  {
    date: 'Sat 19 Dec',
    title: 'Sydney Arrival',
    location: 'Sydney',
    badges: [{ type: 'paid', label: 'Flight and apartment paid' }],
    alerts: [
      'The airport transfer is still to arrange: four adults, three checked bags and four personal items, from Sydney Airport to 355 Kent Street.'
    ],
    schedule: [
      { time: '10:20 am', text: 'Jetstar JQ608 departs Avalon. Booking UPJVJW. Four adults. Paid A$533.96.' },
      { time: '11:50 am', text: 'Arrive Sydney. Checked bags are 25 kg, 25 kg and 20 kg. Four personal items under the seat. The fare includes no cabin bags.' },
      { time: '11:50 am–1:30 pm', text: 'Baggage collection and the transfer into the city.' },
      { time: '2:00 pm', text: 'Check in to A Cozy Apt for 6, Unit 1103, 355 Kent Street. Agoda 2058079471. The host issues a one-time lockbox code. The arrival guide opens about 16 December, 72 hours before check-in.' },
      { time: '3:00–5:00 pm', text: 'Darling Harbour.' },
      { time: 'Evening', text: 'Dinner and rest. Check-out on 23 December is before 10:00 am.' }
    ],
    notes: [
      'A calendar reminder is set for 16 December to collect the lockbox code. Overnight parking for the Avis car is Wilson Parking at 383 Kent Street, not the apartment.'
    ]
  },
  {
    date: 'Sun 20 Dec',
    title: 'Taronga Zoo',
    location: 'Sydney',
    important: true,
    badges: [{ type: 'pending', label: 'A$320 charges on 17 Dec' }],
    alerts: [
      'A$320 charges automatically on 17 December to the card ending 1003. Tickets are sent after that payment. Check the card that day and download all four tickets. If the automatic charge succeeds, that charge is the payment.'
    ],
    schedule: [
      { time: 'Morning', text: 'Circular Quay Wharf 6, the meeting point on the booking.' },
      { time: 'On the ticket', text: 'Ferry to Taronga Zoo. The departure time is printed on the ticket, which arrives after the 17 December payment.' },
      { time: 'About 5 hours', text: 'Zoo visit. Four adults. Booking 1460584905. Confirmation 1842530049.' },
      { time: 'Afternoon', text: 'Return ferry to Circular Quay.' },
      { time: 'Late afternoon', text: 'Opera House exterior and The Rocks, if the group still wants a walk.' },
      { time: 'Evening', text: 'Dinner and back to the apartment.' }
    ],
    notes: [
      'This day is full. Leave it as the zoo, the ferry and an easy walk afterwards.'
    ]
  },
  {
    date: 'Mon 21 Dec',
    title: 'The Grounds and three attractions',
    location: 'Sydney',
    badges: [{ type: 'purchased', label: '3 Attraction Pass purchased' }],
    alerts: [
      'Entry needs the 3 Attraction Pass (order 622229688) together with the time-slot voucher. The Madame Tussauds and Sydney Tower Eye vouchers reserve the time.'
    ],
    schedule: [
      { time: '8:30 am', text: 'The Grounds of Alexandria, optional. The café lists Monday hours of 7:30 am–3:30 pm. This is a visit, not a restaurant reservation.' },
      { time: '8:30–10:30 am', text: 'Breakfast, coffee and a look around the grounds.' },
      { time: '10:30 am–12:30 pm', text: 'Back toward the CBD. QVB and George Street.' },
      { time: '12:30–1:30 pm', text: 'Lunch, kept early so the afternoon slots stay comfortable.' },
      { time: '1:30 pm', text: 'Head to SEA LIFE.' },
      { time: '2:00 pm', text: 'SEA LIFE Sydney Aquarium, 1–5 Wheat Road, Darling Harbour. Covered by the pass.' },
      { time: '3:45 pm', text: 'Madame Tussauds, same address. Order 622229771. About 15 minutes after a full SEA LIFE visit, so keep that visit moving.', warning: true },
      { time: '5:30 pm', text: 'Sydney Tower Eye, 100 Market Street. Order 622229866. Leave Madame Tussauds by 5:00 pm.', warning: true }
    ],
    notes: [
      'The pass is for four adults and covers SEA LIFE, Madame Tussauds and Sydney Tower Eye.'
    ]
  },
  {
    date: 'Tue 22 Dec',
    title: 'Bondi, Barangaroo and the sunset cruise',
    location: 'Sydney',
    important: true,
    badges: [
      { type: 'paid', label: 'Cruise paid · A$308.18' },
      { type: 'attention', label: 'Avis pickup 10:30 pm' }
    ],
    alerts: [
      'Avis pickup is 10:30 pm at the Sydney Airport terminal, and that counter closes at 11:00 pm. The cruise should finish around 8:15 pm. Leave Aquarium Wharf promptly and aim to be at Avis by 10:00 pm. Bring the physical full licence, a physical Visa, Mastercard or Amex in the renter’s name, and confirmation 31696573AU6.'
    ],
    schedule: [
      { time: 'Morning', text: 'Bondi Beach, a short walk toward Tamarama, and lunch at Bondi.' },
      { time: 'Afternoon', text: 'Barangaroo Reserve and Wulugul Walk, then free time around Darling Harbour.' },
      { time: '6:25–6:30 pm', text: 'Aquarium Wharf, beside SEA LIFE and WILD LIFE. The wharf is public and has no cruise signage. Be there 15–20 minutes before departure.' },
      { time: '6:45 pm', text: 'Golden Glow Sunset Harbour Cruise, Prestige Harbour Cruises. Order RHJQG0G. Four adults. Paid A$308.18. About 90 minutes, back around 8:15 pm.' },
      { time: 'After 8:15 pm', text: 'Straight from the wharf to Sydney Airport.' },
      { time: '10:30 pm', text: 'Avis pickup. Toyota RAV4 Hybrid or similar, automatic. Estimated total A$404.45. Unlimited kilometres. Loss Damage Waiver included. Excess Reduction declined. Phone +61 2 9353 9000.', warning: true },
      { time: 'After pickup', text: 'Drive to Wilson Parking, 383 Kent Street. A second entry is at 170 Sussex Street, opposite the Hyatt Regency. Height clearance 2.10 m. Open all day. This is the overnight park, a short walk from 355 Kent Street. It is not booked yet.', warning: true }
    ],
    notes: [
      'A drinks package is A$30 a person, A$120 for four, on top of the A$308.18.',
      'Wilson’s Tuesday night rate is entry after 5:00 pm and exit before 6:00 am: from $17 online, or $22 at the gate. Leaving at 8:00 am on Wednesday is after that cutoff, so casual rates apply unless you prepay a stay that covers an 8:00 am exit, or leave before 6:00 am. Prepay does not reserve a bay.',
      'Return the car at Gold Coast Airport on 29 December at 10:30 am.'
    ]
  },
  {
    date: 'Wed 23 Dec',
    title: 'Stockton Sand Dunes and Port Macquarie',
    location: 'Sydney → Port Macquarie',
    important: true,
    badges: [{ type: 'confirmed', label: 'Quad bikes · 3 riders' }],
    alerts: [
      'The Safari Tour is confirmed for Amit, Ashwini and Vasudeo. Alka’s ticket was cancelled and a A$69 refund was processed on 21 November. The bikes are single-rider only, and the dunes are restricted land, so she stays with the car. Call 02 4965 0007 to confirm parking and waiting at 2130 Nelson Bay Road. The Avis car is already with you from Tuesday night.'
    ],
    schedule: [
      { time: 'Before 8:00 am', text: 'Pack, collect the Avis car from Wilson Parking at 383 Kent Street, and leave. Checkout at the apartment is before 10:00 am. An 8:00 am departure leaves more room than 8:30 am for Christmas traffic. The Wilson night rate only covers an exit before 6:00 am.' },
      { time: 'About 11:00 am', text: 'Quad Bike King, 2130 Nelson Bay Road, Williamtown NSW 2318. Reference Q055592.' },
      { time: '11:30 am', text: 'Required check-in. The transfer vehicles leave on time. Be there 30 minutes before the tour.', warning: true },
      { time: '12:00 pm', text: 'Safari Tour. The three riders complete the online training and waiver beforehand, about 15 minutes, and bring photo ID and closed shoes. Long pants, sunglasses, sunscreen and water are worth packing. Helmets and wet-weather gear are provided if needed.' },
      { time: 'Afternoon', text: 'Drive to Rotary Lodge, 2 Wrights Road, Port Macquarie. Paid A$227.78. Booking 1167733418699539. Confirmation 2579009229.' },
      { time: 'After 2:00 pm', text: 'Standard quadruple room, four single beds. Paula already has the late check-in and the mobile number. She will SMS the details on 23 December. Checkout on 24 December is before 10:00 am. No meals included.' }
    ]
  },
  {
    date: 'Thu 24 Dec',
    title: 'Coastal Road Trip',
    location: 'Port Macquarie → Gold Coast',
    important: true,
    activities: [
      'Visit Tacking Point Lighthouse',
      'Stop at Coffs Harbour Jetty',
      'Explore Byron Bay',
      'Continue to Southport, Gold Coast',
      'Check into Palmerston Tower Resort after 2 pm',
      '⚠️ The rental is an Avis RAV4 Hybrid — reconfirm it fits the undercover space'
    ]
  },
  {
    date: 'Fri 25 Dec',
    title: 'Christmas Day',
    location: 'Gold Coast',
    special: true,
    activities: [
      'Relaxed Christmas morning',
      'Visit Broadwater Parklands',
      'Explore Southport waterfront',
      'Special Christmas meal'
    ]
  },
  {
    date: 'Sat 26 Dec',
    title: 'Sea World',
    location: 'Gold Coast',
    activities: [
      'Full day at Sea World',
      'Tickets not yet booked'
    ]
  },
  {
    date: 'Sun 27 Dec',
    title: 'Warner Bros. Movie World',
    location: 'Gold Coast',
    activities: [
      'Full day at Warner Bros. Movie World',
      'Tickets not yet booked'
    ]
  },
  {
    date: 'Mon 28 Dec',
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
    date: 'Tue 29 Dec',
    title: 'Return Home',
    location: 'Gold Coast → Avalon',
    activities: [
      'Checkout from Palmerston Tower before 10 am',
      'Return the Avis car at Gold Coast Airport by 10:30 am',
      'Flight JQ631: Gold Coast 1:10 pm → Avalon 4:25 pm',
      'Booking ref: SM6ZSS'
    ]
  }
]

export const confirmedBookings = [
  {
    category: 'Flight',
    name: 'Outbound Flight — Jetstar JQ608',
    date: 'Saturday 19 December 2026',
    details: [
      'Avalon 10:20 am → Sydney 11:50 am',
      'Booking reference: UPJVJW',
      '4 adults',
      'Checked bags: 25 kg + 25 kg + 20 kg',
      'Four personal items under the seat. The fare includes no cabin bags.'
    ],
    price: '$533.96',
    status: 'Paid',
    icon: '✈️'
  },
  {
    category: 'Flight',
    name: 'Return Flight — Jetstar JQ631',
    date: 'Tuesday 29 December 2026',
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
    name: 'Sydney — A Cozy Apt for 6, Darling Harbour',
    date: '19–23 December 2026',
    details: [
      '355 Kent Street, Sydney NSW 2000',
      'Unit 1103, 11th floor',
      '4 nights · check-in after 2:00 pm · check-out before 10:00 am',
      'Agoda booking ID: 2058079471',
      '⚠️ Lockbox code comes from the host. The arrival guide opens about 16 December.',
      'Overnight parking on 22 December is Wilson Parking, 383 Kent Street, not this apartment.'
    ],
    price: '$1,312.34',
    status: 'Paid',
    icon: '🏨'
  },
  {
    category: 'Accommodation',
    name: 'Port Macquarie — Rotary Lodge',
    date: '23–24 December 2026',
    details: [
      '2 Wrights Road, Port Macquarie NSW 2444',
      'Standard quadruple, four single beds, four adults',
      'Booking: 1167733418699539',
      'Confirmation: 2579009229',
      'Check-in after 2:00 pm · check-out before 10:00 am · no meals',
      'Late check-in is arranged with Paula. She will SMS the details on 23 December.'
    ],
    price: '$227.78',
    status: 'Paid',
    icon: '🏨'
  },
  {
    category: 'Accommodation',
    name: 'Gold Coast — Palmerston Tower Resort',
    date: '24–29 December 2026',
    details: [
      '114 Marine Parade, Southport QLD 4215',
      '5 nights',
      'Two-bedroom apartment, 4 adults',
      'One undercover parking space',
      '⚠️ Reconfirm the space for the Avis RAV4 Hybrid',
      'Non-refundable'
    ],
    price: '$2,046.47',
    status: 'Paid',
    icon: '🏨'
  },
  {
    category: 'Car Rental',
    name: 'Avis — Toyota RAV4 Hybrid or similar',
    date: '22–29 December 2026',
    details: [
      'Confirmation: 31696573AU6',
      'Automatic · unlimited kilometres',
      'Loss Damage Waiver included · Excess Reduction declined',
      'Pickup: Sydney Airport terminal, 22 December, 10:30 pm',
      '⚠️ Counter hours 6:00 am–11:00 pm. Pickup is 30 minutes before close.',
      'Return: Gold Coast Airport, 29 December, 10:30 am',
      'Estimated total. A pre-authorisation hold is taken at pickup.',
      'Bring the physical full licence and a physical Visa, Mastercard or Amex in the renter’s name.',
      'Phone: +61 2 9353 9000'
    ],
    price: 'Est. $404.45',
    status: 'Confirmed',
    icon: '🚗'
  },
  {
    category: 'Activity',
    name: '3 Attraction Pass',
    date: 'Monday 21 December 2026',
    details: [
      'Order 622229688 · 4 adults',
      '2:00 pm SEA LIFE Sydney Aquarium, 1–5 Wheat Road',
      '3:45 pm Madame Tussauds, order 622229771, same address',
      '5:30 pm Sydney Tower Eye, order 622229866, 100 Market Street',
      '⚠️ Show the pass and the time-slot voucher together. The voucher reserves the time.'
    ],
    price: 'Purchased',
    status: 'Purchased',
    icon: '🎟️'
  },
  {
    category: 'Activity',
    name: 'Golden Glow Sunset Harbour Cruise',
    date: 'Tuesday 22 December 2026',
    details: [
      'Prestige Harbour Cruises',
      'Aquarium Wharf, Darling Harbour · arrive 6:25–6:30 pm',
      'Departs 6:45 pm · about 90 minutes · back around 8:15 pm',
      '4 adults · order RHJQG0G',
      'The wharf is public, beside SEA LIFE and WILD LIFE, with no cruise signage.',
      'A drinks package is A$30 a person, on top of this fare.'
    ],
    price: '$308.18',
    status: 'Paid',
    icon: '⛵'
  },
  {
    category: 'Activity',
    name: 'Quad Bike King — Safari Tour',
    date: 'Wednesday 23 December 2026',
    details: [
      '2130 Nelson Bay Road, Williamtown NSW 2318',
      'Arrive by 11:30 am · tour at 12:00 pm',
      'Booking reference: Q055592',
      'Riders: Amit, Ashwini and Vasudeo',
      'Alka’s ticket was cancelled. A$69 refund processed on 21 November.',
      'Online training and waiver before arrival. Photo ID and closed shoes.',
      'Transfer vehicles leave on time.'
    ],
    price: '3 riders',
    status: 'Confirmed',
    icon: '🏍️'
  }
]

export const scheduledPayments = [
  {
    category: 'Activity',
    name: 'Taronga Zoo — entry and return ferry',
    date: 'Sunday 20 December 2026',
    details: [
      'Circular Quay Wharf 6',
      '4 adults',
      'Booking reference: 1460584905',
      'Confirmation: 1842530049',
      'Automatic charge of A$320 on 17 December, card ending 1003',
      '⚠️ Tickets are released after that payment. Download all four once it clears.',
      'The ferry departure time is on the issued ticket.'
    ],
    price: '$320.00',
    status: 'Scheduled Payment',
    icon: '🦘'
  }
]

export const requiresConfirmation = [
  {
    category: 'Activity',
    name: 'Alka waiting at Quad Bike King',
    date: '23 December 2026',
    details: [
      'She stays out of the dunes. The land is restricted and the bikes are single-rider only.',
      'The plan is for her to wait in the car at 2130 Nelson Bay Road.',
      '⚠️ Call 02 4965 0007. The operator confirmed the cancellation and the A$69 refund, and still needs to confirm parking and waiting.'
    ],
    price: 'Call',
    status: 'Needs Confirmation',
    icon: '📞'
  },
  {
    category: 'Refund',
    name: 'Quad Bike King refund',
    date: 'Processed 21 November',
    details: [
      'A$69 for Alka’s cancelled ticket.',
      'Check that the refund has appeared on the card.'
    ],
    price: 'A$69 refund',
    status: 'Needs Confirmation',
    icon: '💳'
  }
]

export const notBooked = [
  {
    category: 'Parking',
    name: 'Wilson Parking — 383 Kent Street',
    date: 'Night of 22 December 2026',
    details: [
      '383 Kent Street, Sydney NSW 2000. Entry also at 170 Sussex Street, opposite the Hyatt Regency.',
      'For the Avis car after the 10:30 pm airport pickup. A short walk from 355 Kent Street.',
      'Open all day. Height clearance 2.10 m.',
      'Tuesday night rate: enter after 5:00 pm, exit before 6:00 am. From $17 online, $22 at the gate.',
      '⚠️ An 8:00 am exit on 23 December is after 6:00 am, so that night rate does not apply.',
      'Prepay does not reserve a bay.'
    ],
    price: 'Not booked',
    status: 'Not Booked',
    icon: '🅿️'
  },
  {
    category: 'Transport',
    name: 'Sydney Airport to Kent Street',
    date: '19 December 2026',
    details: [
      'Four adults and the luggage.',
      'Nothing is booked for this transfer.'
    ],
    status: 'Not Booked',
    icon: '🚕'
  },
  {
    category: 'Activity',
    name: 'Sea World',
    date: '26 December 2026',
    details: ['Full day', 'Gold Coast'],
    status: 'Not Booked',
    icon: '🐬'
  },
  {
    category: 'Activity',
    name: 'Warner Bros. Movie World',
    date: '27 December 2026',
    details: ['Full day', 'Gold Coast'],
    status: 'Not Booked',
    icon: '🎬'
  }
]

export const knownCosts = [
  { item: 'Outbound Flight (JQ608)', amount: 533.96, category: 'Transport' },
  { item: 'Return Flight (JQ631)', amount: 675.49, category: 'Transport' },
  { item: 'Sydney apartment (4 nights)', amount: 1312.34, category: 'Accommodation' },
  { item: 'Port Macquarie — Rotary Lodge (1 night)', amount: 227.78, category: 'Accommodation' },
  { item: 'Gold Coast — Palmerston Tower (5 nights)', amount: 2046.47, category: 'Accommodation' },
  { item: 'Avis RAV4 Hybrid (estimated total)', amount: 404.45, category: 'Transport' },
  { item: 'Sunset harbour cruise (paid)', amount: 308.18, category: 'Activities' },
  { item: 'Taronga Zoo ferry and entry (due 17 Dec)', amount: 320.00, category: 'Activities' }
]

export const budgetNote =
  'Avis A$404.45 is the estimated total on confirmation 31696573AU6, with a pre-authorisation at pickup. Taronga A$320 is the automatic charge on 17 December. The 3 Attraction Pass is purchased, and its price was not on the summary used here, so it is not in this total. Quad Bike King is confirmed for three riders. The A$69 refund for Alka’s cancelled ticket is not subtracted here, because the original quad fare was never in this list. Wilson Parking at 383 Kent Street is the overnight plan for 22 December and is not booked, so it is not in this total either.'

export const checklistCategories = [
  {
    id: 1,
    category: 'Sydney — remaining actions',
    items: [
      { id: 101, text: '16 Dec — Open the Agoda arrival guide and get the lockbox code for Unit 1103', completed: false },
      { id: 108, text: 'Before 22 Dec — Prepay Wilson Parking at 383 Kent Street for the Avis car. The night rate needs an exit before 6:00 am; an 8:00 am exit on 23 Dec needs another product', completed: false },
      { id: 102, text: '17 Dec — Check the A$320 Taronga charge on the card ending 1003, then download all four tickets', completed: false },
      { id: 103, text: 'Before 23 Dec — Amit, Ashwini and Vasudeo complete the Quad Bike King training video and waiver', completed: false },
      { id: 104, text: 'Call Quad Bike King on 02 4965 0007 and confirm Alka can wait in the car at 2130 Nelson Bay Road, and where to park', completed: false },
      { id: 105, text: 'Check the A$69 quad-bike refund has appeared on the card', completed: false },
      { id: 106, text: '22 Dec — Avis at 10:30 pm. Physical licence, physical card in the renter’s name, and confirmation 31696573AU6. The counter closes at 11:00 pm', completed: false },
      { id: 107, text: '19 Dec — Arrange the transfer from Sydney Airport to 355 Kent Street for four adults and the luggage', completed: false }
    ]
  },
  {
    id: 2,
    category: 'Before Departure',
    items: [
      { id: 201, text: 'Check in for outbound flight JQ608 (UPJVJW)', completed: false },
      { id: 202, text: 'Check in for return flight JQ631 (SM6ZSS)', completed: false },
      { id: 203, text: 'Pack three checked bags (25 kg, 25 kg and 20 kg) and four under-seat personal items', completed: false },
      { id: 204, text: 'Save the Agoda, cruise, attraction-pass and Avis confirmations', completed: false }
    ]
  },
  {
    id: 3,
    category: 'Travel Documents',
    items: [
      { id: 301, text: 'Flights UPJVJW and SM6ZSS', completed: false },
      { id: 302, text: 'Apartment: 355 Kent Street, Unit 1103, Agoda 2058079471', completed: false },
      { id: 303, text: 'Avis 31696573AU6 — pickup 22 Dec, 10:30 pm, Sydney Airport', completed: false },
      { id: 304, text: 'Taronga 1460584905 — tickets follow the 17 Dec payment', completed: false },
      { id: 305, text: '3 Attraction Pass 622229688, plus time slots 622229771 and 622229866', completed: false },
      { id: 306, text: 'Cruise order RHJQG0G — Aquarium Wharf, 6:45 pm', completed: false },
      { id: 307, text: 'Quad Bike King Q055592 — three riders, check-in 11:30 am', completed: false },
      { id: 308, text: 'Rotary Lodge confirmation 2579009229', completed: false }
    ]
  },
  {
    id: 4,
    category: 'On The Road',
    items: [
      { id: 401, text: '22 Dec — Aquarium Wharf by 6:25 pm. Cruise 6:45–8:15 pm, then straight to Avis for a 10:00 pm target', completed: false },
      { id: 402, text: '23 Dec — Collect the Avis car from Wilson at 383 Kent Street, then leave around 8:00 am. Quad check-in 11:30 am, tour at noon', completed: false },
      { id: 403, text: 'Closed shoes, photo ID and long pants for the three riders', completed: false },
      { id: 404, text: 'Watch for Paula’s late check-in SMS on 23 Dec', completed: false },
      { id: 405, text: 'Reconfirm the RAV4 Hybrid fits Palmerston Tower’s undercover space', completed: false },
      { id: 406, text: 'Plan the Christmas Day meal', completed: false },
      { id: 407, text: 'Check Noosa National Park track conditions for 28 Dec', completed: false }
    ]
  },
  {
    id: 5,
    category: 'Still to Book',
    items: [
      { id: 501, text: 'Book Sea World tickets for 26 Dec', completed: false },
      { id: 502, text: 'Book Warner Bros. Movie World tickets for 27 Dec', completed: false }
    ]
  },
  {
    id: 6,
    category: 'Departure Day',
    items: [
      { id: 601, text: 'Checkout from Palmerston Tower before 10 am', completed: false },
      { id: 602, text: 'Return the Avis car at Gold Coast Airport by 10:30 am', completed: false },
      { id: 603, text: 'Check the departure gate for JQ631', completed: false },
      { id: 604, text: 'Arrive at the airport 2 hours before departure', completed: false }
    ]
  }
]
