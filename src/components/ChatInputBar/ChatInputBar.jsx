import Chip from '../Chip/Chip'
import './ChatInputBar.css'

const suggestions = ['כמה שעות שינה?', 'איך מרגיעים גזים?', 'מה עושים כש...']

function ChatInputBar() {
  return (
    <div className="chat-input-bar">
      <div className="chat-input-bar__inner">
        <div className="chat-input-bar__suggestions">
          <span className="chat-input-bar__suggestions-label">שאלות נפוצות:</span>
          {suggestions.map((suggestion) => (
            <Chip key={suggestion} label={suggestion} variant="suggestion" />
          ))}
        </div>
        <form className="chat-input-bar__form" onSubmit={(event) => event.preventDefault()}>
          <label className="chat-input-bar__field">
            <span className="chat-input-bar__sr-label">כתבי כאן שאלה</span>
            <input className="chat-input-bar__input" type="text" placeholder="כתבי כאן שאלה..." />
          </label>
          <button type="submit" className="chat-input-bar__send" aria-label="שליחה">
            <span className="material-symbols-outlined" aria-hidden="true">
              arrow_back
            </span>
          </button>
        </form>
      </div>
    </div>
  )
}

export default ChatInputBar
