
import { Link } from 'react-router-dom'
import Expertise from '../components/Expertise'
import CursorTrail from '../components/CursorTrail'
import Header from '../components/Header'

const projects = [
  {
    number: '01',
    name: 'MetaVOX Academy',
    category: 'EDUCATIONAL TECHNOLOGY',
    description:
      'An education platform developed to make learning more accessible. It brings together JAMB, WAEC and NECO past questions, CBT practice, an AI Tutor, an e-library, online study rooms and digital learning resources.',
    year: '2026',
    stack: 'React · TypeScript · Cloudflare Workers · D1 · R2',
    link: 'https://latest-platform.metavox.workers.dev/',
    external: true,
  },
  {
    number: '02',
    name: 'CancerTone',
    category: 'HEALTH AWARENESS',
    description:
      'A digital platform focused on cancer awareness, providing educational information, stories and resources to support public understanding.',
    year: 'PROJECT',
    stack: 'PHP · MySQL · Bootstrap',
    link: '/projects',
    external: false,
  },
  {
    number: '03',
    name: 'PlanCodeHub',
    category: 'BUSINESS & TECHNOLOGY',
    description:
      'A digital platform combining business-plan development, financial analysis and technology services to support business development.',
    year: 'PROJECT',
    stack: 'Business Analysis · Financial Planning · Web Development',
    link: '/projects',
    external: false,
  },
]

