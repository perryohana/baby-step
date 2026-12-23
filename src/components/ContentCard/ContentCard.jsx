import './ContentCard.css'

function ContentCard({ variant = 'interactive', image, alt, eyebrow, title, text, source }) {
  if (variant === 'week') {
    return (
      <article className="content-card content-card--week">
        <div className="content-card__week-image">
          <img src={image} alt={alt} />
        </div>
        <div className="content-card__week-body">
          {eyebrow && <span className="content-card__eyebrow">{eyebrow}</span>}
          <h3 className="content-card__week-title">{title}</h3>
          <p className="content-card__text">{text}</p>
        </div>
      </article>
    )
  }

  return (
    <a href="#card" className="content-card content-card--interactive">
      {image && (
        <div className="content-card__image">
          <img src={image} alt={alt} />
        </div>
      )}
      {eyebrow && <span className="content-card__eyebrow">{eyebrow}</span>}
      <h3 className="content-card__title">{title}</h3>
      <p className="content-card__text content-card__text--sm">{text}</p>
      {source && (
        <span className="content-card__source">
          <span className="material-symbols-outlined content-card__source-icon" aria-hidden="true">
            link
          </span>
          {source}
        </span>
      )}
    </a>
  )
}

export default ContentCard
