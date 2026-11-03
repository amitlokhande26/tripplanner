import { useState, useEffect } from 'react'
import './Budget.css'

function Budget() {
  const [expenses, setExpenses] = useState([])
  const [newExpense, setNewExpense] = useState({ description: '', amount: '' })

  const knownCosts = [
    { item: 'Outbound Flight (JQ608)', amount: 533.96, category: 'Transport' },
    { item: 'Return Flight (JQ631)', amount: 675.49, category: 'Transport' },
    { item: 'Sydney Accommodation (4 nights)', amount: 1312.34, category: 'Accommodation' },
    { item: 'Port Macquarie Accommodation (1 night)', amount: 227.78, category: 'Accommodation' },
    { item: 'Gold Coast Accommodation (5 nights)', amount: 2046.47, category: 'Accommodation' },
    { item: 'Hertz Car Rental', amount: 1457.72, category: 'Transport' },
    { item: 'Uber to Hertz (estimate)', amount: 70.00, category: 'Transport' },
    { item: 'Taronga Zoo (scheduled payment)', amount: 320.00, category: 'Activities' }
  ]

  const totalKnownCosts = knownCosts.reduce((sum, item) => sum + item.amount, 0)

  useEffect(() => {
    const savedExpenses = localStorage.getItem('tripExpenses')
    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses))
    }
  }, [])

  const saveExpenses = (updatedExpenses) => {
    setExpenses(updatedExpenses)
    localStorage.setItem('tripExpenses', JSON.stringify(updatedExpenses))
  }

  const addExpense = (e) => {
    e.preventDefault()
    if (newExpense.description && newExpense.amount) {
      const expense = {
        id: Date.now(),
        description: newExpense.description,
        amount: parseFloat(newExpense.amount),
        date: new Date().toLocaleDateString('en-AU')
      }
      saveExpenses([...expenses, expense])
      setNewExpense({ description: '', amount: '' })
    }
  }

  const deleteExpense = (id) => {
    saveExpenses(expenses.filter(exp => exp.id !== id))
  }

  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0)
  const grandTotal = totalKnownCosts + totalExpenses

  const budgetMin = 9000
  const budgetTarget = 11000
  const budgetMax = 12000

  const remainingMin = budgetMin - grandTotal
  const remainingTarget = budgetTarget - grandTotal
  const remainingMax = budgetMax - grandTotal

  const getProgressColor = () => {
    if (grandTotal <= budgetMin) return '#059669'
    if (grandTotal <= budgetTarget) return '#2563eb'
    if (grandTotal <= budgetMax) return '#d97706'
    return '#dc2626'
  }

  const progressPercent = Math.min((grandTotal / budgetMax) * 100, 100)

  return (
    <div className="budget">
      <div className="budget-header">
        <h2>Trip Budget</h2>
        <p className="budget-subtitle">Track your expenses and stay on budget</p>
      </div>

      <div className="budget-overview">
        <div className="budget-card total-card">
          <h3>Total Spent</h3>
          <div className="amount-large" style={{ color: getProgressColor() }}>
            ${grandTotal.toFixed(2)}
          </div>
          <div className="budget-breakdown">
            <div className="breakdown-item">
              <span>Known costs:</span>
              <span>${totalKnownCosts.toFixed(2)}</span>
            </div>
            <div className="breakdown-item">
              <span>Additional expenses:</span>
              <span>${totalExpenses.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="budget-targets">
          <div className={`target-card ${remainingMin > 0 ? 'positive' : 'exceeded'}`}>
            <div className="target-label">Remaining to $9,000 target</div>
            <div className="target-amount">
              ${Math.abs(remainingMin).toFixed(2)}
              {remainingMin < 0 && <span className="exceeded-label"> over</span>}
            </div>
          </div>
          <div className={`target-card ${remainingTarget > 0 ? 'positive' : 'exceeded'}`}>
            <div className="target-label">Remaining to $11,000 target</div>
            <div className="target-amount">
              ${Math.abs(remainingTarget).toFixed(2)}
              {remainingTarget < 0 && <span className="exceeded-label"> over</span>}
            </div>
          </div>
          <div className={`target-card ${remainingMax > 0 ? 'positive' : 'exceeded'}`}>
            <div className="target-label">Remaining to $12,000 maximum</div>
            <div className="target-amount">
              ${Math.abs(remainingMax).toFixed(2)}
              {remainingMax < 0 && <span className="exceeded-label"> over</span>}
            </div>
          </div>
        </div>
      </div>

      <div className="progress-section">
        <div className="progress-labels">
          <span>$0</span>
          <span>$9K</span>
          <span>$11K</span>
          <span>$12K</span>
        </div>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ 
              width: `${progressPercent}%`,
              background: getProgressColor()
            }}
          ></div>
          <div className="progress-marker" style={{ left: `${(budgetMin / budgetMax) * 100}%` }}></div>
          <div className="progress-marker" style={{ left: `${(budgetTarget / budgetMax) * 100}%` }}></div>
        </div>
      </div>

      <div className="known-costs-section">
        <h3>Known & Scheduled Costs</h3>
        <p className="section-note">
          Includes confirmed bookings, scheduled payments, and estimates. 
          Excludes unbooked activities, fuel, tolls, meals, and incidentals.
        </p>
        <div className="costs-table">
          {knownCosts.map((cost, index) => (
            <div key={index} className="cost-row">
              <div className="cost-details">
                <span className="cost-item">{cost.item}</span>
                <span className="cost-category">{cost.category}</span>
              </div>
              <span className="cost-amount">${cost.amount.toFixed(2)}</span>
            </div>
          ))}
          <div className="cost-row total-row">
            <span className="cost-item">Subtotal</span>
            <span className="cost-amount">${totalKnownCosts.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <div className="expense-tracker-section">
        <h3>Additional Expense Tracker</h3>
        <p className="section-note">
          Track additional expenses like meals, fuel, attractions, and souvenirs
        </p>
        
        <form onSubmit={addExpense} className="expense-form">
          <input
            type="text"
            placeholder="Description (e.g., Lunch at Bondi)"
            value={newExpense.description}
            onChange={(e) => setNewExpense({ ...newExpense, description: e.target.value })}
            className="expense-input"
          />
          <input
            type="number"
            step="0.01"
            placeholder="Amount"
            value={newExpense.amount}
            onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })}
            className="expense-input amount-input"
          />
          <button type="submit" className="add-expense-btn">
            Add Expense
          </button>
        </form>

        {expenses.length > 0 && (
          <div className="expenses-list">
            {expenses.map((expense) => (
              <div key={expense.id} className="expense-row">
                <div className="expense-details">
                  <span className="expense-description">{expense.description}</span>
                  <span className="expense-date">{expense.date}</span>
                </div>
                <div className="expense-actions">
                  <span className="expense-amount">${expense.amount.toFixed(2)}</span>
                  <button 
                    onClick={() => deleteExpense(expense.id)} 
                    className="delete-btn"
                    aria-label="Delete expense"
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}
            <div className="expense-row total-row">
              <span className="expense-description">Additional Expenses Total</span>
              <span className="expense-amount">${totalExpenses.toFixed(2)}</span>
            </div>
          </div>
        )}

        {expenses.length === 0 && (
          <div className="empty-state">
            <p>No additional expenses recorded yet</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Budget
