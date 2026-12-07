
import { Link, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'

export default function Navbar() {
  const location = useLocation()
  const isHome = location.pathname === '/'
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    let previousScrollY = window.scrollY

    const handleScroll = () => {
      const currentScrollY = window.scrollY

      // Always show the navigation at the top
      if (currentScrollY < 80) {
        setVisible(true)
      } 
      // Hide when scrolling down
      else if (currentScrollY > previousScrollY + 5) {
        setVisible(false)
      } 
      // Show when scrolling up
      else if (currentScrollY < previousScrollY - 5) {
        setVisible(true)
      }

      previousScrollY = currentScrollY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <header className={`home-header ${visible ? 'nav-visible' : 'nav-hidden'}`}>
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
