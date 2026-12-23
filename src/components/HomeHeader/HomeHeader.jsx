import Chip from '../Chip/Chip'
import './HomeHeader.css'

export const categories = ['היום', 'חשוב לדעת', 'קפיצות גדילה', 'מדריכים', 'רגע בשבילך']

function HomeHeader({ onChatClick, selectedCategory = categories[0], onCategorySelect }) {
  return (
    <header className="home-header">
      <div className="home-header__inner">
        <div className="home-header__row">
          <div className="home-header__context">
            <div className="home-header__avatar" aria-label="אווטאר של נועם">
              נ
            </div>
            <div className="home-header__child">
              <span className="home-header__role">אמא של</span>
              <button type="button" className="home-header__child-name">
                <span>נועם, בן 7 שבועות</span>
                <span className="material-symbols-outlined" aria-hidden="true">
                  expand_more
                </span>
              </button>
            </div>
          </div>

          <div className="home-header__actions">
            <div className="home-header__trial">
              <span className="home-header__trial-text">נותרו 14 ימי ניסיון</span>
              <a href="#plans" className="home-header__trial-link">
                לבחירת מסלול
              </a>
            </div>
            <button type="button" className="home-header__icon-button" aria-label="חיפוש">
              <span className="material-symbols-outlined" aria-hidden="true">
                search
              </span>
            </button>
            <button type="button" className="home-header__chat-button" onClick={onChatClick}>
              <span
                className="material-symbols-outlined home-header__chat-icon"
                aria-hidden="true"
              >
                chat_bubble
              </span>
              <span>שאלי את Baby Step</span>
            </button>
          </div>
        </div>

        <nav className="home-header__chips" aria-label="קטגוריות תוכן">
          {categories.map((category) => (
            <Chip
              key={category}
              label={category}
              selected={category === selectedCategory}
              onClick={() => onCategorySelect?.(category)}
            />
          ))}
        </nav>
      </div>
    </header>
  )
}

export default HomeHeader
