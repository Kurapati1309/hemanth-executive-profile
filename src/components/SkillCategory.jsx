export default function SkillCategory({ group, index }) {
  const widths = ['92%', '90%', '88%', '86%', '84%', '82%', '80%', '78%']

  return (
    <article className="skill-card">
      <div className="skill-card__header">
        <div>
          <h3>{group.title}</h3>
          <p>{group.proficiency}</p>
        </div>
        <div className="skill-meter">
          <span style={{ width: widths[index % widths.length] }} />
        </div>
      </div>
      <div className="chip-grid">
        {group.items.map((item) => (
          <span className="chip" key={item}>
            {item}
          </span>
        ))}
      </div>
    </article>
  )
}
