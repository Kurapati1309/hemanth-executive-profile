import CTASection from '../components/CTASection'
import PageHero from '../components/PageHero'
import ProjectShowcaseCard from '../components/ProjectShowcaseCard'
import { projects } from '../data/profile'

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Selected project work"
        description="Project content extracted from the resume and presented as business-oriented data engineering case studies rather than generic portfolio tiles."
      />

      <section className="section">
        <div className="container project-grid">
          {projects.map((project) => (
            <ProjectShowcaseCard key={project.name} project={project} />
          ))}
        </div>
      </section>

      <CTASection
        title="Need the full technical capability picture?"
        text="Explore the structured skills page for grouped cloud, warehouse, streaming, data quality, and BI strengths."
        primaryLabel="View Skills"
        primaryTo="/skills"
        secondaryLabel="Contact"
        secondaryTo="/contact"
      />
    </>
  )
}
