import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Footer from '../../components/Footer/Footer'
import HomeHeader, { categories } from '../../components/HomeHeader/HomeHeader'
import SectionHeader from '../../components/SectionHeader/SectionHeader'
import GrowthSpurtCard from '../../components/GrowthSpurtCard/GrowthSpurtCard'
import ContentCard from '../../components/ContentCard/ContentCard'
import './HomePage.css'

const recommendations = [
  {
    image: '/images/rec-sleep.png',
    alt: 'חדר שינה רגוע לתינוק',
    title: 'שינה',
    text: 'עמעמי את האורות וצרי טקס ערב קצר שחוזר על עצמו.',
  },
  {
    image: '/images/rec-feeding.png',
    alt: 'אם מחזיקה את יד תינוקה',
    title: 'האכלה',
    text: 'שימי לב לתנועות הפה והידיים כדי לזהות רעב מוקדם.',
  },
  {
    image: '/images/rec-tummy.png',
    alt: 'תינוק על שמיכת פעילות',
    title: 'זמן בטן',
    text: 'התחילי ב־3–5 דקות רגועות על שמיכה רכה כשנועם ערני.',
  },
]

const recipes = [
  {
    image: '/images/recipe-oats.png',
    alt: 'שייק שיבולת שועל ותמרים בכוס קרמיקה',
    title: 'שייק שיבולת שועל ותמרים',
    text: 'מהיר להכנה ביד אחת, משביע ומחזיר אנרגיה בבוקר.',
  },
  {
    image: '/images/recipe-bites.png',
    alt: 'כדורי אנרגיה מטחינה ושקדים',
    title: 'כדורי טחינה ושקדים',
    text: 'נשנוש מזין שאפשר להכין מראש ולאכול ליד ההאכלות.',
  },
  {
    image: '/images/recipe-tea.png',
    alt: 'כוס חליטת קמומיל ושומר חמימה',
    title: 'חליטת קמומיל ושומר',
    text: 'משקה חמים ומרגיע שתומך בנוזלים ובמנוחה שלך.',
  },
]

const importantInfo = [
  {
    eyebrow: 'בטיחות',
    title: 'שינה בטוחה',
    text: 'משכיבים על הגב, על מזרן יציב וללא כריות או שמיכות רפויות במיטה.',
  },
  {
    eyebrow: 'בריאות',
    title: 'חום אצל תינוקות',
    text: 'מתחת לגיל 3 חודשים, חום מעל 38 מעלות מחייב פנייה לרופא/ה.',
  },
  {
    eyebrow: 'מעקב',
    title: 'ביקור טיפת חלב',
    text: 'בדיקת השקילה הבאה של נועם מתקרבת — כדאי לקבוע תור מראש.',
  },
]

const guides = [
  {
    eyebrow: 'מדריך קצר',
    title: 'אמבטיה ראשונה',
    text: 'מים פושרים, אחיזה בטוחה וכמה דקות רגועות — צעד אחר צעד.',
  },
  {
    eyebrow: 'מדריך קצר',
    title: 'החתלה נכונה',
    text: 'איך מחליפים חיתול בנוחות, בלי לחץ וגם באמצע הלילה.',
  },
  {
    eyebrow: 'מדריך קצר',
    title: 'בניית שגרת ערב',
    text: 'טקס קבוע ופשוט שעוזר לנועם להבין שמתקרב זמן שינה.',
  },
]

const forYou = [
  {
    eyebrow: 'רגע בשבילך',
    title: 'דקת נשימה',
    text: 'שאיפה איטית, נשיפה ארוכה — דקה אחת שמרגיעה את הגוף.',
  },
  {
    eyebrow: 'רגע בשבילך',
    title: 'מתיחה קלה לגב',
    text: 'שחרור עדין לכתפיים ולגב התחתון אחרי הרבה החזקות והנקות.',
  },
  {
    eyebrow: 'רגע בשבילך',
    title: 'כוס תה בשקט',
    text: 'חמש דקות לעצמך כשנועם ישן — גם זה חלק מהטיפול בו.',
  },
]

function HomePage() {
  const navigate = useNavigate()
  const [selectedCategory, setSelectedCategory] = useState(categories[0])
  const showSection = (category) =>
    selectedCategory === 'היום' || selectedCategory === category

  return (
    <div className="home-page">
      <HomeHeader
        onChatClick={() => navigate('/chat')}
        selectedCategory={selectedCategory}
        onCategorySelect={setSelectedCategory}
      />

      <main className="home-page__main">
        {showSection('קפיצות גדילה') && (
          <section className="home-page__section">
            <SectionHeader title="קפיצת גדילה" />
            <GrowthSpurtCard
              eyebrow="מה קורה עכשיו"
              title="הקפיצה הבאה בעוד 5 ימים"
              badge="נועם עכשיו"
              percent={50}
              startLabel="שבוע 6"
              endLabel="שבוע 8"
            />
          </section>
        )}

        {showSection('היום') && (
          <section className="home-page__section">
            <SectionHeader title="מה צפוי השבוע" action="לראות הכל" />
            <ContentCard
              variant="week"
              image="/images/week7.png"
              alt="תינוק בן 7 שבועות מביט בסקרנות"
              eyebrow="שבוע 7 · התפתחות"
              title="שבוע 7: יותר קשר וסקרנות"
              text="השבוע נועם מתחיל להגיב יותר לקולות ולפנים מוכרות, לחייך בתגובה ולהשמיע קולות קטנים."
            />
          </section>
        )}

        {showSection('היום') && (
          <section className="home-page__section">
            <SectionHeader title="המלצות להיום" />
            <div className="home-page__grid">
              {recommendations.map((item) => (
                <ContentCard key={item.title} {...item} />
              ))}
            </div>
          </section>
        )}

        {showSection('חשוב לדעת') && (
          <section className="home-page__section">
            <SectionHeader title="חשוב לדעת" />
            <div className="home-page__grid">
              {importantInfo.map((item) => (
                <ContentCard key={item.title} {...item} />
              ))}
            </div>
          </section>
        )}

        {showSection('מדריכים') && (
          <section className="home-page__section">
            <SectionHeader title="מדריכים" />
            <div className="home-page__grid">
              {guides.map((item) => (
                <ContentCard key={item.title} {...item} />
              ))}
            </div>
          </section>
        )}

        {showSection('רגע בשבילך') && (
          <section className="home-page__section">
            <SectionHeader title="רגע בשבילך" />
            <div className="home-page__grid">
              {forYou.map((item) => (
                <ContentCard key={item.title} {...item} />
              ))}
            </div>
          </section>
        )}

        {showSection('היום') && (
          <section className="home-page__section">
            <SectionHeader title="מתכון לשלב" subtitle="טעימות מתחילות לרוב מגיל 6 חודשים" />
            <div className="home-page__grid">
              {recipes.map((item) => (
                <ContentCard key={item.title} {...item} />
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  )
}

export default HomePage
