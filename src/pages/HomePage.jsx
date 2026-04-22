import { Link } from 'react-router-dom'
import CTASection from '../components/CTASection'
import SectionHeader from '../components/SectionHeader'
import StatsStrip from '../components/StatsStrip'
import { expertise, highlights, industries, profile, stats, technologies } from '../data/profile'

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <div className="eyebrow">Executive Data Engineering Profile</div>
            <h1>{profile.name}</h1>
            <h2>{profile.title}</h2>
            <p className="hero__text">{profile.executiveSummary}</p>

            <div className="hero__actions">
              <Link className="button" to="/experience">
                View Experience
              </Link>
              <Link className="button button--ghost" to="/projects">
                View Projects
              </Link>
              <a className="button button--ghost" href="/Hemanth_Kurapati_Resume.pdf" target="_blank" rel="noreferrer">
                Download Resume
              </a>
              <Link className="button button--ghost" to="/contact">
                Contact Me
              </Link>
            </div>
          </div>

          <aside className="hero-panel">
            <div className="hero-panel__label">Professional Focus</div>
            <ul className="hero-panel__list">
              {expertise.slice(0, 4).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="hero-panel__location">Based in {profile.location}</div>
          </aside>
        </div>

        <div className="container">
          <StatsStrip items={stats} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Core Expertise"
            title="Built for modern cloud data delivery"
            description="A professional mix of platform design, analytics engineering, warehouse optimization, and stakeholder-facing delivery."
          />
          <div className="card-grid card-grid--three">
            {expertise.map((item) => (
              <article className="info-card" key={item}>
                <h3>{item}</h3>
                <p>
                  Structured for enterprise-scale delivery with strong emphasis on reliability, clean transformation patterns, and measurable reporting outcomes.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHeader
            eyebrow="Featured Technologies"
            title="Hands-on across core cloud and data engineering stacks"
            description="Selected tools and platforms drawn directly from the resume, grouped for premium presentation."
          />
          <div className="chip-grid chip-grid--wide">
            {technologies.map((tech) => (
              <span key={tech} className="chip chip--dark">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div>
            <SectionHeader
              eyebrow="Industries Served"
              title="Data engineering experience across regulated and customer-facing environments"
              description="The resume reflects strong hands-on work across finance, retail, and academic delivery contexts."
            />
            <div className="stack-list">
              {industries.map((item) => (
                <div className="stack-list__item" key={item}>
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div>
            <SectionHeader
              eyebrow="Why Work With Me"
              title="Trusted execution with technical depth"
              description="This profile is positioned for recruiters, clients, and engineering teams looking for a polished cloud data professional."
            />
            <div className="card-grid">
              {highlights.map((item) => (
                <article className="info-card" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Looking for a strong data engineering profile with cloud depth and business-facing execution?"
        text="Explore experience, project work, and skills in more detail, or connect directly for recruiter, client, or collaboration conversations."
        primaryLabel="Go to Contact"
        primaryTo="/contact"
        secondaryLabel="Explore Skills"
        secondaryTo="/skills"
      />
    </>
  )
}
