import Link from 'next/link'

interface JobCardProps {
  title: string
  department: string
  location: string
  experience: string
  type: 'Full-Time' | 'Part-Time' | 'Internship'
  description: string
}

const typeBadgeStyles = {
  'Full-Time': 'bg-[#eef6e3] text-[#4f7a22]',
  'Part-Time': 'bg-slate-100 text-slate-700',
  Internship: 'bg-[#171727]/10 text-[#171727]',
}

export function JobCard({ title, department, location, experience, type, description }: JobCardProps) {
  return (
    <article className="corporate-card flex flex-col border border-slate-200 p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="section-title-green text-xl !font-semibold">{title}</h3>
          <p className="mt-1 text-sm text-slate-500">{department}</p>
        </div>
        <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${typeBadgeStyles[type]}`}>{type}</span>
      </div>

      <p className="mt-4 line-clamp-2 text-base leading-6 text-slate-600">{description}</p>

      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-base text-slate-600">
        <div>
          <span className="font-semibold text-slate-900">Location:</span> {location}
        </div>
        <div>
          <span className="font-semibold text-slate-900">Experience:</span> {experience}
        </div>
      </div>

      <Link
        href="/contact"
        className="corporate-button corporate-button-green mt-6 w-fit !text-base !font-medium !normal-case"
      >
        Apply now
      </Link>
    </article>
  )
}
