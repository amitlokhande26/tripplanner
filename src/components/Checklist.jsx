import { useState, useEffect } from 'react'
import './Checklist.css'

function Checklist() {
  const initialItems = [
    {
      id: 1,
      category: 'Before Departure',
      items: [
        { id: 101, text: 'Check-in for outbound flight (JQ608)', completed: false },
        { id: 102, text: 'Check-in for return flight (JQ631)', completed: false },
        { id: 103, text: 'Pack luggage (70kg checked baggage)', completed: false },
        { id: 104, text: 'Confirm quad bike booking (ref: Q055592)', completed: false },
        { id: 105, text: 'Verify driver licence is valid', completed: false },
        { id: 106, text: 'Bring credit card for car rental', completed: false },
        { id: 107, text: 'Download accommodation confirmations', completed: false },
        { id: 108, text: 'Print or save all booking references', completed: false }
      ]
    },
    {
      id: 2,
      category: 'Travel Documents',
      items: [
        { id: 201, text: 'Flight tickets (UPJVJW & SM6ZSS)', completed: false },
        { id: 202, text: 'Sydney accommodation details (355 Kent St)', completed: false },
        { id: 203, text: 'Port Macquarie Lodge info (2 Wrights Rd)', completed: false },
        { id: 204, text: 'Gold Coast resort details (114 Marine Parade)', completed: false },
        { id: 205, text: 'Hertz confirmation (L748E0FC221)', completed: false },
        { id: 206, text: 'Taronga Zoo booking (1460584905)', completed: false }
      ]
    },
    {
      id: 3,
      category: 'Day Before Travel',
      items: [
        { id: 301, text: 'Book Uber to Hertz Alexandria for 23 Dec', completed: false },
        { id: 302, text: 'Confirm early checkout from Sydney accommodation (23 Dec)', completed: false },
        { id: 303, text: 'Check weather forecast for all destinations', completed: false },
        { id: 304, text: 'Charge all devices and power banks', completed: false }
      ]
    },
    {
      id: 4,
      category: 'Important Confirmations',
      items: [
        { id: 401, text: 'Confirm Kluger height for Palmerston Tower parking', completed: false },
        { id: 402, text: 'Book Sea World tickets for 26 Dec', completed: false },
        { id: 403, text: 'Book Warner Bros. Movie World tickets for 27 Dec', completed: false },
        { id: 404, text: 'Consider booking SEA LIFE Sydney for 21 Dec', completed: false }
      ]
    },
    {
      id: 5,
      category: 'On The Road',
      items: [
        { id: 501, text: 'Collect car from Hertz at 7:30 am (23 Dec)', completed: false },
        { id: 502, text: 'Arrive at Quad Bike King 30 min early (noon session)', completed: false },
        { id: 503, text: 'Check parking space at Palmerston Tower', completed: false },
        { id: 504, text: 'Plan Christmas Day meal', completed: false },
        { id: 505, text: 'Check Noosa National Park track conditions (28 Dec)', completed: false }
      ]
    },
    {
      id: 6,
      category: 'Departure Day',
      items: [
        { id: 601, text: 'Checkout from Palmerston Tower before 10 am', completed: false },
        { id: 602, text: 'Return Hertz at Gold Coast Airport by 10:30 am', completed: false },
        { id: 603, text: 'Check flight departure gate', completed: false },
        { id: 604, text: 'Arrive at airport 2 hours before departure', completed: false }
      ]
    }
  ]

  const [checklist, setChecklist] = useState(initialItems)

  useEffect(() => {
    const savedChecklist = localStorage.getItem('tripChecklist')
    if (savedChecklist) {
      setChecklist(JSON.parse(savedChecklist))
    }
  }, [])

  const saveChecklist = (updatedChecklist) => {
    setChecklist(updatedChecklist)
    localStorage.setItem('tripChecklist', JSON.stringify(updatedChecklist))
  }

  const toggleItem = (categoryId, itemId) => {
    const updatedChecklist = checklist.map(category => {
      if (category.id === categoryId) {
        return {
          ...category,
          items: category.items.map(item => 
            item.id === itemId ? { ...item, completed: !item.completed } : item
          )
        }
      }
      return category
    })
    saveChecklist(updatedChecklist)
  }

  const getCategoryProgress = (category) => {
    const completed = category.items.filter(item => item.completed).length
    const total = category.items.length
    return { completed, total, percentage: (completed / total) * 100 }
  }

  const getTotalProgress = () => {
    const allItems = checklist.flatMap(cat => cat.items)
    const completed = allItems.filter(item => item.completed).length
    const total = allItems.length
    return { completed, total, percentage: (completed / total) * 100 }
  }

  const totalProgress = getTotalProgress()

  return (
    <div className="checklist">
      <div className="checklist-header">
        <h2>Trip Checklist</h2>
        <p className="checklist-subtitle">Stay organized and don't miss a thing</p>
      </div>

      <div className="overall-progress">
        <div className="progress-info">
          <h3>Overall Progress</h3>
          <div className="progress-stats">
            <span className="progress-fraction">
              {totalProgress.completed} of {totalProgress.total} completed
            </span>
            <span className="progress-percentage">
              {Math.round(totalProgress.percentage)}%
            </span>
          </div>
        </div>
        <div className="progress-bar-container">
          <div 
            className="progress-bar-fill" 
            style={{ width: `${totalProgress.percentage}%` }}
          ></div>
        </div>
      </div>

      <div className="checklist-categories">
        {checklist.map(category => {
          const progress = getCategoryProgress(category)
          return (
            <div key={category.id} className="category-section">
              <div className="category-header">
                <h3>{category.category}</h3>
                <span className="category-progress">
                  {progress.completed}/{progress.total}
                </span>
              </div>
              <div className="category-progress-bar">
                <div 
                  className="category-progress-fill" 
                  style={{ width: `${progress.percentage}%` }}
                ></div>
              </div>
              <ul className="checklist-items">
                {category.items.map(item => (
                  <li 
                    key={item.id} 
                    className={`checklist-item ${item.completed ? 'completed' : ''}`}
                  >
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={item.completed}
                        onChange={() => toggleItem(category.id, item.id)}
                        className="checkbox-input"
                      />
                      <span className="checkbox-custom"></span>
                      <span className="item-text">{item.text}</span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          )
        })}
      </div>

      <div className="checklist-footer">
        <p>✓ Your progress is automatically saved</p>
      </div>
    </div>
  )
}

export default Checklist
