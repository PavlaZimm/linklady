import { expect, it } from "vitest";
import { guides } from "../lib/editorial-guides";
import { articles } from "../lib/site-schema";
import { articleTime, schemaValue } from "../lib/article-times";
it("keeps dates tied to the correct article release", () => {
  for (const a of [
    ...guides,
    ...Object.entries(articles).map(([slug, v]) => ({ slug, ...v })),
  ]) {
    const start = articleTime(a.slug, a.date),
      end = articleTime(a.slug, a.updated ?? a.date);
    expect(start, a.slug).toMatch(/T.*(Z|[+-]\d\d:\d\d)$/);
    expect(end, a.slug).toMatch(/T.*(Z|[+-]\d\d:\d\d)$/);
    expect(Date.parse(end)).toBeGreaterThanOrEqual(Date.parse(start));
  }
});
it("preserves timestamps and does not invent unknown times", () => {
  const datePublished = "2021-06-22T11:41:26+00:00";
  const data = {
    "@type": "Article",
    url: "/blog/gemini-helium",
    datePublished,
    dateModified: "2026-12-19",
  };
  expect(JSON.parse(JSON.stringify(data, schemaValue))).toEqual({
    ...data,
    dateModified: "2026-12-19T10:51:40+01:00",
  });
  expect(articleTime("gemini-helium", "2027-01-01")).toBe("2027-01-01");
});
