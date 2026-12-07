
import { Link, useLocation } from 'react-router-dom'

export default function Footer() {
  const location = useLocation()

  // Hide footer only on the portfolio page
  if (location.pathname === '/portfolio') {
    return null
  }

  return (
    <footer className="kem-footer">
      <div className="kem-footer-top">
        <span className="kem-footer-role">SOFTWARE DEVELOPER</span>

        <div className="kem-footer-middle">
          <span>DESIGN</span>
          <i>·</i>
          <span>DEVELOPMENT</span>
          <i>·</i>
          <span>INNOVATION</span>
        </div>

        <a href="#top" className="kem-back-top">
          BACK TO TOP <span>↑</span>
        </a>
      </div>

      <div className="kem-footer-identity">
        <div className="kem-footer-overline">
          <span>INDEPENDENT DEVELOPER</span>
          <span>LAGOS, NIGERIA</span>
        </div>

        <Link to="/" className="kem-footer-wordmark">
          EGBINOLA OLUWAKEMI
        </Link>

        <div className="kem-footer-description">
          <p>
            BUILDING DIGITAL PRODUCTS,
            <br />
            EDUCATIONAL PLATFORMS AND
            <br />
            MEANINGFUL TECHNOLOGY SOLUTIONS.
          </p>

          <a
            href="mailto:oluwakemiegbinola@gmail.com"
            className="kem-footer-contact"
          >
            HAVE A PROJECT IN MIND?
            <span>LET'S TALK ↗</span>
          </a>
        </div>

        <div className="kem-footer-barcode">
          <span>EGBINOLA OLUWAKEMI</span>
          <div />
        </div>
      </div>

      <div className="kem-footer-navigation">
        <div className="kem-footer-copyright">
          <strong>© 2026 EGBINOLA</strong>
          <span>ALL RIGHTS RESERVED.</span>
        </div>

        <nav className="kem-footer-menu">
          <Link to="/">HOME</Link>
          <Link to="/portfolio">PORTFOLIO</Link>
          <Link to="/about">ABOUT</Link>
          <Link to="/research">RESEARCH</Link>
          <Link to="/projects">PROJECTS</Link>
          <Link to="/contact">CONTACT</Link>
        </nav>

        <div className="kem-footer-social">
          <a
            href="https://www.linkedin.com/in/oluwakemi-egbinola-222792127/"
            target="_blank"
            rel="noreferrer"
          >
            LINKEDIN
          </a>
          <a
            href="https://github.com/oluwakemiegbinola"
            target="_blank"
            rel="noreferrer"
          >
            GITHUB
          </a>
        </div>
      </div>

      <div className="kem-footer-baseline">
        <span>DESIGNED AND DEVELOPED BY EGBINOLA OLUWAKEMI</span>
        <span>CREATING WITH PURPOSE.</span>
        <span>LAGOS, NIGERIA</span>
      </div>
    </footer>
  )
}
