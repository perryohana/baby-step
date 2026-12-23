import './GrowthSpurtCard.css'

function GrowthSpurtCard({ eyebrow, title, badge, percent, startLabel, endLabel }) {
  return (
    <article className="growth-spurt-card">
      <div className="growth-spurt-card__top">
        <div className="growth-spurt-card__titles">
          <span className="growth-spurt-card__eyebrow">{eyebrow}</span>
          <span className="growth-spurt-card__title">{title}</span>
        </div>
        <span className="growth-spurt-card__badge">{badge}</span>
      </div>
      <div className="growth-spurt-card__progress">
        <div className="growth-spurt-card__track">
          <div className="growth-spurt-card__fill" style={{ width: `${percent}%` }} />
          <div className="growth-spurt-card__knob" />
        </div>
        <div className="growth-spurt-card__range">
          <span>{startLabel}</span>
          <span>{endLabel}</span>
        </div>
      </div>
    </article>
  )
}

export default GrowthSpurtCard
