interface TimelineStepProps {
  number: number
  title: string
  description: string
  isLast?: boolean
}

export function TimelineStep({ number, title, description, isLast = false }: TimelineStepProps) {
  return (
    <div className="flex gap-5">
      <div className="flex flex-col items-center">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-[#8bc34a] text-base font-bold text-[#78a93f]">
          {number}
        </span>
        {!isLast && <span className="mt-2 h-16 w-px bg-[#8bc34a]/50" aria-hidden="true" />}
      </div>
      <div className={isLast ? '' : 'pb-10'}>
        <h3 className="section-title-green text-lg !font-semibold leading-7">{title}</h3>
        <p className="mt-2 text-base leading-6 text-slate-600">{description}</p>
      </div>
    </div>
  )
}
