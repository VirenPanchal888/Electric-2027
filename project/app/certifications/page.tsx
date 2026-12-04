import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { CertificationCard } from '@/components/certifications/certification-card'
import { CertificationsHero } from '@/components/certifications/certifications-hero'
import { certifications } from '@/components/certifications/certifications-data'

export const metadata = {
  title: 'Certifications & Approvals | Omkar Electricals',
  description: 'Government electrical licences, contractor certifications, MSME registration, and compliance approvals held by Omkar Electricals.',
}

export default function CertificationsPage() {
  return (
    <>
      <Header />
      <main>
        <CertificationsHero />

        <section className="bg-white px-5 py-12 md:px-8 md:py-16" aria-label="Certificates and approvals">
          <ul className="mx-auto grid max-w-7xl gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((certification) => (
              <li key={certification.title}>
                <CertificationCard certification={certification} />
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  )
}
