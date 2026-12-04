export type Certification = {
  title: string
  image: string
  width: number
  height: number
}

export const certificationsHeroText =
  'Showcasing our Government licenses, electrical certifications, and compliance approvals that reflect our commitment to quality and safety.'

export const certifications: Certification[] = [
  {
    title: 'Electrical Supervisor Competency Certificate',
    image: '/images/certifications/electrical-supervisor-competency.png',
    width: 463,
    height: 771,
  },
  {
    title: 'Electrical Inspector Permit',
    image: '/images/certifications/electrical-inspector-permit.png',
    width: 750,
    height: 1062,
  },
  {
    title: 'Udyam Registration Certificate (MSME Certificate)',
    image: '/images/certifications/udyam-registration.png',
    width: 491,
    height: 695,
  },
  {
    title: 'Certificate of Provisional Registration',
    image: '/images/certifications/provisional-registration.png',
    width: 491,
    height: 695,
  },
  {
    title: 'Electrical Contractor Licence',
    image: '/images/certifications/electrical-contractor-licence.png',
    width: 585,
    height: 774,
  },
]
