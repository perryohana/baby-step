import './SectionHeader.css'

function SectionHeader({ title, subtitle, action = 'הכל' }) {
  return (
    <div className="section-header">
      <div className="section-header__titles">
        <h2 className="section-header__title">{title}</h2>
        {subtitle && <p className="section-header__subtitle">{subtitle}</p>}
      </div>
      <a href="#all" className="section-header__action">
        {action}
      </a>
    </div>
  )
}

export default SectionHeader
