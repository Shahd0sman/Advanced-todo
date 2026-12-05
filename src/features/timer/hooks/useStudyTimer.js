import { useEffect, useState } from 'react'

export const TIMER_MODES = [
  { id: 'focus', label: 'Focus', defaultMinutes: 45, hint: 'Deep uninterrupted study' },
  { id: 'pomodoro', label: 'Pomodoro', defaultMinutes: 25, hint: 'Classic 25m sprint' },
  { id: 'custom', label: 'Custom', defaultMinutes: 15, hint: 'Pick your own minutes' },
  { id: 'break', label: 'Break', defaultMinutes: 5, hint: 'Stretch & grab warm tea' },
]

function getDefaultSeconds(modeId, customMinutes) {
  if (modeId === 'custom') {
    return customMinutes * 60
  }
  const found = TIMER_MODES.find((item) => item.id === modeId)
  return (found ? found.defaultMinutes : 25) * 60
}

export function formatTimerDisplay(totalSeconds) {
  const safeSeconds = Math.max(0, totalSeconds)
  const minutes = Math.floor(safeSeconds / 60)
  const seconds = safeSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

export function useStudyTimer(initialMode = 'pomodoro') {
  const [mode, setMode] = useState(initialMode)
  const [customMinutes, setCustomMinutes] = useState(15)
  const [secondsLeft, setSecondsLeft] = useState(() => getDefaultSeconds(initialMode, 15))
  const [isRunning, setIsRunning] = useState(false)

  const isActive = isRunning && secondsLeft > 0

  useEffect(() => {
    if (!isActive) {
      return undefined
    }

    const intervalId = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1))
    }, 1000)

    return () => window.clearInterval(intervalId)
  }, [isActive])

  const selectMode = (nextMode) => {
    setIsRunning(false)
    setMode(nextMode)
    setSecondsLeft(getDefaultSeconds(nextMode, customMinutes))
  }

  const updateCustomMinutes = (nextMinutes) => {
    const clamped = Math.max(1, Math.min(120, Number(nextMinutes) || 1))
    setCustomMinutes(clamped)
    if (mode === 'custom') {
      setIsRunning(false)
      setSecondsLeft(clamped * 60)
    }
  }

  const start = () => {
    if (secondsLeft === 0) {
      setSecondsLeft(getDefaultSeconds(mode, customMinutes))
    }
    setIsRunning(true)
  }

  const pause = () => {
    setIsRunning(false)
  }

  const reset = () => {
    setIsRunning(false)
    setSecondsLeft(getDefaultSeconds(mode, customMinutes))
  }

  const currentModeConfig = TIMER_MODES.find((item) => item.id === mode) || TIMER_MODES[1]

  return {
    mode,
    customMinutes,
    secondsLeft,
    formattedTime: formatTimerDisplay(secondsLeft),
    isRunning: isActive,
    isFinished: secondsLeft === 0,
    currentModeConfig,
    selectMode,
    updateCustomMinutes,
    start,
    pause,
    reset,
  }
}
