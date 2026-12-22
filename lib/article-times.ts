// First production commits and subsequent editorial revisions. Keep original
// WordPress timestamps. Never infer a time for an unknown publication date.
const releases: Record<string, string[]> = {};
function released(time: string, ...slugs: string[]) {
  for (const slug of slugs) (releases[slug] ??= []).push(time);
}
released("2026-02-27T18:29:53Z", "prodej-firmy-strategicky-krok");
released("2026-02-28T07:19:29Z", "automatizace");
released("2026-03-03T09:08:20Z", "vibecoding");
released("2026-04-06T20:09:37Z", "ai-agent");
released("2026-09-13T22:48:32+02:00", "jak-vytvorit-webovou-aplikaci");
released(
  "2026-09-19T11:55:29+02:00",
  "barterova-spoluprace-idealni-marketingovy-tah",
  "11-tipu-jak-ziskat-validni-zpetny-odkaz",
  "3-typy-zpetnych-odkazu-ktery-je-ten-spravny",
  "linkbuilding-outreach-jak-budovat-zpetne-odkazy-a-posilit-autoritu-webu",
);
released("2026-10-16T08:28:46+02:00", "co-obsahuje-seo-audit");
released(
  "2026-10-16T10:06:33+02:00",
  "zadani-webu",
  "analyza-klicovych-slov",
  "kolik-stoji-webove-stranky",
);
released("2026-10-31T09:28:05+01:00", "reporting-a-dashboard");
released(
  "2026-11-22T12:48:31+01:00",
  "automaticky-strih-videa",
  "automaticka-sprava-socialnich-siti",
);
released("2026-11-22T13:32:51+01:00", "ai-agent", "vibecoding");
released(
  "2026-11-23T09:15:22+01:00",
  "automatizace",
  "kolik-stoji-webove-stranky",
);
released("2026-12-07T08:48:38+01:00", "lokalni-seo");
released("2026-12-07T12:02:28+01:00", "jak-psat-texty-eeat-ai");
released(
  "2026-12-07T12:29:04+01:00",
  "seo-optimalizace-webu",
  "jak-ziskat-recenze-na-google",
);
released("2026-12-09T17:29:43+01:00", "canva-cora", "nano-banana-3");
released("2026-12-17T22:55:57+01:00", "gemini-titanium");
released("2026-12-18T09:14:25+01:00", "search-console-ai-overviews-kliky-api");
released("2026-12-19T10:51:40+01:00", "gemini-helium");
released(
  "2026-12-22T09:27:36+01:00",
  "claude-opus-5-6",
  "claude-sonnet-5-6",
  "claude-3d-builds",
);
released(
  "2026-12-22T14:54:12+01:00",
  "seo-optimalizace-webu",
  "jak-psat-texty-eeat-ai",
);
released(
  "2026-12-22T15:17:48+01:00",
  "lokalni-seo",
  "reporting-a-dashboard",
  "analyza-klicovych-slov",
  "co-obsahuje-seo-audit",
  "jak-vytvorit-webovou-aplikaci",
);

export function articleTime(url: string, date: string) {
  const slug = url.split("/").filter(Boolean).pop() ?? "";
  return releases[slug]?.find((time) => time.startsWith(date + "T")) ?? date;
}

export function schemaValue(
  this: Record<string, unknown>,
  key: string,
  value: unknown,
) {
  if (
    (key === "dateModified" || key === "datePublished") &&
    this["@type"] === "Article" &&
    typeof this.url === "string" &&
    typeof value === "string"
  )
    return articleTime(this.url, value);
  return value;
}
