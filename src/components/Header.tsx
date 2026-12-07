import { Link, useLocation } from 'react-router-dom'

export default function Header() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <header className="home-header">
      <Link to="/" className="home-logo" aria-label="Home">
        E<span>.</span>
      </Link>

      <nav className="home-nav">
        {isHome ? (
          <a className="active" href="#selected-work">
            INFO
          </a>
        ) : (
          <Link to="/">INFO</Link>
        )}

        <Link
          to="/contact"
          className={location.pathname === '/contact' ? 'active' : ''}
        >
          START
        </Link>

        <Link
          to="/portfolio"
          className={location.pathname === '/portfolio' ? 'active' : ''}
        >
          PORTFOLIO
        </Link>
      </nav>

      <div className="home-ticker">
        <div className="home-ticker-track">
          <span>SOFTWARE DEVELOPMENT</span>
          <span className="ticker-dot">◆</span>
          <span>DIGITAL PRODUCT BUILDING</span>
          <span className="ticker-dot">◆</span>
          <span>EDUCATIONAL TECHNOLOGY</span>
          <span className="ticker-dot">◆</span>
          <span>CREATIVE PROBLEM SOLVING</span>
          <span className="ticker-dot">◆</span>
          {/* duplicate for seamless loop */}
          <span>SOFTWARE DEVELOPMENT</span>
          <span className="ticker-dot">◆</span>
          <span>DIGITAL PRODUCT BUILDING</span>
          <span className="ticker-dot">◆</span>
          <span>EDUCATIONAL TECHNOLOGY</span>
          <span className="ticker-dot">◆</span>
          <span>CREATIVE PROBLEM SOLVING</span>
          <span className="ticker-dot">◆</span>
        </div>
      </div>

      <div className="home-location">
        <span>NIGERIA</span>
        <span>BUILDING DIGITAL SOLUTIONS</span>
      </div>

      <Link to="/contact" className="home-header-icon" aria-label="Contact">
        ↗
      </Link>
    </header>
  )
}