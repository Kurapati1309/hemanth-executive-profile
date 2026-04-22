import CTASection from '../components/CTASection'
import ExperienceCard from '../components/ExperienceCard'
import PageHero from '../components/PageHero'
import { experience } from '../data/profile'

export default function ExperiencePage() {
  return (
    <>
      <PageHero
        eyebrow="Experience"
        title="Professional experience timeline"
        description="Detailed role history presented in a premium timeline format, covering responsibilities, outcomes, technologies, and business context."
      />

      <section className="section">
        <div className="container timeline">
          {experience.map((item) => (
            <ExperienceCard key={`${item.company}-${item.dates}`} item={item} />
          ))}
        </div>
      </section>

      <CTASection
        title="Interested in project examples alongside the role history?"
        text="The projects page highlights hands-on analytics engineering and warehouse design work derived directly from the resume."
        primaryLabel="View Projects"
        primaryTo="/projects"
        secondaryLabel="Contact"
        secondaryTo="/contact"
      />
    </>
  )
}
