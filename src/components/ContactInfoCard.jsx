export default function ContactInfoCard({ card }) {
  const content = (
    <div className="contact-card">
      <div className="eyebrow">{card.label}</div>
      <h3>{card.value}</h3>
    </div>
  )

  if (card.href) {
    return (
      <a className="contact-card__link" href={card.href}>
        {content}
      </a>
    )
  }

  return content
}
