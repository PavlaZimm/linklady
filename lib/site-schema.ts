export const origin = "https://www.linklady.cz";
export const person = {
  "@id": origin + "/#person",
  "@type": "Person",
  name: "Pavla Zimmermannová",
  url: origin + "/o-mne",
};
export const publisher = { "@id": origin + "/#business" };
export function pageGraph(
  path: string,
  name: string,
  items?: { href: string; title: string }[],
) {
  const url = origin + path;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": items ? "CollectionPage" : "WebPage",
        "@id": url + "#webpage",
        name,
        url,
        inLanguage: "cs",
        isPartOf: { "@id": origin + "/#website" },
        breadcrumb: { "@id": url + "#breadcrumbs" },
        ...(items
          ? {
              mainEntity: {
                "@type": "ItemList",
                numberOfItems: items.length,
                itemListElement: items.map((item, index) => ({
                  "@type": "ListItem",
                  position: index + 1,
                  name: item.title,
                  url: origin + item.href,
                })),
              },
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        "@id": url + "#breadcrumbs",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Úvod",
            item: origin + "/",
          },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
  };
}
export const articles = {
  "ai-agent": {
    title: "AI agent: co to je, jak funguje a k čemu ho využijete",
    date: "2026-04-06",
    updated: "2026-11-22",
  },
  automatizace: {
    title: "Automatizace pro malé firmy: co se vyplatí a co ne",
    date: "2026-02-28",
    updated: "2026-11-23",
  },
  vibecoding: {
    title: "Vibecoding – programování pomocí AI",
    date: "2026-03-03",
    updated: "2026-11-22",
  },
};
export function articleNode(slug: keyof typeof articles, description: string) {
  const url = origin + "/" + slug,
    entry = articles[slug];
  return {
    "@type": "Article",
    "@id": url + "#article",
    url,
    headline: entry.title,
    description,
    image: origin + "/blog/" + slug + ".webp",
    inLanguage: "cs",
    author: person,
    publisher,
    datePublished: entry.date,
    dateModified: entry.updated,
    mainEntityOfPage: url,
  };
}
