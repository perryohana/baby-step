import Logo from '../Logo/Logo'
import './Navbar.css'

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar__inner">
        <Logo size="sm" />
        <span className="navbar__brand">Baby Step</span>
      </div>
    </header>
  )
}

export default Navbar