export default function Home() {
  return (
    <main className="home-page" id="top">
      <CursorTrail />
      <Header />

      {/* HEADER */}
      <header className="home-header">
        <Link to="/" className="home-logo" aria-label="Home">
          E<span>.</span>
        </Link>
        

        <nav className="home-nav">
          <a className="active" href="#selected-work">INFO</a>
          <Link to="/contact">START</Link>
          <Link to="/portfolio">PORTFOLIO</Link>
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
          </div>
        </div>

        <div className="home-location">
          <span>NIGERIA</span>
          <span>BUILDING DIGITAL SOLUTIONS</span>
        </div>

        <Link
          to="/contact"
          className="home-header-icon"
          aria-label="Contact"
        >
          ↗
        </Link>
      </header>

      {/* INTRODUCTION */}
      <section className="home-intro">
        <div className="home-intro-label">
         
         <br /> 
         <br /> 
          <span className="home-index">0_</span> INTRO
        </div>

       <div className="home-intro-main">
  <h2>
    
    <br />
    <br /> 
    <strong>Egbinola Oluwakemi</strong>, a Design-Focused Full-Stack Software
    Developer &amp; Digital Product Builder,  and ALX Africa affiliate.
    <br />
    I partner with global brands and
    agencies to build accessible, high-performing websites and web &amp; mobile
    apps that <strong>solve real-world problems</strong> through practical,
    impactful software.
  </h2>
</div>


        <div className="home-intro-side">
          <img
            src="/egbinola-oluwakemi.jpg"
            alt="Egbinola Oluwakemi"
            className="home-profile-image"
          />

          <span className="home-micro-label">MY FOCUS</span>
          <h3>SOFTWARE DEVELOPMENT</h3>
          <h3>EDTECH</h3>
          <h3>DIGITAL PRODUCTS</h3>
        </div>
      </section>

      {/* PROFILE */}
      <section className="home-profile">
        <div className="home-work-label">
          <span className="home-index">0.1_</span> ABOUT ME
        </div>

        <div className="home-profile-content">
          <h2>
            TECHNOLOGY
            <br />
            WITH PURPOSE.
          </h2>

          <p>
            I am interested in how technology can make everyday tasks
            easier, improve access to information and create meaningful
            opportunities. My work combines software development,
            practical problem-solving and digital innovation.
          </p>

          <p>
            One of my major projects is MetaVOX Academy, an education
            platform I have been developing to help students access
            examination preparation resources and digital learning tools.
            The goal is to make learning more accessible and give students
            useful tools to prepare, practise and improve.
          </p>

          <p>
            I enjoy taking ideas from concept to implementation, learning
            new technologies and continuously improving the products I build.
          </p>

          <Link to="/about" className="home-outline-link">
            MORE ABOUT ME ↗
          </Link>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section className="home-work" id="selected-work">
        <div className="home-work-label">
          <span className="home-index">1_</span> SELECTED WORK
        </div>

        <div className="home-project-list">
          {projects.map((project) => (
            <article className="home-project" key={project.number}>
              <div className="home-project-main">
                <span className="home-project-number">
                  {project.number}
                </span>

                <div className="home-project-content">
                  <span className="home-project-category">
                    {project.category}
                  </span>

                  <h2>{project.name}</h2>

                  <p className="home-project-description">
                    {project.description}
                  </p>

                  <p className="home-project-stack">
                    {project.stack}
                  </p>
                </div>
              </div>

              <div className="home-project-meta">
                <span>{project.year}</span>

                {project.external ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    VIEW PROJECT ↗
                  </a>
                ) : (
                  <Link to={project.link}>
                    VIEW PROJECT ↗
                  </Link>
                )}
              </div>
            </article>
          ))}

          <Link to="/projects" className="home-all-work">
            VIEW ALL PROJECTS <span>↗</span>
          </Link>
        </div>
      </section>

      {/* PREMIUM 3D EXPERTISE */}
      <Expertise />

      {/* TECHNOLOGY */}
      <section className="home-technology">
        <div className="home-work-label">
          <span className="home-index">3_</span> TECHNOLOGY
        </div>

        <div className="home-technology-content">
          <h2>TOOLS I WORK WITH.</h2>

          
<div className="home-tech-list">
  <div className="home-tech-category">
    <h4>PROGRAMMING LANGUAGES</h4>
    <p>JavaScript, TypeScript, PHP, SQL</p>
  </div>

  <div className="home-tech-category">
    <h4>FRONTEND</h4>
    <p>React, HTML, CSS</p>
  </div>

  <div className="home-tech-category">
    <h4>BACKEND & INFRASTRUCTURE</h4>
    <p>Cloudflare, REST APIs, MySQL</p>
  </div>

  <div className="home-tech-category">
    <h4>DEVELOPMENT TOOLS</h4>
    <p>Git, GitHub</p>
  </div>
</div>


          <p>
            My technology stack continues to evolve as I learn, build
            and work on new digital products.
          </p>
        </div>
      </section>

      {/* DEVELOPMENT */}
      <section className="home-open-source" id="development">
        <div className="home-work-label">
          <span className="home-index">4_</span> DEVELOPMENT
        </div>

        <div className="home-development-content">
          <h2>
            GOOD IDEAS.
            <br />
            USEFUL TECHNOLOGY.
          </h2>

          <p>
            I believe good software should do more than look impressive.
            It should solve problems, serve people and create lasting value.
            I enjoy learning, experimenting and improving through practical
            development.
          </p>

          <a
            className="home-outline-link"
            href="https://github.com/oluwakemiebinola"
            target="_blank"
            rel="noreferrer"
          >
            EXPLORE GITHUB ↗
          </a>
        </div>
      </section>

      {/* SOCIAL LINKS */}
      <section className="home-social-section">
        <div className="home-work-label">
          <span className="home-index">5_</span> CONNECT
        </div>

        <div className="home-social-content">
          <h2>
            FOLLOW THE
            <br />
            JOURNEY.
          </h2>

          <div className="home-social-links">
            <a
              href="https://www.linkedin.com/in/oluwakemi-egbinola-222792127/"
              target="_blank"
              rel="noreferrer"
            >
              LINKEDIN ↗
            </a>

            <a
              href="https://github.com/oluwakemiebinola"
              target="_blank"
              rel="noreferrer"
            >
              GITHUB ↗
            </a>

            <a
              href="https://latest-platform.metavox.workers.dev/"
              target="_blank"
              rel="noreferrer"
            >
              METAVOX ACADEMY ↗
            </a>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="home-contact">
        <div className="home-work-label">
          <span className="home-index">6_</span> CONTACT
        </div>

        <div className="home-contact-content">
          <span className="home-micro-label">
            HAVE A PROJECT OR IDEA?
          </span>

          <h2>
            LET'S BUILD
            <br />
            SOMETHING GREAT.
          </h2>

          <p>
            Interested in working together, discussing an idea or
            exploring a project? I'd be glad to connect.
          </p>

          <Link to="/contact" className="home-contact-link">
            START A CONVERSATION <span>↗</span>
          </Link>
        </div>
      </section>

    </main>
  )
}
