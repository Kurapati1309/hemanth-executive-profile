export default function ProjectShowcaseCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card__header">
        <div>
          <div className="eyebrow">{project.location}</div>
          <h3>{project.name}</h3>
        </div>
        <a className="text-link" href={project.link} target="_blank" rel="noreferrer">
          View project
        </a>
      </div>

      <p><strong>Objective:</strong> {project.objective}</p>
      <p><strong>Contribution:</strong> {project.contribution}</p>

      <div className="badge-row">
        {project.tech.map((tech) => (
          <span key={tech} className="badge">
            {tech}
          </span>
        ))}
      </div>

      <ul className="feature-list">
        {project.outcomes.map((outcome) => (
          <li key={outcome}>{outcome}</li>
        ))}
      </ul>
    </article>
  )
}
