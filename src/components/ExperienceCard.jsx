export default function ExperienceCard({ item }) {
  return (
    <article className="timeline-card">
      <div className="timeline-card__top">
        <div>
          <h3>{item.role}</h3>
          <p className="timeline-card__company">{item.company}</p>
        </div>
        <div className="timeline-card__meta">
          <span>{item.dates}</span>
          <span>{item.location}</span>
        </div>
      </div>

      <div className="badge-row">
        <span className="badge badge--solid">{item.domain}</span>
        {item.tools.slice(0, 5).map((tool) => (
          <span key={tool} className="badge">
            {tool}
          </span>
        ))}
      </div>

      <p className="timeline-card__summary">{item.summary}</p>

      <ul className="feature-list">
        {item.achievements.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
    </article>
  )
}
