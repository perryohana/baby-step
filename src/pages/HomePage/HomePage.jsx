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
    image: '/images/rec-sleep.png',
    alt: 'חדר שינה רגוע לתינוק',
    title: 'שינה בטוחה',
    text: 'משכיבים על הגב, על מזרן יציב וללא כריות או שמיכות רפויות במיטה.',
  },
  {
    image: '/images/week7.png',
    alt: 'תינוק שוכב ומביט למעלה',
    title: 'חום אצל תינוקות',
    text: 'מתחת לגיל 3 חודשים, חום מעל 38 מעלות מחייב פנייה לרופא/ה.',
  },
  {
    image: '/images/rec-feeding.png',
    alt: 'אם מחזיקה את יד תינוקה',
    title: 'סימני רעב מוקדמים',
    text: 'תנועות פה וידיים לפה מופיעות לפני הבכי — כדאי להקדים אותו.',
  },
  {
    image: '/images/rec-tummy.png',
    alt: 'תינוק על שמיכת פעילות',
    title: 'ביקור טיפת חלב',
    text: 'בדיקת השקילה הבאה של נועם מתקרבת — כדאי לקבוע תור מראש.',
  },
]

const growthSpurts = [
  {
    image: '/images/week7.png',
    alt: 'תינוק בן 7 שבועות מביט בסקרנות',
    title: 'שבוע 8: הקפיצה הבאה',
    text: 'ייתכנו כמה ימים עם יותר בכי ורעב — זה תקין וחולף.',
  },
  {
    image: '/images/rec-feeding.png',
    alt: 'אם מחזיקה את יד תינוקה',
    title: 'איך תומכים בקפיצה',
    text: 'הרבה קרבה, האכלות תכופות ומנוחה עוזרים לעבור אותה בקלות.',
  },
  {
    image: '/images/rec-sleep.png',
    alt: 'חדר שינה רגוע לתינוק',
    title: 'שינה בזמן קפיצה',
    text: 'השינה עשויה להשתבש לכמה ימים — חוזרים לשגרה בהדרגה.',
  },
]

const guides = [
  {
    image: '/images/rec-tummy.png',
    alt: 'תינוק על שמיכת פעילות',
    title: 'זמן בטן בצעדים קטנים',
    text: 'מתחילים בדקות ספורות ביום ומאריכים בהדרגה לפי הקצב של נועם.',
  },
  {
    image: '/images/rec-sleep.png',
    alt: 'חדר שינה רגוע לתינוק',
    title: 'בניית שגרת ערב',
    text: 'טקס קבוע ופשוט שעוזר לנועם להבין שמתקרב זמן שינה.',
  },
  {
    image: '/images/week7.png',
    alt: 'תינוק שוכב רגוע',
    title: 'אמבטיה ראשונה',
    text: 'מים פושרים, אחיזה בטוחה וכמה דקות רגועות — צעד אחר צעד.',
  },
]

const forYou = [
  {
    image: '/images/recipe-tea.png',
    alt: 'כוס חליטת קמומיל ושומר חמימה',
    title: 'כוס תה בשקט',
    text: 'חמש דקות לעצמך כשנועם ישן — גם זה חלק מהטיפול בו.',
  },
  {
    image: '/images/recipe-oats.png',
    alt: 'שייק שיבולת שועל ותמרים בכוס קרמיקה',
    title: 'אנרגיה לבוקר',
    text: 'שייק מהיר ביד אחת שמחזיר כוחות אחרי לילה קטוע.',
  },
  {
    image: '/images/recipe-bites.png',
    alt: 'כדורי אנרגיה מטחינה ושקדים',
    title: 'נשנוש מזין ליד ההאכלה',
    text: 'כדורי טחינה ושקדים שאפשר להכין מראש ולאכול ביד אחת.',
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
            <div className="home-page__cards">
              {growthSpurts.map((item) => (
                <ContentCard key={item.title} {...item} />
              ))}
            </div>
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
            <div className="home-page__cards">
              {recommendations.map((item) => (
                <ContentCard key={item.title} {...item} />
              ))}
            </div>
          </section>
        )}

        {showSection('חשוב לדעת') && (
          <section className="home-page__section">
            <SectionHeader title="חשוב לדעת" />
            <div className="home-page__cards">
              {importantInfo.map((item) => (
                <ContentCard key={item.title} {...item} />
              ))}
            </div>
          </section>
        )}

        {showSection('מדריכים') && (
          <section className="home-page__section">
            <SectionHeader title="מדריכים" />
            <div className="home-page__cards">
              {guides.map((item) => (
                <ContentCard key={item.title} {...item} />
              ))}
            </div>
          </section>
        )}

        {showSection('רגע בשבילך') && (
          <section className="home-page__section">
            <SectionHeader title="רגע בשבילך" />
            <div className="home-page__cards">
              {forYou.map((item) => (
                <ContentCard key={item.title} {...item} />
              ))}
            </div>
          </section>
        )}

        {showSection('היום') && (
          <section className="home-page__section">
            <SectionHeader title="מתכון לשלב" subtitle="טעימות מתחילות לרוב מגיל 6 חודשים" />
            <div className="home-page__cards">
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
