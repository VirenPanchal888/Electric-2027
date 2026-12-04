import Image from 'next/image'

interface FeatureCardProps {
  iconUrl: string
  title: string
  description: string
}

export function FeatureCard({ iconUrl, title, description }: FeatureCardProps) {
  return (
    <article className="corporate-card flex flex-col p-7">
      <Image src={iconUrl} alt="" width={64} height={64} className="size-16 object-contain" />
      <h3 className="section-title-green mt-6 text-lg !font-semibold leading-6">{title}</h3>
      <p className="mt-3 text-base leading-6 text-slate-600">{description}</p>
    </article>
  )
}
