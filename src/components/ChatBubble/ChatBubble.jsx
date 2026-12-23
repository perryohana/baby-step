import './ChatBubble.css'

function ChatBubble({ role = 'user', text, source, disclaimer }) {
  if (role === 'ai') {
    return (
      <div className="chat-bubble chat-bubble--ai">
        <article className="chat-bubble__card">
          <p className="chat-bubble__text">{text}</p>
          {source && (
            <footer className="chat-bubble__source">
              <span className="material-symbols-outlined chat-bubble__source-icon" aria-hidden="true">
                link
              </span>
              <a href="#source" className="chat-bubble__source-link">
                {source}
              </a>
            </footer>
          )}
        </article>
        {disclaimer && <span className="chat-bubble__disclaimer">{disclaimer}</span>}
      </div>
    )
  }

  return (
    <div className="chat-bubble chat-bubble--user">
      <p className="chat-bubble__text">{text}</p>
    </div>
  )
}

export default ChatBubble
