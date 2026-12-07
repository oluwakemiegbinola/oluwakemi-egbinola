
const expertise = [
  {
    number: '01',
    code: '</>',
    label: '01 / INTERFACES',
    title: 'Frontend Engineering',
    description:
      'Designing and developing responsive, accessible and engaging web experiences using React, TypeScript, JavaScript and modern CSS.',
    technologies: ['React', 'TypeScript', 'JavaScript', 'CSS'],
  },
  {
    number: '02',
    code: '{ }',
    label: '02 / SYSTEMS',
    title: 'Backend Engineering',
    description:
      'Engineering reliable backend systems, REST APIs, authentication workflows and database-driven applications.',
    technologies: ['Node.js', 'REST APIs', 'Authentication', 'SQL'],
  },
  {
    number: '03',
    code: '⌘',
    label: '03 / INFRASTRUCTURE',
    title: 'Cloud & Database Solutions',
    description:
      'Building and deploying cloud-powered applications with efficient data storage, infrastructure and database management.',
    technologies: ['Cloudflare Workers', 'D1', 'R2', 'SQL'],
  },
  {
    number: '04',
    code: '◈',
    label: '04 / INNOVATION',
    title: 'Digital Product Development',
    description:
      'Turning concepts into practical digital products through thoughtful planning, engineering, testing and continuous improvement.',
    technologies: ['Product Development', 'Architecture', 'Testing', 'Deployment'],
  },
]

export default function Expertise() {
  return (
    <section className="expertise-section" id="expertise">
      <div className="expertise-heading">
        <div className="expertise-label">
          <span>04_</span> AREAS OF EXPERTISE
        </div>

        <div className="expertise-heading-content">
          <h2>
            WHAT I DO.
            <br />
            <span>HOW I BUILD.</span>
          </h2>

          <p>
            Combining engineering expertise and creative thinking
            to build reliable digital experiences and solutions.
          </p>
        </div>
      </div>

      <div className="expertise-grid">
        {expertise.map((item) => (
          <article className="expertise-card" key={item.number}>
            <div className="expertise-card-inner">
              <div className="expertise-card-top">
                <span className="expertise-card-label">{item.label}</span>
                <span className="expertise-card-number">{item.number}</span>
              </div>

              <div className="expertise-icon-wrap">
                <div className="expertise-icon">
                  {item.code}
                </div>
                <div className="expertise-icon-shadow" />
              </div>

              <div className="expertise-card-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <div className="expertise-technologies">
                {item.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <div className="expertise-card-bottom">
                <span>ENGINEERING / {item.number}</span>
                <span className="expertise-arrow">↗</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
