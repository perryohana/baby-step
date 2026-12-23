import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/Navbar/Navbar'
import Footer from '../../components/Footer/Footer'
import HomeHeader, { categories } from '../../components/HomeHeader/HomeHeader'
import SectionHeader from '../../components/SectionHeader/SectionHeader'
import GrowthSpurtCard from '../../components/GrowthSpurtCard/GrowthSpurtCard'
import ContentCard from '../../components/ContentCard/ContentCard'
import './HomePage.css'

const images = {
  week7: { image: '/images/week7.png', alt: 'תינוק בן 7 שבועות מביט בסקרנות' },
  sleep: { image: '/images/rec-sleep.png', alt: 'חדר שינה רגוע לתינוק' },
  feeding: { image: '/images/rec-feeding.png', alt: 'אם מחזיקה את יד תינוקה' },
  tummy: { image: '/images/rec-tummy.png', alt: 'תינוק על שמיכת פעילות' },
  oats: { image: '/images/recipe-oats.png', alt: 'שייק שיבולת שועל ותמרים בכוס קרמיקה' },
  bites: { image: '/images/recipe-bites.png', alt: 'כדורי אנרגיה מטחינה ושקדים' },
  tea: { image: '/images/recipe-tea.png', alt: 'כוס חליטת קמומיל ושומר חמימה' },
}

const sampleSource = 'תוכן לדוגמה'

const recommendations = [
  { ...images.sleep, title: 'שינה', text: 'עמעמי את האורות וצרי טקס ערב קצר שחוזר על עצמו.' },
  { ...images.feeding, title: 'האכלה', text: 'שימי לב לתנועות הפה והידיים כדי לזהות רעב מוקדם.' },
  { ...images.tummy, title: 'זמן בטן', text: 'התחילי ב־3–5 דקות רגועות על שמיכה רכה כשנועם ערני.' },
]

const recipes = [
  { ...images.oats, title: 'שייק שיבולת שועל ותמרים', text: 'מהיר להכנה ביד אחת, משביע ומחזיר אנרגיה בבוקר.' },
  { ...images.bites, title: 'כדורי טחינה ושקדים', text: 'נשנוש מזין שאפשר להכין מראש ולאכול ליד ההאכלות.' },
  { ...images.tea, title: 'חליטת קמומיל ושומר', text: 'משקה חמים ומרגיע שתומך בנוזלים ובמנוחה שלך.' },
]

const withSource = (cards) => cards.map((card) => ({ ...card, source: sampleSource }))

