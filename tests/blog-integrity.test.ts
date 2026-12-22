import { existsSync } from "node:fs";
import { expect, it } from "vitest";
import sitemap from "../app/sitemap";
import { guides } from "../lib/editorial-guides";
import { restoredArticles } from "../lib/restored-articles";

it("keeps all articles discoverable at their original URLs", () => {
  const pages = sitemap();
  const urls = new Map(
    pages.map((page) => [new URL(page.url).pathname, page.lastModified]),
  );
  expect(urls.size).toBe(pages.length);
  for (const entry of restoredArticles)
    expect(urls.has("/" + entry.slug + "/")).toBe(true);
  for (const guide of guides) {
    expect(urls.get("/blog/" + guide.slug)).toBe(guide.updated ?? guide.date);
    if (guide.updated) expect(guide.updated >= guide.date).toBe(true);
    if (guide.heroImage)
      expect(existsSync("public" + guide.heroImage), guide.slug).toBe(true);
    expect(new Set(guide.sections.map((section) => section.id)).size).toBe(
      guide.sections.length,
    );
  }
});
