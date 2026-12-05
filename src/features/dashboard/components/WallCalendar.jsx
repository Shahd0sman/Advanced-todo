/**
 * WallCalendar
 * Physical hanging calendar mounted next to the wall clock.
 * Shows the current month and day directly on its pixel artwork.
 * Clicking opens the Calendar Panel.
 */
function WallCalendar({ onOpenCalendar }) {
  const today = new Date()
  const monthShort = today.toLocaleString('en-US', { month: 'short' }).toUpperCase()
  const dayNumber = today.getDate()

  return (
    <button
      type="button"
      className="room-interactive room-calendar"
      onClick={onOpenCalendar}
      aria-label="Open monthly wall calendar"
    >
      <span className="room-tooltip">Wall Calendar</span>

      <div className="room-calendar__frame">
        <svg
          viewBox="0 0 24 26"
          className="pixel-art room-calendar__sprite"
          shapeRendering="crispEdges"
          aria-hidden="true"
        >
          {/* Hanging String & Nail */}
          <rect x="11" y="0" width="2" height="2" fill="#42352F" />
          <rect x="8" y="2" width="8" height="1" fill="#7A5A3E" />

          {/* Calendar Outer Border */}
          <rect x="2" y="3" width="20" height="22" fill="#42352F" />

          {/* Dusty Pink Header Band */}
          <rect x="3" y="4" width="18" height="6" fill="#DDA6A0" />
          {/* Metal Rings */}
          <rect x="6" y="2" width="2" height="3" fill="#E9C46A" />
          <rect x="16" y="2" width="2" height="3" fill="#E9C46A" />

          {/* Cream Paper Body */}
          <rect x="3" y="10" width="18" height="14" fill="#F6F0E6" />
          <rect x="3" y="23" width="18" height="1" fill="#E8DEC9" />

          {/* Tiny Decorative Grid Dots */}
          <rect x="5" y="20" width="2" height="1" fill="#A3B18A" />
          <rect x="9" y="20" width="2" height="1" fill="#A3B18A" />
          <rect x="13" y="20" width="2" height="1" fill="#E9C46A" />
          <rect x="17" y="20" width="2" height="1" fill="#A3B18A" />
        </svg>

        <span className="room-calendar__month">{monthShort}</span>
        <span className="room-calendar__day">{dayNumber}</span>
      </div>
    </button>
  )
}

export default WallCalendar
