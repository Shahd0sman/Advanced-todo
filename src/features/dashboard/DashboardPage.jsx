import { useState } from 'react'
import { CalendarDays, Clock, Gamepad2 } from 'lucide-react'
import { useStudyTimer } from '../timer/hooks/useStudyTimer.js'
import RoomInteractions from './components/RoomInteractions.jsx'
import StudyRoom from './components/StudyRoom.jsx'

/**
 * DashboardPage
 * Hosts the Girl's Study Room scene and connects interactive panels
 * (Timer, Calendar, Arcade Progress) while keeping timer logic separate
 * from the StudyRoom scene component.
 */
function DashboardPage() {
  const [activePanel, setActivePanel] = useState(null)
  const timer = useStudyTimer('pomodoro')

  return (
    <main className="dashboard-viewport">
      <StudyRoom
        onOpenTimer={() => setActivePanel('timer')}
        onOpenCalendar={() => setActivePanel('calendar')}
        onOpenProgress={() => setActivePanel('progress')}
        isTimerRunning={timer.isRunning}
        formattedTimer={timer.formattedTime}
      />

      <footer className="room-hud-bar" aria-label="Room controls and quick access">
        <div className="room-hud-bar__left">
          <span className="room-hud-bar__title">GIRL&apos;S STUDY ROOM</span>
          <span className="room-hud-bar__hint">
            Click the wall clock, calendar, or arcade machine in the room
          </span>
        </div>

        <div className="room-hud-bar__actions">
          <button
            type="button"
            className="pixel-btn pixel-btn--accent"
            onClick={() => setActivePanel('timer')}
          >
            <Clock size={15} aria-hidden="true" />
            {timer.isRunning ? timer.formattedTime : 'Clock'}
          </button>
          <button
            type="button"
            className="pixel-btn pixel-btn--pink"
            onClick={() => setActivePanel('calendar')}
          >
            <CalendarDays size={15} aria-hidden="true" />
            Calendar
          </button>
          <button
            type="button"
            className="pixel-btn pixel-btn--primary"
            onClick={() => setActivePanel('progress')}
          >
            <Gamepad2 size={15} aria-hidden="true" />
            Arcade
          </button>
        </div>
      </footer>

      <RoomInteractions
        activePanel={activePanel}
        onClose={() => setActivePanel(null)}
        timer={timer}
      />
    </main>
  )
}

export default DashboardPage
