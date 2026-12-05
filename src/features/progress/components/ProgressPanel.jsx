import { CheckSquare, Clock, Flame, Gamepad2, Star, X } from 'lucide-react'
import {
  MOCK_ACHIEVEMENTS,
  MOCK_PROGRESS_STATS,
  RANK_SYSTEM,
} from '../data/mockProgress.js'
import AchievementList from './AchievementList.jsx'
import RankProgress from './RankProgress.jsx'
import './ProgressPanel.css'

function getCurrentRank(level) {
  const unlocked = RANK_SYSTEM.filter((rank) => level >= rank.minLevel)
  return unlocked[unlocked.length - 1] || RANK_SYSTEM[0]
}

function ProgressPanel({ onClose }) {
  const { level, currentXp, nextLevelXp, completedTasks, focusHours, currentStreak } =
    MOCK_PROGRESS_STATS
  const xpPercent = Math.min(100, Math.round((currentXp / nextLevelXp) * 100))
  const currentRank = getCurrentRank(level)

  return (
    <div
      className="pixel-panel-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="progress-panel-title"
      onClick={onClose}
    >
      <div className="pixel-panel pixel-panel--wide" onClick={(e) => e.stopPropagation()}>
        <header className="pixel-panel__header">
          <div className="pixel-panel__title-group">
            <Gamepad2 size={18} aria-hidden="true" />
            <h2 id="progress-panel-title" className="pixel-panel__title">
              ARCADE PROGRESS
            </h2>
          </div>
          <button
            type="button"
            className="pixel-btn pixel-btn--icon"
            onClick={onClose}
            aria-label="Close progress panel"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </header>

        <div className="pixel-panel__body">
          <div className="progress-hero">
            <div className="progress-hero__top">
              <span className="progress-level-badge">
                <Star size={14} aria-hidden="true" />
                LVL {level}
              </span>
              <span className="progress-rank-tag">Rank: {currentRank.name}</span>
            </div>

            <div className="xp-bar-header">
              <span>XP PROGRESS</span>
              <span>
                {currentXp} / {nextLevelXp} XP ({xpPercent}%)
              </span>
            </div>
            <div
              className="xp-bar-track"
              role="progressbar"
              aria-valuenow={xpPercent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="xp-bar-fill" style={{ width: `${xpPercent}%` }} />
            </div>
          </div>

          <div className="progress-stats-grid">
            <div className="progress-stat-box">
              <span className="progress-stat-box__icon">
                <CheckSquare size={18} aria-hidden="true" />
              </span>
              <span className="progress-stat-box__value">{completedTasks}</span>
              <span className="progress-stat-box__label">Completed Tasks</span>
            </div>

            <div className="progress-stat-box">
              <span className="progress-stat-box__icon">
                <Clock size={18} aria-hidden="true" />
              </span>
              <span className="progress-stat-box__value">{focusHours}h</span>
              <span className="progress-stat-box__label">Focus Hours</span>
            </div>

            <div className="progress-stat-box">
              <span className="progress-stat-box__icon">
                <Flame size={18} aria-hidden="true" />
              </span>
              <span className="progress-stat-box__value">{currentStreak}d</span>
              <span className="progress-stat-box__label">Current Streak</span>
            </div>
          </div>

          <RankProgress
            ranks={RANK_SYSTEM}
            currentLevel={level}
            currentRankId={currentRank.id}
          />

          <AchievementList achievements={MOCK_ACHIEVEMENTS} />
        </div>
      </div>
    </div>
  )
}

export default ProgressPanel
