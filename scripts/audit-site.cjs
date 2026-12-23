const { JSDOM } = require("jsdom");
const fs = require("node:fs");
const origin = "https://www.linklady.cz";
const base = process.argv[2] || origin;
const problems = [];
async function read(path) {
  const r = await fetch(base + path, { redirect: "manual" });
  if (r.status !== 200) throw Error(path + " " + r.status);
  return await r.text();
}
async function run() {
  const paths = [
    ...(await read("/sitemap.xml")).matchAll(/<loc>(.*?)<\/loc>/g),
  ].map((m) => new URL(m[1]).pathname);
  const queue = [...paths],
    seen = new Map(),
    assets = new Set(),
    rows = [];
  const blog = new JSDOM(await read("/blog"), { url: origin + "/blog" }).window
    .document;
  const posts = [...blog.querySelectorAll("article a")].map((a) => a.pathname);
  for (const path of posts)
    if (!paths.includes(path)) problems.push([path, "not in sitemap"]);
  async function worker() {
    while (queue.length) {
      const path = queue.shift(),
        url = origin + path;
      const doc = new JSDOM(await read(path), { url }).window.document;
      const all = (q) => [...doc.querySelectorAll(q)];
      const schemas = all('script[type="application/ld+json"]').flatMap(
        (el) => {
          const x = JSON.parse(el.textContent);
          return x["@graph"] || [x];
        },
      );
      const types = schemas.map((x) => x["@type"]);
      const check = (v, k) => {
        if (!v) problems.push([path, k]);
      };
      const description = doc.querySelector("meta[name=description]")?.content;
      const og = doc.querySelector('meta[property="og:image"]')?.content;
      for (const value of [doc.title, description]) {
        check(
          value && !seen.has(value),
          "missing or repeated " + value + " " + seen.get(value),
        );
        seen.set(value, path);
      }
      check(
        all("link[rel=canonical]").length === 1 &&
          new URL(doc.querySelector("link[rel=canonical]").href).pathname ===
            path,
        "canonical",
      );
      check(
        !doc.querySelector("meta[name=robots]")?.content.includes("noindex"),
        "robots",
      );
      check(all("h1").length === 1, "heading");
      check(og, "og:image");
      if (
        ["/", "/sluzby/seo", "/seo-konzultant-usti-nad-labem"].includes(path)
      ) {
        const reviews = doc.querySelector("#recenze");
        check(
          reviews?.querySelector("blockquote") &&
            reviews.querySelector("figcaption"),
          "client quotes",
        );
        check(
          reviews?.querySelector("time[datetime]") &&
            reviews.querySelector('a[href^="https://www.google.com/"]'),
          "review source and date",
        );
        check(
          !schemas.some(
            (s) =>
              s["@type"] === "Organization" && (s.aggregateRating || s.review),
          ),
          "self-serving review markup",
        );
      }
      if (og?.startsWith(origin + "/")) assets.add(new URL(og).pathname);
      check(schemas.length >= 4, "page schema");
      if (path !== "/")
        check(
          schemas.find((x) => x["@type"] === "BreadcrumbList")?.itemListElement
            .length >= 2,
          "breadcrumbs",
        );
      const post = schemas.find((x) => x["@type"] === "Article");
      if (posts.includes(path)) {
        for (const date of [post?.datePublished, post?.dateModified])
          check(
            date &&
              /T.*(Z|[+-]\d{2}:\d{2})$/.test(date) &&
              Number.isFinite(Date.parse(date)),
            "timestamp " + date,
          );
        check(
          post?.author &&
            post?.datePublished &&
            post?.dateModified &&
            post?.headline &&
            post?.url === url,
          "Article",
        );
        check(post?.image === og && og?.endsWith(".webp"), "image");
        check(
          all("time").some(
            (t) =>
              t.dateTime.slice(0, 10) === post?.datePublished?.slice(0, 10),
          ),
          "date",
        );
        check(doc.querySelector('main a[href="/o-mne"]'), "author");
      }
      const links = all("a[href]").filter((a) => a.origin === origin);
      for (const a of links) {
        check(
          paths.includes(a.pathname) || a.pathname.startsWith("/#"),
          "link " + a.pathname,
        );
        if (a.pathname === path && a.hash)
          check(
            doc.getElementById(decodeURIComponent(a.hash.slice(1))),
            "anchor " + a.hash,
          );
      }
      rows.push({
        path,
        title: doc.title,
        description,
        og,
        types: types.slice(3),
        words: doc.querySelector("main").textContent.trim().split(/\s+/).length,
        internal: links.length,
        article: !!post,
      });
      doc.defaultView.close();
    }
  }
  await Promise.all([worker(), worker(), worker()]);
  for (const img of assets) {
    const r = await fetch(base + img, { method: "HEAD" });
    if (!r.ok || !r.headers.get("content-type")?.startsWith("image/"))
      problems.push([img, r.status]);
  }
  console.log({
    pages: paths.length,
    posts: posts.length,
    assets: assets.size,
    problems,
  });
  if (process.argv[3])
    fs.writeFileSync(
      process.argv[3],
      JSON.stringify({ rows, problems }, null, 2),
    );
  if (problems.length) process.exitCode = 1;
}
run().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
