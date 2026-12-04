import { Check } from 'lucide-react'

interface ChecklistCardProps {
  title: string
  items: string[]
}

export function ChecklistCard({ title, items }: ChecklistCardProps) {
  return (
    <article className="corporate-card p-7">
      <h3 className="section-title-green text-xl !font-semibold">{title}</h3>
      <ul className="mt-6 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-base leading-6 text-slate-700">
            <Check className="mt-0.5 size-4 shrink-0 text-[#76aa3d]" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  )
}
