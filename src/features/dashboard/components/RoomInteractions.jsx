import { useEffect } from 'react'
import CalendarPanel from '../../calendar/components/CalendarPanel.jsx'
import ProgressPanel from '../../progress/components/ProgressPanel.jsx'
import TimerPanel from '../../timer/components/TimerPanel.jsx'

/**
 * RoomInteractions
 * Renders whichever interactive room panel is currently active
 * and supports closing with the Escape key.
 */
function RoomInteractions({ activePanel, onClose, timer }) {
  useEffect(() => {
    if (!activePanel) {
      return undefined
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activePanel, onClose])

  if (activePanel === 'timer') {
    return <TimerPanel timer={timer} onClose={onClose} />
  }

  if (activePanel === 'calendar') {
    return <CalendarPanel onClose={onClose} />
  }

  if (activePanel === 'progress') {
    return <ProgressPanel onClose={onClose} />
  }

  return null
}

export default RoomInteractions
