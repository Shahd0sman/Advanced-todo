import { CalendarDays, X } from 'lucide-react'
import './CalendarPanel.css'

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function CalendarPanel({ onClose }) {
  const today = new Date()
  const year = today.getFullYear()
  const monthIndex = today.getMonth()
  const currentDay = today.getDate()

  const monthLabel = today.toLocaleString('en-US', {
    month: 'long',
    year: 'numeric',
  })

  const firstDayOffset = new Date(year, monthIndex, 1).getDay()
  const totalDays = new Date(year, monthIndex + 1, 0).getDate()

  const cells = [
    ...Array.from({ length: firstDayOffset }, (_, index) => ({
      key: `empty-${index}`,
      day: null,
    })),
    ...Array.from({ length: totalDays }, (_, index) => ({
      key: `day-${index + 1}`,
      day: index + 1,
    })),
  ]

  return (
    <div
      className="pixel-panel-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="calendar-panel-title"
      onClick={onClose}
    >
      <div className="pixel-panel" onClick={(e) => e.stopPropagation()}>
        <header className="pixel-panel__header">
          <div className="pixel-panel__title-group">
            <CalendarDays size={18} aria-hidden="true" />
            <h2 id="calendar-panel-title" className="pixel-panel__title">
              WALL CALENDAR
            </h2>
          </div>
          <button
            type="button"
            className="pixel-btn pixel-btn--icon"
            onClick={onClose}
            aria-label="Close calendar panel"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </header>

        <div className="pixel-panel__body">
          <div className="calendar-banner">
            <h3 className="calendar-banner__month">{monthLabel}</h3>
            <span className="calendar-banner__today-pill">
              Today: {today.toLocaleString('en-US', { month: 'short' })} {currentDay}
            </span>
          </div>

          <div className="calendar-grid">
            {WEEKDAYS.map((weekday) => (
              <div key={weekday} className="calendar-weekday">
                {weekday}
              </div>
            ))}

            {cells.map((cell) => {
              if (!cell.day) {
                return <div key={cell.key} className="calendar-day calendar-day--empty" />
              }

              const isToday = cell.day === currentDay
              return (
                <div
                  key={cell.key}
                  className={`calendar-day ${isToday ? 'calendar-day--today' : ''}`}
                  aria-current={isToday ? 'date' : undefined}
                >
                  {cell.day}
                  {isToday && <span className="calendar-day__dot" aria-hidden="true" />}
                </div>
              )
            })}
          </div>

          <p className="calendar-footer-note">
            Today is marked on your wall calendar. Schedule & task pinning coming soon!
          </p>
        </div>
      </div>
    </div>
  )
}

export default CalendarPanel
