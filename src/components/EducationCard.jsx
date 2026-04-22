export default function EducationCard({ item }) {
  return (
    <article className="education-card">
      <div className="education-card__top">
        <div>
          <h3>{item.degree}</h3>
          <p>{item.institution}</p>
        </div>
        <div className="timeline-card__meta">
          <span>{item.dates}</span>
          <span>{item.location}</span>
        </div>
      </div>
      <div className="badge-row">
        <span className="badge badge--solid">GPA {item.gpa}</span>
        {item.coursework.map((course) => (
          <span className="badge" key={course}>
            {course}
          </span>
        ))}
      </div>
      <p className="timeline-card__summary">{item.achievements}</p>
    </article>
  )
}