const categorySections = {
  'חשוב לדעת': [
    {
      title: 'בטיחות בבית',
      cards: withSource([
        { ...images.sleep, title: 'שינה בטוחה', text: 'משכיבים את נועם על הגב, על מזרן יציב וללא שמיכות רפויות.' },
        { ...images.week7, title: 'סביבת שינה', text: 'מיטה בחדר שלכם בחודשים הראשונים מקלה על ההשגחה בלילה.' },
        { ...images.tummy, title: 'משחק בטוח', text: 'משטח יציב, צעצועים רכים והשגחה קרובה — זה כל מה שצריך.' },
        { ...images.tea, title: 'חום בבית', text: 'טמפרטורה נעימה של 22–24 מעלות מתאימה לרוב התינוקות.' },
        { ...images.feeding, title: 'אחיזה נכונה', text: 'תמיכה בראש ובצוואר בכל הרמה — לאט ובביטחון.' },
        { ...images.oats, title: 'בטיחות במטבח', text: 'מכינים הכל מראש כדי שהידיים יהיו פנויות לנועם.' },
      ]),
    },
    {
      title: 'בריאות ומעקב',
      cards: withSource([
        { ...images.feeding, title: 'סימני רעב', text: 'תנועות פה וידיים לפה מופיעות לפני הבכי — אפשר להקדים אותו.' },
        { ...images.bites, title: 'עלייה במשקל', text: 'שקילה בטיפת חלב אחת לכמה שבועות מספיקה כשהכל תקין.' },
        { ...images.week7, title: 'חום אצל תינוקות', text: 'מתחת לגיל 3 חודשים, חום מעל 38 מעלות מחייב פנייה לרופא/ה.' },
        { ...images.sleep, title: 'כמה שינה צריך', text: 'בגיל הזה רוב התינוקות ישנים 14–17 שעות ביממה, במנות קטנות.' },
        { ...images.tummy, title: 'התפתחות מוטורית', text: 'כל תינוק בקצב שלו — ההשוואה היחידה שחשובה היא לנועם של אתמול.' },
        { ...images.tea, title: 'חיסונים בזמן', text: 'תזכורת עדינה: חיסוני חודשיים מתקרבים — שווה לקבוע תור.' },
      ]),
    },
  ],
  'קפיצות גדילה': [
    {
      title: 'הקפיצה הקרובה',
      cards: [
        { ...images.week7, title: 'שבוע 8: מה מרגישים', text: 'ייתכנו ימים עם יותר בכי ורעב — זה תקין וחולף.' },
        { ...images.feeding, title: 'יותר האכלות', text: 'הגוף הקטן מבקש אנרגיה לגדילה — ההאכלות מתקרבות זו לזו.' },
        { ...images.sleep, title: 'שינה חטופה', text: 'השינה עשויה להשתבש לכמה ימים — חוזרים לשגרה בהדרגה.' },
        { ...images.oats, title: 'כוחות גם לך', text: 'ארוחה מזינה ומהירה עוזרת לעבור ימים עמוסים.' },
        { ...images.tummy, title: 'ערנות חדשה', text: 'אחרי הקפיצה מגיעות יכולות חדשות — מבטים, קולות וחיוכים.' },
        { ...images.tea, title: 'רגע של רוגע', text: 'כשנועם נרגע, גם לך מגיעה כוס תה חמה בשקט.' },
      ],
    },
    {
      title: 'איך עוברים אותה יחד',
      cards: [
        { ...images.tummy, title: 'קרבה ומגע', text: 'חיבוק, נשיאה ומגע עור לעור מרגיעים בימים סוערים.' },
        { ...images.bites, title: 'נשנוש ליד היד', text: 'כדורי אנרגיה מוכנים מראש — בדיוק בשביל האכלות ליליות.' },
        { ...images.week7, title: 'לזהות את הסימנים', text: 'חוסר שקט פתאומי הוא לרוב סימן לקפיצה, לא צעד אחורה.' },
        { ...images.tea, title: 'סבלנות רכה', text: 'הקפיצה חולפת תוך כמה ימים — ואתם יוצאים ממנה קרובים יותר.' },
        { ...images.sleep, title: 'ערב רגוע יותר', text: 'מפחיתים גירויים לקראת הערב — אורות נמוכים וקול שקט.' },
        { ...images.feeding, title: 'להיעזר בסביבה', text: 'זה בסדר לבקש עזרה — שינה של שעתיים ברצף שווה זהב.' },
      ],
    },
  ],
  מדריכים: [
    {
      title: 'צעד אחר צעד',
      cards: [
        { ...images.tummy, title: 'זמן בטן ראשון', text: 'מתחילים בדקות ספורות ביום ומאריכים לפי הקצב של נועם.' },
        { ...images.week7, title: 'אמבטיה ראשונה', text: 'מים פושרים, אחיזה בטוחה וכמה דקות רגועות — צעד אחר צעד.' },
        { ...images.feeding, title: 'החתלה בקלות', text: 'הכל במרחק יד לפני שמתחילים — וגם באמצע הלילה זה זורם.' },
        { ...images.sleep, title: 'השכבה עדינה', text: 'מניחים את נועם רדום אך ער — כך הוא לומד להירדם לבד.' },
        { ...images.oats, title: 'הכנת בקבוק', text: 'שגרה קבועה של הכנה וניקוי חוסכת זמן יקר בלילה.' },
        { ...images.bites, title: 'יציאה ראשונה מהבית', text: 'תיק מאורגן מראש הופך כל יציאה לפשוטה יותר.' },
      ],
    },
    {
      title: 'שגרת היומיום',
      cards: [
        { ...images.sleep, title: 'שגרת ערב קבועה', text: 'טקס קצר וחוזר עוזר לנועם להבין שמתקרב זמן שינה.' },
        { ...images.oats, title: 'בוקר רגוע', text: 'מתחילים את היום לאט — האכלה, אור טבעי וחיוך.' },
        { ...images.tummy, title: 'משחק יומי', text: 'כמה דקות של משחק על השטיח מחזקות גוף וקשר.' },
        { ...images.tea, title: 'הפסקות קטנות', text: 'בין האכלות — רגע לנשום, לשתות ולנוח.' },
        { ...images.week7, title: 'טיול יומי', text: 'אוויר צח עושה טוב לשניכם — גם עשר דקות מספיקות.' },
        { ...images.feeding, title: 'סיום יום רך', text: 'האכלה אחרונה באור נמוך מסמנת שהלילה מתחיל.' },
      ],
    },
  ],
  'רגע בשבילך': [
    {
      title: 'לנשום רגע',
      cards: [
        { ...images.tea, title: 'כוס תה בשקט', text: 'חמש דקות לעצמך כשנועם ישן — גם זה חלק מהטיפול בו.' },
        { ...images.sleep, title: 'מנוחה בלי אשמה', text: 'כשנועם ישן ביום, מותר גם לך לעצום עיניים.' },
        { ...images.week7, title: 'דקת נשימה', text: 'שאיפה איטית, נשיפה ארוכה — דקה אחת שמרגיעה את הגוף.' },
        { ...images.tummy, title: 'מתיחה קלה', text: 'שחרור עדין לכתפיים ולגב אחרי הרבה החזקות והנקות.' },
        { ...images.oats, title: 'רגע מתוק', text: 'משהו טעים ביד אחת — מגיע לך.' },
        { ...images.feeding, title: 'לבקש עזרה', text: 'שעה לעצמך כשמישהו אחר מחזיק — מטעינה את כל היום.' },
      ],
    },
    {
      title: 'טעים ומהיר בשבילך',
      cards: [
        { ...images.oats, title: 'שייק שיבולת שועל ותמרים', text: 'מהיר להכנה ביד אחת, משביע ומחזיר אנרגיה בבוקר.' },
        { ...images.bites, title: 'כדורי טחינה ושקדים', text: 'נשנוש מזין שאפשר להכין מראש ולאכול ליד ההאכלות.' },
        { ...images.tea, title: 'חליטת קמומיל ושומר', text: 'משקה חמים ומרגיע שתומך בנוזלים ובמנוחה שלך.' },
        { ...images.feeding, title: 'צלחת מזינה בחמש דקות', text: 'ירקות חתוכים מראש וטחינה — ארוחה קטנה בלי מאמץ.' },
        { ...images.week7, title: 'מים לפני הכל', text: 'כוס מים ליד ספת ההנקה — תזכורת קטנה שעושה הבדל.' },
        { ...images.sleep, title: 'ערב מתוק', text: 'תה חם וחטיף ליד המיטה — סיום רך ליום עמוס.' },
      ],
    },
  ],
}

function CardsSection({ title, cards }) {
  return (
    <section className="home-page__section">
      <SectionHeader title={title} />
      <div className="home-page__cards">
        {cards.map((card) => (
          <ContentCard key={card.title} {...card} />
        ))}
      </div>
    </section>
  )
}

function HomePage() {
  const navigate = useNavigate()
  const [selectedCategory, setSelectedCategory] = useState(categories[0])
  // "היום" shows only the four sections from the stitch home screen;
  // every other category shows its own sections when selected.
  const showSection = (category) => selectedCategory === category

  return (
    <div className="home-page">
      <Navbar>
        <HomeHeader
          onChatClick={() => navigate('/chat')}
          selectedCategory={selectedCategory}
          onCategorySelect={setSelectedCategory}
        />
      </Navbar>

      <main className="home-page__main">
        {(showSection('היום') || showSection('קפיצות גדילה')) && (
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
            <div className="home-page__cards">
              {recommendations.map((item) => (
                <ContentCard key={item.title} {...item} />
              ))}
            </div>
          </section>
        )}

        {Object.entries(categorySections).map(
          ([category, sections]) =>
            showSection(category) &&
            sections.map((section) => (
              <CardsSection key={section.title} title={section.title} cards={section.cards} />
            )),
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
