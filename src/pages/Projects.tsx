const projects = [
  {
    number: '01',
    name: 'SciPrep',
    category: 'Educational Technology',
    description: 'An exam preparation and digital learning platform designed to support students with practice questions, assessments and learning resources.',
    technologies: 'React · TypeScript · Cloudflare Workers · SQL',
  },
  {
    number: '02',
    name: 'MetaVox',
    category: 'Digital Education',
    description: 'An education-focused initiative providing digital learning resources, online teaching and student support.',
    technologies: 'Web Development · Digital Learning',
  },
  {
    number: '03',
    name: 'CancerTone',
    category: 'Health Awareness',
    description: 'A cancer awareness project designed to share educational information and personal stories.',
    technologies: 'PHP · MySQL · Bootstrap',
  },
  {
    number: '04',
    name: 'PlanCodeHub',
    category: 'Business and Digital Services',
    description: 'A digital project focused on business-plan writing, financial analysis and technology-related services.',
    technologies: 'Web Development · Business Analysis',
  },
]

export default function Projects() {
  return (
    <section className="page content-page">
      <p className="eyebrow">SELECTED PROJECTS</p>
      <h1>Things I've worked on.</h1>
      <p className="lead">
        A selection of projects across education, software development
        and digital services.
      </p>

      <div className="project-list">
        {projects.map(project => (
          <article className="project-row" key={project.number}>
            <span className="project-number">{project.number}</span>
            <div>
              <p className="eyebrow">{project.category}</p>
              <h2>{project.name}</h2>
              <p>{project.description}</p>
              <span className="project-tech">{project.technologies}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
