import CTASection from '../components/CTASection'
import PageHero from '../components/PageHero'
import SkillCategory from '../components/SkillCategory'
import SectionHeader from '../components/SectionHeader'
import { skillGroups, strengths } from '../data/profile'

export default function SkillsPage() {
  return (
    <>
      <PageHero
        eyebrow="Skills"
        title="Structured technical skill portfolio"
        description="Organized by engineering function to reflect a polished, recruiter-ready, and client-ready professional capability profile."
      />

      <section className="section">
        <div className="container">
          <SectionHeader
            eyebrow="Core Competencies"
            title="Grouped by role-relevant technical categories"
            description="Includes programming, ETL/ELT, cloud platforms, warehouses, streaming, governance, visualization, and tooling."
          />
          <div className="skills-grid">
            {skillGroups.map((group, index) => (
              <SkillCategory key={group.title} group={group} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHeader
            eyebrow="Professional Strengths"
            title="How the stack translates into delivery"
            description="A concise view of what this technical profile is optimized to do in modern data teams."
          />
          <div className="chip-grid chip-grid--wide">
            {strengths.map((item) => (
              <span key={item} className="chip chip--dark">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Want to review the academic foundation and certifications too?"
        text="The education page brings together graduate study, coursework, and certifications in one polished section."
        primaryLabel="View Education"
        primaryTo="/education"
        secondaryLabel="Contact"
        secondaryTo="/contact"
      />
    </>
  )
}
