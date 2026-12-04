import type { PolicySectionData } from './policy-content'

type PolicySectionProps = {
  section: PolicySectionData
  number: number
}

const linkClassName =
  'font-medium text-[#171727] underline decoration-[#8bc34a] underline-offset-4 transition-colors hover:text-[#76aa3d]'

export function PolicySection({ section, number }: PolicySectionProps) {
  const headingId = `policy-section-${number}`

  return (
    <section aria-labelledby={headingId} className="mt-10 first:mt-0">
      <h2 id={headingId} className="text-xl font-semibold text-[#171727] md:text-2xl">
        {`${number}. ${section.title}`}
      </h2>

      {section.body && <p className="mt-4 text-base leading-[1.6] text-slate-600">{section.body}</p>}

      {section.items && (
        <ul className="mt-4 list-disc space-y-3 pl-5 text-base leading-[1.6] text-slate-600 marker:text-[#8bc34a]">
          {section.items.map((item) => (
            <li key={item.text} className="pl-1">
              {item.lead && <strong className="font-semibold text-[#171727]">{`${item.lead} `}</strong>}
              {item.text}
            </li>
          ))}
        </ul>
      )}

      {section.closing && <p className="mt-4 text-base leading-[1.6] text-slate-600">{section.closing}</p>}

      {section.contact && (
        <div className="mt-4 space-y-2 text-base leading-[1.6] text-slate-600">
          <p className="font-semibold text-[#171727]">{section.contact.name}</p>
          <p>
            Email:{' '}
            <a href={`mailto:${section.contact.email}`} className={linkClassName}>
              {section.contact.email}
            </a>
          </p>
          <p>
            Phone:{' '}
            <a href={`tel:${section.contact.phone.replace(/\s/g, '')}`} className={linkClassName}>
              {section.contact.phone}
            </a>
          </p>
        </div>
      )}
    </section>
  )
}
