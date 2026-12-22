"use client";
import Link from "next/link";
import { useState } from "react";
export type BlogItem = {
  href: string;
  title: string;
  description: string;
  topic: "SEO" | "Weby" | "AI" | "Další";
  date?: string;
  dateLabel?: string;
};
const topics = ["Vše", "SEO", "Weby", "AI", "Další"] as const;
export default function BlogList({ articles }: { articles: BlogItem[] }) {
  const [topic, setTopic] = useState<(typeof topics)[number]>("Vše");
  const visible = articles
    .filter((a) => topic === "Vše" || a.topic === topic)
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
  const featured =
    visible.find((a) => a.href === "/blog/seo-optimalizace-webu") ?? visible[0];
  return (
    <section className="journal" aria-label="Články a průvodci">
      <div className="mast">
        <h1>
          Blog<span>.</span>
        </h1>
        <div role="group" aria-label="Filtrovat články podle tématu">
          {topics.map((t) => (
            <button
              type="button"
              key={t}
              aria-pressed={t === topic}
              onClick={() => setTopic(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <p role="status" className="sr-only">
        Zobrazeno {visible.length} z {articles.length}
      </p>
      {visible.length > 0 &&
        [featured, ...visible.filter((a) => a !== featured)].map((a, i) => (
          <article key={a.href}>
            <Link className={i === 0 ? "feature" : "entry"} href={a.href}>
              <div>
                <div className="meta">
                  <b>{a.topic}</b>
                  {a.date && <time dateTime={a.date}>{a.dateLabel}</time>}
                </div>
                <h2>{a.title}</h2>
                <p>{a.description}</p>
              </div>
              {i === 0 && a.topic === "SEO" ? (
                <div aria-hidden className="paint" />
              ) : (
                <span>Číst článek</span>
              )}
            </Link>
          </article>
        ))}
      <div className="more">
        <Link href="/o-mne">O autorce blogu</Link>
        <Link href="/ebook">E-book o AI</Link>
      </div>
    </section>
  );
}
