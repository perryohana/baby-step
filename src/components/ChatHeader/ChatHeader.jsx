import './ChatHeader.css'

function ChatHeader({ onBack }) {
  return (
    <header className="chat-header">
      <div className="chat-header__inner">
        <button
          type="button"
          className="chat-header__back"
          aria-label="חזרה למסך הבית"
          onClick={onBack}
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            arrow_forward
          </span>
        </button>
        <div className="chat-header__avatar" aria-label="אווטאר של נועם">
          נ
        </div>
        <div className="chat-header__titles">
          <h1 className="chat-header__title">צ׳אט עם Baby Step</h1>
          <span className="chat-header__subtitle">נועם, בן 7 שבועות</span>
        </div>
      </div>
    </header>
  )
}

export default ChatHeader
