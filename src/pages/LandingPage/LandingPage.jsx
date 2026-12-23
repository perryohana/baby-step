import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import Logo from '../../components/Logo/Logo'
import LoginButton from '../../components/LoginButton/LoginButton'
import './LandingPage.css'

function LandingPage() {
  const navigate = useNavigate()
  const goToWelcome = () => navigate('/welcome-questions')

  return (
    <div className="landing-page">
      <Navbar />
      <main className="landing-page__main">
        <section className="landing-page__hero">
          <img
            src="/images/welcome-hero.png"
            alt="יד של אמא ויד של אבא מערסלות יחד תינוק ישן ועטוף באור טבעי ורך"
          />
        </section>

        <section className="landing-page__panel">
          <div className="landing-page__content">
            <div className="landing-page__intro">
              <Logo />
              <h1 className="landing-page__title">ברוכים הבאים ל-Baby Step</h1>
              <p className="landing-page__subtitle">
                הליווי האישי שלך בשנים הראשונות
                <br />
                שבוע אחרי שבוע
              </p>
            </div>

            <div className="landing-page__buttons">
              <LoginButton provider="apple" onClick={goToWelcome} />
              <LoginButton provider="google" onClick={goToWelcome} />
            </div>

            <div className="landing-page__legal">
              <p className="landing-page__trial">21 ימי ניסיון חינם, ללא התחייבות, ביטול בכל עת</p>
              <a href="#terms" className="landing-page__terms">
                תנאי שימוש ומדיניות פרטיות
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default LandingPage
