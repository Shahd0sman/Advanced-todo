import { Crown, Lock } from 'lucide-react'

function RankProgress({ ranks, currentLevel, currentRankId }) {
  return (
    <section className="progress-section">
      <h3 className="progress-section__heading">RANK SYSTEM</h3>
      <div className="rank-ladder">
        {ranks.map((rank, index) => {
          const isUnlocked = currentLevel >= rank.minLevel
          const isCurrent = rank.id === currentRankId

          return (
            <div
              key={rank.id}
              className={`rank-item ${isUnlocked ? 'rank-item--unlocked' : ''} ${
                isCurrent ? 'rank-item--current' : ''
              }`}
            >
              <span className="rank-item__name">
                {index + 1}. {rank.name}
              </span>
              <span className="rank-item__level">
                {isCurrent ? (
                  <Crown size={14} aria-label="Current rank" />
                ) : isUnlocked ? (
                  `Lv.${rank.minLevel}+`
                ) : (
                  <Lock size={13} aria-label={`Unlocks at level ${rank.minLevel}`} />
                )}
              </span>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default RankProgress
