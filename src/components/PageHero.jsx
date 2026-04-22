export default function PageHero({ eyebrow, title, description, compact = false }) {
  return (
    <section className={`page-hero ${compact ? 'page-hero--compact' : ''}`}>
      <div className="container">
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
        <p className="page-hero__text">{description}</p>
      </div>
    </section>
  )
}
