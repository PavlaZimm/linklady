import Image from 'next/image'

export default function ArticleHeroImage({ src, alt, className = 'mb-12' }: { src: string; alt: string; className?: string }) {
  return <figure className={className}>
    <Image src={src} alt={alt} width={1200} height={630} priority className="w-full h-auto rounded-2xl border border-slate-200" />
    <figcaption className="mt-3 text-sm text-slate-600">Ilustrační schéma postupu, nikoli snímek konkrétní aplikace.</figcaption>
  </figure>
}
