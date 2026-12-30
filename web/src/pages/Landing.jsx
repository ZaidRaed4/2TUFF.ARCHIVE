import { Link } from 'react-router-dom'

export default function Landing() {
  return (
    <section className="landing">
      <div className="landing-logo glow-yellow">2TUFF</div>
      <nav className="landing-links">
        <Link to="/store" className="landing-link glow-yellow">
          STORE
        </Link>
        <Link to="/games" className="landing-link glow-white">
          GAMES
        </Link>
        <Link to="/archive" className="landing-link glow-white">
          ARCHIVE
        </Link>
        <Link to="/about" className="landing-link landing-link-small glow-white">
          ABOUT
        </Link>
      </nav>
    </section>
  )
}
