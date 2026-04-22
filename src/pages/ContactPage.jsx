import CTASection from '../components/CTASection'
import ContactInfoCard from '../components/ContactInfoCard'
import PageHero from '../components/PageHero'
import SectionHeader from '../components/SectionHeader'
import { contactCards, profile } from '../data/profile'

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Professional contact and profile links"
        description="A polished business contact page for employers, recruiters, clients, and collaborators."
      />

      <section className="section">
        <div className="container two-col two-col--asymmetric">
          <div>
            <SectionHeader
              eyebrow="Get in Touch"
              title="Open to professional conversations"
              description="Use the contact details below to connect for opportunities related to senior data engineering, cloud platform delivery, analytics engineering, and modern data infrastructure."
            />
            <div className="contact-grid">
              {contactCards.map((card) => (
                <ContactInfoCard key={card.label} card={card} />
              ))}
            </div>
          </div>

          <div className="panel">
            <div className="eyebrow">Profiles & Resume</div>
            <h3>{profile.name}</h3>
            <p>{profile.shortHeadline}</p>
            <div className="footer__links footer__links--stacked">
              {profile.socialLinks.map((link) => (
                <a key={link.label} href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Thank you for reviewing this profile"
        text="This multi-page React + Vite site is designed to present a polished, premium, and recruiter-ready professional brand grounded in the uploaded resume content."
        primaryLabel="Back to Home"
        primaryTo="/"
        secondaryLabel="Open Resume"
        secondaryTo="/Hemanth_Kurapati_Resume.pdf"
      />
    </>
  )
}
