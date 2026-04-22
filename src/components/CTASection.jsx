import { Link } from 'react-router-dom'

export default function CTASection({ title, text, primaryLabel, primaryTo, secondaryLabel, secondaryTo }) {
  return (
    <section className="cta-section">
      <div className="container cta-section__box">
        <div>
          <div className="eyebrow">Professional Call to Action</div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="cta-section__actions">
          {primaryTo?.startsWith('/') ? (
            <Link className="button" to={primaryTo}>
              {primaryLabel}
            </Link>
          ) : (
            <a className="button" href={primaryTo}>
              {primaryLabel}
            </a>
          )}
          {secondaryTo?.startsWith('/') ? (
            <Link className="button button--ghost" to={secondaryTo}>
              {secondaryLabel}
            </Link>
          ) : (
            <a className="button button--ghost" href={secondaryTo}>
              {secondaryLabel}
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
