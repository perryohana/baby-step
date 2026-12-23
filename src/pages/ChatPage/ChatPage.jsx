import { useNavigate } from 'react-router-dom'
import Footer from '../../components/Footer/Footer'
import ChatHeader from '../../components/ChatHeader/ChatHeader'
import ChatBubble from '../../components/ChatBubble/ChatBubble'
import ChatInputBar from '../../components/ChatInputBar/ChatInputBar'
import './ChatPage.css'

function ChatPage() {
  const navigate = useNavigate()

  return (
    <div className="chat-page">
      <ChatHeader onBack={() => navigate('/home')} />

      <main className="chat-page__main">
        <ChatBubble role="user" text="הוא לא נרדם בלילה, מה לעשות?" />
        <ChatBubble
          role="ai"
          text="בגיל הזה השינה עדיין לא סדירה. נסי ליצור טקס קצר וקבוע לפני השינה, להפחית גירויים ולוודא שנועם שבע ונינוח."
          source="מקור: משרד הבריאות"
          disclaimer="המידע אינו מחליף ייעוץ רפואי"
        />
      </main>

      <ChatInputBar />
      <Footer />
    </div>
  )
}

export default ChatPage
