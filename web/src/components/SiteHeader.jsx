import { Link, NavLink } from 'react-router-dom'

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link to="/" className="site-logo glow-yellow">
        2TUFF
      </Link>
      <nav className="site-nav">
        <NavLink to="/store" className="site-nav-link">
          STORE
        </NavLink>
        <NavLink to="/archive" className="site-nav-link">
          ARCHIVE
        </NavLink>
      </nav>
    </header>
  )
}
