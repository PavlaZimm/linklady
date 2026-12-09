// Úvodní obrázky článků, které nejsou v lib/editorial-guides.ts (1200 × 630, WebP).
export type BlogImage = { src: string; alt: string }

export const blogImages = {
  'co-obsahuje-seo-audit': { src: '/blog/co-obsahuje-seo-audit.webp', alt: "Ilustrační schéma SEO auditu: podklady z měřicích nástrojů, kontrola techniky a obsahu, nálezy seřazené podle priority v barvách LinkLady." },
  'jak-vytvorit-webovou-aplikaci': { src: '/blog/jak-vytvorit-webovou-aplikaci.webp', alt: "Ilustrační schéma vývoje webové aplikace: zadání procesu, prototyp a testování, spuštění a další verze v barvách LinkLady." },
  'webove-aplikace-priklady': { src: '/blog/webove-aplikace-priklady.webp', alt: "Ilustrační schéma webové aplikace ve firmě: ruční proces, aplikace s daty na jednom místě a příklady využití v barvách LinkLady." },
  'prodej-firmy-strategicky-krok': { src: '/blog/prodej-firmy-strategicky-krok.webp', alt: "Ilustrační schéma prodeje firmy: příprava čísel a procesů, ocenění a výběr investora, jednání a předání v barvách LinkLady." },
  'ai-agent': { src: '/blog/ai-agent.webp', alt: "Ilustrační schéma AI agenta: zadaný úkol a pravidla, agent s omezeným přístupem a kontrola člověkem v barvách LinkLady." },
  'automatizace': { src: '/blog/automatizace.webp', alt: "Ilustrační schéma automatizace: opakovaná ruční práce, propojení aplikací podle pravidel a ušetřený čas v barvách LinkLady." },
  'vibecoding': { src: '/blog/vibecoding.webp', alt: "Ilustrační schéma vibecodingu: zadání aplikace, návrh kódu s AI a kontrola člověkem včetně testů a bezpečnosti v barvách LinkLady." },
} satisfies Record<string, BlogImage>

export const ogImage = (image: BlogImage) => ({ url: image.src, width: 1200, height: 630, alt: image.alt })
export const schemaImage = (image: BlogImage) => `https://www.linklady.cz${image.src}`
