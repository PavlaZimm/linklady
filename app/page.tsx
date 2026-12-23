import Navigation from '@/components/navigation'
import type { Metadata } from 'next'
import HomePageContent from '@/components/home-page-content'
import JsonLd from '@/components/json-ld'
import { getPageMetadata } from '@/lib/page-metadata'
import { orderedServices } from '@/lib/services'

export const metadata: Metadata = getPageMetadata('/')

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.linklady.cz/#webpage",
      url: "https://www.linklady.cz",
      name: metadata.title,
      description: metadata.description,
      isPartOf: { "@id": "https://www.linklady.cz/#website" },
      about: { "@id": "https://www.linklady.cz/#business" },
      inLanguage: "cs",
    },
    {
      "@type": "ItemList",
      "@id": "https://www.linklady.cz/#services",
      name: "Služby online marketingu",
      itemListElement: orderedServices.filter(s=>["tvorba-webu","seo","ai-automatizace"].includes(s.slug)).map((service, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: service.seoTitle ?? service.title,
        url: `https://www.linklady.cz/sluzby/${service.slug}`,
      })),
    },
  ],
}

export default function Home() {
  return (
    <>
      <link rel="preload" as="image" href="/showcase/pavla.webp" fetchPriority="high" /><JsonLd data={jsonLd} />
      <Navigation />
      <HomePageContent />
    </>
  )
}

