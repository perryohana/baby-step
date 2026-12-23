import './Navbar.css'

function Navbar({ children, sticky = true }) {
  return (
    <header className={sticky ? 'navbar' : 'navbar navbar--static'}>
      <div className="navbar__inner">{children}</div>
    </header>
  )
}

export default Navbar
