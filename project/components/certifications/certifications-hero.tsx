import { certificationsHeroText } from './certifications-data'

export function CertificationsHero() {
  return (
    <section className="bg-[#171727] px-5 py-16 text-white md:px-12 md:py-20">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-medium leading-tight md:text-[44px]">Certifications &amp; Approvals</h1>
        <p className="mt-5 text-base leading-[1.6] text-white/85 md:text-lg">{certificationsHeroText}</p>
      </div>
    </section>
  )
}
