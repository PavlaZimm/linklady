import { articles } from "./site-schema";
import type { Metadata } from "next";

import siteMetadata from "@/app/metadata.json";

type PagePath = keyof typeof siteMetadata;

export function getPageMetadata(path: PagePath): Metadata {
  const page = siteMetadata[path];

  const article = articles[path.slice(1) as keyof typeof articles];
  return {
    ...(article
      ? {
          authors: [
            {
              name: "Pavla Zimmermannová",
              url: "https://www.linklady.cz/o-mne",
            },
          ],
        }
      : {}),
    ...page,
    openGraph: {
      ...(article
        ? {
            type: "article" as const,
            publishedTime: article.date,
            modifiedTime: article.updated,
          }
        : { type: "website" as const }),
      locale: "cs_CZ",
      siteName: "Linklady.cz",
      ...page.openGraph,
    },
    twitter: {
      card: "summary_large_image",
      title: page.openGraph.title,
      description: page.openGraph.description,
      images: page.openGraph.images.map((image) => image.url),
    },
  };
}
