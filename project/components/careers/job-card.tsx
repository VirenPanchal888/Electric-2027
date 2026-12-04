interface JobCardProps {
  id: string
  title: string
  department: string
  location: string
  experience: string
  type: 'Full-Time' | 'Part-Time' | 'Internship'
  description: string
}

export function JobCard({ title, department, location, experience, type, description }: JobCardProps) {
  const message = encodeURIComponent(`Hello, I would like to enquire about the ${title} position.`)

  return (
    <article className="corporate-card flex flex-col p-6 md:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-slate-600">{department}</p>
          <h3 className="mt-2 text-xl font-semibold text-slate-900">{title}</h3>
        </div>
        <span className="rounded-full bg-[#edf3e8] px-4 py-1 text-sm font-medium text-[#526d35]">{type}</span>
      </div>
      <p className="mt-4 text-base leading-7 text-slate-600">{description}</p>
      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm leading-6 text-slate-600">
        <p><span className="font-semibold text-slate-800">Location:</span> {location}</p>
        <p><span className="font-semibold text-slate-800">Experience:</span> {experience}</p>
      </div>
      <div className="mt-auto pt-6">
        <a href={`https://wa.me/919209254245?text=${message}`} className="corporate-button corporate-button-green !text-[#171727] inline-flex !text-base !font-medium !normal-case">Enquire on WhatsApp<span className="sr-only"> about {title}</span></a>
      </div>
    </article>
  )
}
