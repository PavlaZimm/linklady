// Úvodní obrázky článků, které nejsou v lib/editorial-guides.ts (1200 × 630, WebP).
export type BlogImage = { src: string; alt: string }

export const blogImages = {
  'co-obsahuje-seo-audit': { src: '/blog/co-obsahuje-seo-audit.webp', alt: "Kontrolní seznam pod lupou" },
  'jak-vytvorit-webovou-aplikaci': { src: '/blog/jak-vytvorit-webovou-aplikaci.webp', alt: "Okno webové aplikace a kód" },
  'prodej-firmy-strategicky-krok': { src: '/blog/prodej-firmy-strategicky-krok.webp', alt: "Budova firmy a podání ruky" },
  'ai-agent': { src: '/blog/ai-agent.webp', alt: "Chatovací okno a AI agent" },
  'automatizace': { src: '/blog/automatizace.webp', alt: "Propojené kroky procesu a hodiny" },
  'vibecoding': { src: '/blog/vibecoding.webp', alt: "Terminál a zpráva s kódem" },
} satisfies Record<string, BlogImage>

export const ogImage = (image: BlogImage) => ({ url: image.src, width: 1200, height: 630, alt: image.alt })
export const schemaImage = (image: BlogImage) => `https://www.linklady.cz${image.src}`
