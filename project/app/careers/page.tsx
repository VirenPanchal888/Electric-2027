import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { JobCard } from '@/components/careers/job-card'

export const metadata = {
  title: 'Careers | Omkar Electricals',
  description: 'Explore electrical careers and apprenticeship opportunities with Omkar Electricals in Maharashtra.',
}

const jobListings = [
  {
    id: 'senior-electrician',
    title: 'Senior Electrician',
    department: 'Technical',
    location: 'Kolhapur, Maharashtra',
    experience: '5+ years',
    type: 'Full-Time' as const,
    description: 'Lead electrical installations and maintenance projects with expertise in residential and commercial systems.',
  },
  {
    id: 'apprentice-electrician',
    title: 'Apprentice Electrician',
    department: 'Training',
    location: 'Multiple Locations',
    experience: 'Fresher',
    type: 'Internship' as const,
    description: 'Learn the electrical trade under expert supervision while gaining hands-on experience.',
  },
]

const reasons = [
  { title: 'Growth opportunities', description: 'Advance your career with continuous learning and development programs tailored to your goals.' },
  { title: 'Team culture', description: 'Work with experienced professionals in a supportive and inclusive environment.' },
  { title: 'Excellence', description: 'Be part of a company committed to quality, innovation, and customer satisfaction.' },
]

const applicantCategories = [
  { title: 'Fresh graduates', description: 'Start your career with structured training and mentorship programs.' },
  { title: 'Experienced professionals', description: 'Bring your expertise to challenging projects and lead teams.' },
  { title: 'Career changers', description: 'Transition into the electrical industry with our support programs.' },
  { title: 'Apprentices', description: 'Learn the trade through hands-on experience and expert guidance.' },
  { title: 'Technical specialists', description: 'Specialize in areas like renewable energy, automation, or IoT systems.' },
  { title: 'Management professionals', description: 'Lead teams and projects with strategic vision and expertise.' },
  { title: 'Safety professionals', description: 'Help ensure workplace safety and compliance standards are met.' },
  { title: 'Administrative staff', description: 'Support operations and client relationships from the office.' },
]

const benefitCategories = [
  { title: 'Professional benefits', items: ['Competitive salary packages', 'Health and life insurance', 'Professional development programs', 'Certification reimbursement'] },
  { title: 'Work-life balance', items: ['Flexible working hours', 'Work-life balance initiatives', 'Paid time off (PTO)', 'Holiday bonuses'] },
  { title: 'Growth & development', items: ['Career advancement opportunities', 'Mentorship programs', 'Skills training workshops', 'Leadership development'] },
  { title: 'Company culture', items: ['Inclusive work environment', 'Team building activities', 'Recognition programs', 'Community involvement opportunities'] },
]

const timelineSteps = [
  { title: 'Apply through WhatsApp', description: 'Submit your application with your resume and cover letter through WhatsApp.' },
  { title: 'Interview', description: 'Our senior professionals review your application and conduct an initial face-to-face interview.' },
  { title: 'Technical assessment', description: 'Qualified candidates participate in a technical assessment or skills evaluation.' },
  { title: 'Final interview & offer', description: 'Meet with senior management for a final discussion and offer.' },
]

