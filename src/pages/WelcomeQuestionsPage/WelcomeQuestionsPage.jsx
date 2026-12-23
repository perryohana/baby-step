import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import ProgressBar from '../../components/ProgressBar/ProgressBar'
import Chip from '../../components/Chip/Chip'
import FormField from '../../components/FormField/FormField'
import './WelcomeQuestionsPage.css'

const roles = ['אמא', 'אבא', 'סבתא/סבא']
const genders = ['בן', 'בת']

function WelcomeQuestionsPage() {
  const navigate = useNavigate()
  const [role, setRole] = useState(null)
  const [gender, setGender] = useState('בן')

  return (
    <div className="welcome-page">
      <Navbar sticky={false}>
        <h1 className="welcome-page__topbar-title">נעים להכיר</h1>
      </Navbar>

      <div className="welcome-page__progress">
        <ProgressBar stepLabel="שלב 2 מתוך 3" percent={66} />
      </div>

      <main className="welcome-page__main">
        <form className="welcome-page__form" onSubmit={(event) => event.preventDefault()}>
          <div className="welcome-page__avatar-block">
            <h2 className="welcome-page__heading">נעים להכיר</h2>
            <div className="welcome-page__avatar" aria-hidden="true">
              <span className="material-symbols-outlined welcome-page__avatar-icon">
                add_a_photo
              </span>
            </div>
            <span className="welcome-page__avatar-label">הוספת תמונת פרופיל (אופציונלי)</span>
          </div>

          <div className="welcome-page__fields">
            <fieldset className="welcome-page__fieldset">
              <legend className="welcome-page__legend">
                מי המשתמש? <span className="welcome-page__required" aria-label="שדה חובה">*</span>
              </legend>
              <div className="welcome-page__role-grid">
                {roles.map((item) => (
                  <Chip
                    key={item}
                    label={item}
                    selected={role === item}
                    onClick={() => setRole(item)}
                  />
                ))}
              </div>
            </fieldset>

            <div className="welcome-page__two-columns">
              <FormField label="איך קוראים לך?" placeholder="השם שלך" />
              <FormField label="שם הילד/ה" placeholder="שם הילד/ה" />
            </div>

            <div className="welcome-page__two-columns">
              <div className="welcome-page__gender">
                <span className="welcome-page__gender-label">מין הילד/ה</span>
                <div className="welcome-page__gender-grid">
                  {genders.map((item) => (
                    <Chip
                      key={item}
                      label={item}
                      selected={gender === item}
                      onClick={() => setGender(item)}
                    />
                  ))}
                </div>
              </div>

              <FormField
                label="תאריך לידה (גיל הילד/ה)"
                placeholder="בחירת תאריך לידה"
                required
                icon="calendar_today"
                hint="נשתמש בתאריך כדי להתאים את התוכן לגיל, שבוע אחרי שבוע"
              />
            </div>

            <div className="welcome-page__add-child">
              <button type="button" className="welcome-page__add-child-button">
                + הוספת ילד/ה נוסף/ת
              </button>
            </div>
          </div>

          <div className="welcome-page__cta">
            <button
              type="button"
              className="welcome-page__continue"
              onClick={() => navigate('/home')}
            >
              המשך
            </button>
            <p className="welcome-page__required-note">
              <span className="welcome-page__required">*</span> שדות חובה
            </p>
          </div>
        </form>
      </main>
      <Footer />
    </div>
  )
}

export default WelcomeQuestionsPage
