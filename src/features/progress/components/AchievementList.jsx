import { Award, BookOpen, CheckCircle2, Clock, Coffee, Flame, Lock, Trophy } from 'lucide-react'

const ICON_MAP = {
  book: BookOpen,
  clock: Clock,
  flame: Flame,
  coffee: Coffee,
  check: CheckCircle2,
  trophy: Trophy,
}

function AchievementList({ achievements }) {
  return (
    <section className="progress-section">
      <h3 className="progress-section__heading">ACHIEVEMENTS</h3>
      <div className="achievement-list">
        {achievements.map((achievement) => {
          const IconComponent = achievement.unlocked
            ? ICON_MAP[achievement.icon] || Award
            : Lock

          return (
            <article
              key={achievement.id}
              className={`achievement-card ${
                achievement.unlocked ? '' : 'achievement-card--locked'
              }`}
            >
              <div className="achievement-card__badge">
                <IconComponent size={18} aria-hidden="true" />
              </div>
              <div className="achievement-card__info">
                <h4 className="achievement-card__title">{achievement.title}</h4>
                <p className="achievement-card__desc">{achievement.description}</p>
              </div>
              <span className="achievement-card__xp">+{achievement.xp} XP</span>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default AchievementList
