import { useState, useEffect } from 'react'
import './Checklist.css'
import { checklistCategories } from '../data/trip'

const CHECKLIST_KEY = 'tripChecklist-v4'

function Checklist() {
  const [checklist, setChecklist] = useState(checklistCategories)

  useEffect(() => {
    const savedChecklist = localStorage.getItem(CHECKLIST_KEY)
    if (savedChecklist) {
      setChecklist(JSON.parse(savedChecklist))
    }
  }, [])

  const saveChecklist = (updatedChecklist) => {
    setChecklist(updatedChecklist)
    localStorage.setItem(CHECKLIST_KEY, JSON.stringify(updatedChecklist))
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
