import CTASection from '../components/CTASection'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import { highlights, industries, profile, strengths } from '../data/profile'

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Executive-style professional narrative"
        description="A cloud and data engineering profile centered on scalable delivery, analytics-readiness, and modern platform execution across finance and retail environments."
      />

      <section className="section">
        <div className="container two-col two-col--asymmetric">
          <div>
            <SectionHeader
              eyebrow="Professional Summary"
              title="A practical builder of scalable data systems"
              description="This site is grounded in the uploaded resume and presents the experience as a premium consulting-style profile rather than a basic portfolio."
            />
            <p className="body-copy">{profile.executiveSummary}</p>
            <p className="body-copy">
              The focus areas consistently center on cloud data engineering, warehouse modeling, streaming and batch processing, analytics enablement, and reliable delivery for business-facing reporting and decision support.
            </p>
          </div>

          <div className="panel">
            <div className="eyebrow">Professional Positioning</div>
            <h3>{profile.title}</h3>
            <p>{profile.shortHeadline}</p>
            <div className="stack-list compact">
              {industries.map((industry) => (
                <div key={industry} className="stack-list__item">
                  {industry}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHeader
            eyebrow="Leadership Value"
            title="Strengths and differentiators"
            description="Key qualities reflected by the resume content and the delivery style of this site."
          />
          <div className="card-grid card-grid--three">
            {strengths.map((strength) => (
              <article className="info-card" key={strength}>
                <h3>{strength}</h3>
                <p>
                  Positioned to communicate technical outcomes clearly, support production-grade delivery, and translate engineering work into stakeholder-ready value.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Work Philosophy"
            title="Delivery approach"
            description="Presented as an executive bio with emphasis on professionalism, authority, and implementation depth."
          />
          <div className="card-grid card-grid--two">
            {highlights.map((item) => (
              <article className="info-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Want the detailed technical track record?"
        text="Review the experience timeline for a fuller breakdown of responsibilities, outcomes, tools, and delivery patterns across roles."
        primaryLabel="View Experience"
        primaryTo="/experience"
        secondaryLabel="Contact"
        secondaryTo="/contact"
      />
    </>
  )
}
