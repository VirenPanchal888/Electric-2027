import Image from 'next/image'
import type { Certification } from './certifications-data'

type CertificationCardProps = {
  certification: Certification
}

export function CertificationCard({ certification }: CertificationCardProps) {
  return (
    <figure className="corporate-card flex h-full flex-col overflow-hidden">
      <div className="flex flex-1 items-center justify-center bg-slate-100 p-3">
        <Image
          src={certification.image}
          alt={`Scanned copy of the ${certification.title}`}
          width={certification.width}
          height={certification.height}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
          className="h-auto w-full rounded-sm object-contain"
        />
      </div>
      <figcaption className="px-5 py-4 text-center text-base font-semibold leading-snug text-[#171727]">{certification.title}</figcaption>
    </figure>
  )
}
