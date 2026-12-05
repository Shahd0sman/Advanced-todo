import { useEffect, useState } from 'react'

/**
 * WallClock
 * Large pixel-art wall clock behind the desk.
 * Displays real-time clock hands and shows a small badge when a study timer is active.
 * Clicking opens the Timer Panel.
 */
function WallClock({ onOpenTimer, isTimerRunning, formattedTimer }) {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15000)
    return () => window.clearInterval(id)
  }, [])

  const hours = now.getHours() % 12
  const minutes = now.getMinutes()
  const minuteAngle = minutes * 6
  const hourAngle = hours * 30 + minutes * 0.5

  return (
    <button
      type="button"
      className="room-interactive room-clock"
      onClick={onOpenTimer}
      aria-label="Open study timer panel"
    >
      <span className="room-tooltip">Study Clock • Timer</span>

      <svg
        viewBox="0 0 28 30"
        className="pixel-art room-clock__sprite"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        {/* Outer Dark Brown Frame */}
        <rect x="6" y="2" width="16" height="24" fill="#42352F" />
        <rect x="4" y="4" width="20" height="20" fill="#42352F" />
        <rect x="2" y="6" width="24" height="16" fill="#42352F" />

        {/* Warm Wood Clock Rim */}
        <rect x="7" y="3" width="14" height="22" fill="#9B7653" />
        <rect x="5" y="5" width="18" height="18" fill="#9B7653" />
        <rect x="3" y="7" width="22" height="14" fill="#9B7653" />

        {/* Soft Yellow Inner Brass Trim */}
        <rect x="7" y="5" width="14" height="18" fill="#E9C46A" />
        <rect x="5" y="7" width="18" height="14" fill="#E9C46A" />

        {/* Cream Clock Face */}
        <rect x="8" y="6" width="12" height="16" fill="#F6F0E6" />
        <rect x="6" y="8" width="16" height="12" fill="#F6F0E6" />

        {/* Pixel Hour Markers (12, 3, 6, 9) */}
        <rect x="13" y="7" width="2" height="2" fill="#42352F" />
        <rect x="13" y="19" width="2" height="2" fill="#42352F" />
        <rect x="7" y="13" width="2" height="2" fill="#42352F" />
        <rect x="19" y="13" width="2" height="2" fill="#42352F" />

        {/* Clock Hands */}
        <g transform={`rotate(${hourAngle} 14 14)`}>
          <rect x="13" y="9" width="2" height="5" fill="#42352F" />
        </g>
        <g transform={`rotate(${minuteAngle} 14 14)`}>
          <rect x="13" y="7" width="1" height="7" fill="#BA807A" />
        </g>

        {/* Center Pin */}
        <rect x="13" y="13" width="2" height="2" fill="#E9C46A" />

        {/* Cute Small Pendulum Tip */}
        <rect x="13" y="26" width="2" height="2" fill="#42352F" />
        <rect x="12" y="27" width="4" height="2" fill="#E9C46A" />
      </svg>

      {isTimerRunning && (
        <span className="room-clock__live-badge">{formattedTimer}</span>
      )}
    </button>
  )
}

export default WallClock
