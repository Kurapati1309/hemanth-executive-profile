import CTASection from '../components/CTASection'
import EducationCard from '../components/EducationCard'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import { certifications, education } from '../data/profile'

export default function EducationPage() {
  return (
    <>
      <PageHero
        eyebrow="Education"
        title="Academic foundation and certifications"
        description="Presented in a polished professional format with formal education, specialization areas, and current certifications."
      />

      <section className="section">
        <div className="container">
          <div className="education-grid">
            {education.map((item) => (
              <EducationCard key={item.institution} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHeader
            eyebrow="Certifications"
            title="Professional validation across cloud and data engineering"
            description="Certification content is included only from the uploaded resume."
          />
          <div className="chip-grid chip-grid--wide">
            {certifications.map((cert) => (
              <span key={cert} className="chip chip--dark">
                {cert}
              </span>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Ready to start a recruiter or client conversation?"
        text="Use the contact page for direct outreach and to access the resume and public profile links."
        primaryLabel="Go to Contact"
        primaryTo="/contact"
        secondaryLabel="Download Resume"
        secondaryTo="/Hemanth_Kurapati_Resume.pdf"
      />
    </>
  )
}