export default function CareersPage() {
  return (
    <>
      <Header />
      <main>
        <section className="hero-image-waiting min-h-[330px] md:min-h-[410px]">
          <div className="mx-auto flex min-h-[330px] max-w-7xl flex-col items-start justify-center py-16 text-white md:min-h-[410px] md:py-20">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[#9bd05c]">Careers at Omkar Electricals</p>
            <h1 className="max-w-3xl text-balance text-4xl font-semibold leading-tight md:text-6xl">Build your career with us</h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-white/90 md:text-lg">Join a team committed to safe, dependable electrical work and grow your skills on projects across Maharashtra.</p>
            <a href="#positions" className="corporate-button corporate-button-green !text-[#171727] mt-8 inline-flex min-w-52 !text-base !font-medium !normal-case">Explore positions</a>
          </div>
        </section>

        <section className="bg-white py-12 md:py-16">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-3xl">
              <h2 className="section-title-green !text-[#527e25] text-2xl !font-semibold md:text-3xl">Why join Omkar Electricals?</h2>
              <p className="mt-5 text-base leading-7 text-slate-600">Good work starts with good people. Join us in delivering electrical solutions with care, skill and a shared commitment to safety.</p>
            </div>
            <div className="mt-10 grid gap-8 border-t border-slate-200 pt-8 md:grid-cols-3 md:gap-12">
              {reasons.map((reason) => (
                <article key={reason.title}>
                  <h3 className="text-xl font-semibold text-slate-900">{reason.title}</h3>
                  <p className="mt-3 text-base leading-7 text-slate-600">{reason.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="positions" className="scroll-mt-6 bg-[#f8f8f8] py-12 md:py-16">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-slate-600">Find your next opportunity</p>
                <h2 className="section-title-green !text-[#527e25] mt-3 text-2xl !font-semibold md:text-3xl">Open positions</h2>
              </div>
              <p className="max-w-md text-base leading-7 text-slate-600">Explore the roles below and get in touch with our team to learn more.</p>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {jobListings.map((job) => <JobCard key={job.id} {...job} />)}
            </div>
          </div>
        </section>

        <section className="bg-white py-12 md:py-16">
          <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center md:gap-16">
            <div className="overflow-hidden rounded-md">
              <img src="/contractor-working.jpeg" alt="Electrician working on an electrical panel" className="aspect-[4/3] w-full object-cover" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-slate-600">Learn alongside our team</p>
              <h2 className="section-title-green !text-[#527e25] mt-3 text-2xl !font-semibold md:text-3xl">Apprenticeship program</h2>
              <p className="mt-5 text-base leading-7 text-slate-600">Our structured apprenticeship program is designed to teach you the electrical trade from the ground up. Learn from industry experts while earning and gaining practical experience, along with a professional experience letter with a government stamp.</p>
              <ul className="mt-6 flex list-disc flex-col gap-3 pl-5 text-base leading-7 text-slate-600 marker:text-[#8bc34a]">
                <li>Comprehensive training curriculum</li>
                <li>Hands-on project experience</li>
                <li>Mentorship from senior electricians</li>
                <li>Certification upon completion</li>
                <li>Competitive stipend during training</li>
              </ul>
              <a href="#positions" className="corporate-button corporate-button-green !text-[#171727] mt-8 inline-flex !text-base !font-medium !normal-case">Explore apprenticeships</a>
            </div>
          </div>
        </section>

        <section className="bg-[#f8f8f8] py-12 md:py-16">
          <div className="mx-auto max-w-7xl">
            <h2 className="section-title-green !text-[#527e25] text-2xl !font-semibold md:text-3xl">Opportunities for everyone</h2>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">Whether you&apos;re starting out or bringing years of experience, there are many ways to contribute to our team.</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {applicantCategories.map((category) => (
                <article key={category.title} className="corporate-card p-6">
                  <h3 className="text-lg font-semibold text-slate-900">{category.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{category.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white py-12 md:py-16">
          <div className="mx-auto max-w-7xl">
            <h2 className="section-title-green !text-[#527e25] text-2xl !font-semibold md:text-3xl">What we offer</h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {benefitCategories.map((category) => (
                <article key={category.title} className="border-t border-slate-200 pt-5">
                  <h3 className="text-lg font-semibold text-slate-900">{category.title}</h3>
                  <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-sm leading-6 text-slate-600 marker:text-[#8bc34a]">
                    {category.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f8f8f8] py-12 md:py-16">
          <div className="mx-auto max-w-7xl">
            <h2 className="section-title-green !text-[#527e25] text-2xl !font-semibold md:text-3xl">Application process</h2>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">Here&apos;s what to expect when you apply to join our team.</p>
            <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {timelineSteps.map((step, index) => (
                <li key={step.title}>
                  <span className="flex size-12 items-center justify-center rounded-full border border-[#8bc34a] text-sm font-bold text-[#638d30]">{index + 1}</span>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-white py-12 md:py-16">
          <div className="mx-auto max-w-7xl">
            <h2 className="section-title-green !text-[#527e25] text-2xl !font-semibold md:text-3xl">Employment opportunities</h2>
            <p className="mt-4 max-w-3xl text-base leading-7 text-slate-600">Whether you&apos;re looking for permanent or temporary positions, explore opportunities across departments and skill levels.</p>
            <div className="mt-8 grid gap-8 border-t border-slate-200 pt-8 md:grid-cols-3">
              {[
                { title: 'Permanent positions', description: 'Full-time roles with benefits and growth opportunities.' },
                { title: 'Contract positions', description: 'Flexible work arrangements for project-based assignments.' },
                { title: 'Internship programs', description: 'Gain experience and develop professional skills with mentorship.' },
              ].map((opportunity) => (
                <article key={opportunity.title}>
                  <h3 className="text-lg font-semibold text-slate-900">{opportunity.title}</h3>
                  <p className="mt-3 text-base leading-7 text-slate-600">{opportunity.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#333741] py-14 text-white md:py-16">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-3xl font-semibold md:text-4xl">Ready to start your journey?</h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-slate-200">Tell us about yourself and explore where your skills could take you with Omkar Electricals.</p>
            </div>
            <Link href="https://wa.me/919209254245" className="corporate-button corporate-button-green !text-[#171727] inline-flex w-fit !text-base !font-medium !normal-case">Contact us on WhatsApp</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
