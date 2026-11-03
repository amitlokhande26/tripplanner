# Coastlines & Christmas Lights

A polished, premium family trip planner website for a Christmas adventure across Australia's east coast.

![Trip Planner](https://img.shields.io/badge/Trip-Planner-brightgreen)
![React](https://img.shields.io/badge/React-19.3-blue)
![Vite](https://img.shields.io/badge/Vite-8.3-purple)

## Overview

This beautiful travel-journal aesthetic website helps plan and track an 11-day family trip along Australia's stunning coastline, from Sydney's iconic harbour to the Gold Coast's golden beaches.

### Features

- **📅 Day-by-Day Itinerary** - Complete timeline with all activities and bookings
- **✓ Bookings Manager** - Organized view of confirmed, scheduled, and pending reservations
- **💰 Budget Tracker** - Track expenses with localStorage persistence and visual progress
- **📋 Interactive Checklist** - Never miss important tasks with auto-saving checklist
- **📱 Mobile-First Design** - Optimized especially for iPhone and responsive across all devices
- **🎨 Premium Design** - Beautiful travel-journal aesthetic with elegant typography

## Design

The website features a sophisticated travel-journal aesthetic:

- **Colors**: Deep forest green, warm cream, muted terracotta, and sand
- **Typography**: Elegant Playfair Display serif headings with clean Inter sans-serif body text
- **UX**: Smooth transitions, refined cards, and intuitive navigation
- **Quality**: Professional, polished interface - not a generic dashboard

## Trip Details

- **Dates**: 19–29 December 2026
- **Travellers**: 4 adults
- **Route**: Avalon → Sydney → Stockton Sand Dunes → Port Macquarie → Coffs Harbour → Byron Bay → Gold Coast → Sunshine Coast → Avalon
- **Budget**: AUD $9,000–$12,000

## Tech Stack

- **React 19.3** - Modern UI library
- **Vite 8.3** - Fast build tool and dev server
- **CSS3** - Custom styling with CSS variables
- **localStorage** - Client-side data persistence

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
git clone https://github.com/amitlokhande26/tripplanner.git

# Navigate to the project directory
cd tripplanner

# Install dependencies
npm install
```

### Development

```bash
# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view it in your browser.

### Build for Production

```bash
# Create an optimized production build
npm run build
```

The build output will be in the `dist` directory.

### Preview Production Build

```bash
# Preview the production build locally
npm run preview
```

## Deployment

### Deploy to Vercel

1. **Install Vercel CLI** (if not already installed):
```bash
npm install -g vercel
```

2. **Deploy**:
```bash
vercel
```

3. **For production deployment**:
```bash
vercel --prod
```

### Deploy to Netlify

1. **Install Netlify CLI**:
```bash
npm install -g netlify-cli
```

2. **Build and deploy**:
```bash
npm run build
netlify deploy --prod --dir=dist
```

### Deploy via GitHub Pages

1. Add to `package.json`:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```

2. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

3. Deploy:
```bash
npm run deploy
```

## Project Structure

```
tripplanner/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── Overview.jsx
│   │   ├── Overview.css
│   │   ├── Itinerary.jsx
│   │   ├── Itinerary.css
│   │   ├── Bookings.jsx
│   │   ├── Bookings.css
│   │   ├── Budget.jsx
│   │   ├── Budget.css
│   │   ├── Checklist.jsx
│   │   └── Checklist.css
│   ├── App.jsx          # Main app component
│   ├── App.css          # Main app styles
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── vite.config.js       # Vite configuration
├── package.json         # Dependencies and scripts
└── README.md           # This file
```

## Features in Detail

### Budget Tracker
- Displays known costs (flights, accommodation, car rental)
- Visual progress bars showing spending against targets ($9K, $11K, $12K)
- Add custom expenses (meals, fuel, attractions, etc.)
- Data persists using localStorage

### Interactive Checklist
- Organized by category (Before Departure, Travel Documents, etc.)
- Progress tracking for each category and overall
- Click to mark items complete
- Auto-saves progress to localStorage

### Bookings Page
- Categorized by status:
  - ✓ Confirmed & Paid
  - ⏰ Scheduled Payment
  - 📊 Estimated
  - ⚠️ Requires Confirmation
  - 📝 Not Yet Booked
- All booking references and important details included

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

ISC

## Author

Created for the Lokhande family's Christmas 2026 adventure.

---

**Note**: This is a static website with no backend. All data is stored locally in the browser using localStorage.
