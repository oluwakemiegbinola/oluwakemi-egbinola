const groups = [
  {
    title: 'Frontend Development',
    skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Redux', 'Next.js', 'React Native'],
  },
  {
    title: 'Backend Development',
    skills: ['Node.js', 'Express.js', 'PHP', 'Python', 'Flask', 'Django', 'Hono'],
  },
  {
    title: 'Databases and Cloud',
    skills: ['SQL', 'MySQL', 'MongoDB', 'Cloudflare Workers', 'Cloudflare D1', 'Cloudflare R2'],
  },
  {
    title: 'Tools and Workflow',
    skills: ['Git', 'GitHub', 'Bash', 'NPM', 'VS Code', 'Vite'],
  },
]

export default function Skills() {
  return (
    <section className="page content-page">
      <p className="eyebrow">TECHNICAL SKILLS</p>
      <h1>Tools I use to turn ideas into working products.</h1>
      <p className="lead">
        My development interests cover frontend interfaces, backend
        systems, databases and cloud-based applications.
      </p>

      <div className="skills-grid">
        {groups.map(group => (
          <div className="content-panel" key={group.title}>
            <h2>{group.title}</h2>
            <div className="skill-list">
              {group.skills.map(skill => <span key={skill}>{skill}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
