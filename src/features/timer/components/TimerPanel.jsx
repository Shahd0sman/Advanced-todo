import { Clock, Minus, Pause, Play, Plus, RotateCcw, X } from 'lucide-react'
import { TIMER_MODES } from '../hooks/useStudyTimer.js'
import './TimerPanel.css'

function TimerPanel({ timer, onClose }) {
  const {
    mode,
    customMinutes,
    formattedTime,
    isRunning,
    isFinished,
    currentModeConfig,
    selectMode,
    updateCustomMinutes,
    start,
    pause,
    reset,
  } = timer

  return (
    <div
      className="pixel-panel-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="timer-panel-title"
      onClick={onClose}
    >
      <div className="pixel-panel" onClick={(e) => e.stopPropagation()}>
        <header className="pixel-panel__header">
          <div className="pixel-panel__title-group">
            <Clock size={18} aria-hidden="true" />
            <h2 id="timer-panel-title" className="pixel-panel__title">
              STUDY CLOCK
            </h2>
          </div>
          <button
            type="button"
            className="pixel-btn pixel-btn--icon"
            onClick={onClose}
            aria-label="Close timer panel"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </header>

        <div className="pixel-panel__body">
          <div className="timer-tabs" role="tablist" aria-label="Timer modes">
            {TIMER_MODES.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={mode === tab.id}
                className={`timer-tab ${mode === tab.id ? 'timer-tab--active' : ''}`}
                onClick={() => selectMode(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="timer-screen">
            <div className="timer-screen__mode">
              {currentModeConfig.label} Timer {isRunning ? '• Running' : ''}
            </div>
            <div className="timer-screen__digits" aria-live="polite">
              {formattedTime}
            </div>
            <p className="timer-screen__hint">{currentModeConfig.hint}</p>
          </div>

          {mode === 'custom' && (
            <div className="timer-custom-row">
              <span className="timer-custom-row__label">Duration (min):</span>
              <button
                type="button"
                className="pixel-btn pixel-btn--icon"
                onClick={() => updateCustomMinutes(customMinutes - 5)}
                aria-label="Decrease custom minutes by 5"
              >
                <Minus size={14} aria-hidden="true" />
              </button>
              <input
                type="number"
                min="1"
                max="120"
                value={customMinutes}
                onChange={(e) => updateCustomMinutes(e.target.value)}
                className="timer-custom-row__input"
                aria-label="Custom timer minutes"
              />
              <button
                type="button"
                className="pixel-btn pixel-btn--icon"
                onClick={() => updateCustomMinutes(customMinutes + 5)}
                aria-label="Increase custom minutes by 5"
              >
                <Plus size={14} aria-hidden="true" />
              </button>
            </div>
          )}

          <div className="timer-controls">
            <button
              type="button"
              className="pixel-btn pixel-btn--primary"
              onClick={start}
              disabled={isRunning}
            >
              <Play size={16} aria-hidden="true" />
              Start
            </button>
            <button
              type="button"
              className="pixel-btn pixel-btn--accent"
              onClick={pause}
              disabled={!isRunning}
            >
              <Pause size={16} aria-hidden="true" />
              Pause
            </button>
            <button type="button" className="pixel-btn" onClick={reset}>
              <RotateCcw size={16} aria-hidden="true" />
              Reset
            </button>
          </div>

          {isFinished && (
            <div className="timer-status-banner">
              Session complete! Great focus work.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default TimerPanel
