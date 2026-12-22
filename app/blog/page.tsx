import { guides } from '@/lib/editorial-guides'
import BlogList, { type BlogItem } from '@/components/blog-list'
import { restoredArticles } from '@/lib/restored-articles'
import Navigation from '@/components/navigation'

import type { Metadata } from 'next'
import JsonLd from '@/components/json-ld'
import SiteFooter from '@/components/site-footer'
import { getPageMetadata } from '@/lib/page-metadata'

export const metadata: Metadata = getPageMetadata('/blog')

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://www.linklady.cz/blog/#webpage",
      url: "https://www.linklady.cz/blog",
      name: "Blog: tipy pro marketing, SEO a AI nástroje",
      description: "Aktuální články o SEO strategiích, automatizaci a AI nástrojích pro online marketing.",
      isPartOf: { "@id": "https://www.linklady.cz/#website" },
      keywords: "SEO strategie, AI nástroje, automatizace procesů, lokální SEO",
      inLanguage: "cs",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Úvod",
          item: "https://www.linklady.cz",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Blog",
          item: "https://www.linklady.cz/blog",
        },
      ],
    },
  ],
}

const articles: BlogItem[] = [
  ...guides.map(g => ({href:`/blog/${g.slug}`,title:g.title,description:g.description,topic:g.topic,date:g.updated ?? g.date,dateLabel:(g.updated ? "Aktualizováno " : "") + new Intl.DateTimeFormat('cs-CZ', {dateStyle:'medium',timeZone:'UTC'}).format(new Date(`${g.updated ?? g.date}T12:00:00Z`))})),
  { href: '/blog/co-obsahuje-seo-audit', title: 'Co obsahuje SEO audit: postup a ukázky nálezů', description: 'Jak poznat použitelný audit, určit priority a ověřit opravy. S příklady z kontroly Linklady.', topic: 'SEO', date: '2026-10-16', dateLabel: '16. 10. 2026' },
  ...restoredArticles.map(article => ({ href: `/${article.slug}/`, title: article.title, description: article.description, topic: (article.category === 'Spolupráce' ? 'Další' : 'SEO') as BlogItem['topic'], date: '2026-09-19', dateLabel: 'Aktualizováno 19. 9. 2026' })),
  { href: '/blog/jak-vytvorit-webovou-aplikaci', title: 'Jak vytvořit webovou aplikaci krok za krokem', description: 'Zadání, návrh, realizace a testování první verze aplikace.', topic: 'Weby', date: '2026-09-13', dateLabel: '13. 9. 2026' },
  { href: '/ai-agent', title: 'AI agent: jak funguje a kdy ho využít', description: 'Průvodce možnostmi, cenovými faktory a kontrolou AI agentů.', topic: 'AI', date: '2026-10-16', dateLabel: '16. 10. 2026' },
  { href: '/automatizace', title: 'Automatizace pro malé firmy', description: 'Jak vybrat proces k automatizaci a ověřit, zda se změna vyplatí.', topic: 'AI', date: '2026-10-16', dateLabel: '16. 10. 2026' },
  { href: '/vibecoding', title: 'Vibecoding: tvorba s pomocí AI', description: 'Nástroje, pracovní postup a limity vývoje s pomocí AI.', topic: 'AI', date: '2026-09-13', dateLabel: '13. 9. 2026' },
  { href: '/blog/prodej-firmy-strategicky-krok', title: 'Prodej firmy jako strategický krok', description: 'Přehled témat, která provázejí přípravu na změnu vlastníka firmy.', topic: 'Další', date: '2026-02-27', dateLabel: '27. 2. 2026' },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white">
      <JsonLd data={jsonLd} />
      <Navigation />
      <main id="main-content">
      
      <BlogList articles={articles} />
      </main>
      <SiteFooter />
    </div>
  )
}
