import Link from "next/link";
import { notFound } from "next/navigation";
import Navigation from "@/components/navigation";
import SiteFooter from "@/components/site-footer";
import ContactForm from "@/components/contact-form";
import GoogleReviews from "@/components/google-reviews";
import JsonLd from "@/components/json-ld";
import { services } from "@/lib/services";
import { pageMetadata } from "@/lib/creative-metadata";
export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const s = services.find((s) => s.slug === slug);
  return s ? pageMetadata(`/sluzby/${slug}`, s.seoTitle ?? s.title, s.metaDescription ?? s.intro) : {};
}
export default async function Service({ params }: Props) {
  const { slug } = await params;
  const s = services.find((s) => s.slug === slug);
  if (!s) notFound();
  const related = services.find((t) => t.slug === s.related)!;
  return (
    <>
      <Navigation />
      <main id="main-content">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Service",
            "@id":"https://www.linklady.cz/sluzby/"+s.slug+"#service",serviceType:s.title,areaServed:{"@type":"Country",name:"Česko"},
            name: s.title,
            description: s.intro,
            url: `https://www.linklady.cz/sluzby/${s.slug}`,
            provider: { "@id": "https://www.linklady.cz/#business" },
          }}
        />
        <JsonLd data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Úvod", item: "https://www.linklady.cz" },
            { "@type": "ListItem", position: 2, name: "Služby", item: "https://www.linklady.cz/sluzby" },
            { "@type": "ListItem", position: 3, name: s.title, item: `https://www.linklady.cz/sluzby/${s.slug}` },
          ],
        }} />
        <header className="cf-page-hero">
          <div className="cf-wrap">
            <Link className="cf-back" href="/sluzby">
              ← Všechny služby
            </Link>
            <p className="cf-eyebrow">SLUŽBY / LINKLADY</p>
            <h1>{s.title}</h1>
            <p>{s.intro}</p>
            <a className="cf-button" href="#poptavka">
              {s.ctaLabel ?? "Probrat projekt"}
            </a>
          </div>
        </header>
        {s.packages && (
          <section className="cf-wrap cf-section" id="cenik" aria-labelledby="service-packages-heading">
            <p className="cf-eyebrow">JAK MŮŽEME ZAČÍT</p>
            <h2 id="service-packages-heading">Přehled balíčků a orientační ceny</h2>
            <p className="cf-lede">
              Konkrétní cenu, rozsah a termín si vždy potvrdíme předem podle velikosti webu a zadání.
            </p>
            <div className="grid gap-6 md:grid-cols-3">
              {s.packages.map((pkg) => (
                <article key={pkg.title} className="rounded-2xl border border-[#151D32]/15 bg-white p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold mb-2">{pkg.title}</h3>
                    <p className="text-2xl font-extrabold text-[#3656F5] mb-4">{pkg.price}</p>
                    <p className="text-[#526176] leading-relaxed mb-4">{pkg.text}</p>
                    <p className="text-sm text-[#526176]">{pkg.detail}</p>
                  </div>
                  <div className="mt-6">
                    <a className="cf-text-link" href="#poptavka">
                      Vybrat tento krok
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
        <div className="cf-wrap cf-section cf-service-body">
          {s.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              <p>{section.text}</p>
              <ul>
                {section.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </section>
          ))}
          {s.questions && (
            <section>
              <h2>Na co se často ptáte</h2>
              <div className="cf-faq">
                {s.questions.map(({ question, answer }) => (
                  <details key={question}><summary>{question}</summary><p>{answer}</p></details>
                ))}
              </div>
            </section>
          )}
          <section>
            <h2>Prohlédněte si také</h2>
            {s.reading?.map(({ href, label }) => (
              <p key={href}><Link className="cf-text-link" href={href}>{label}</Link></p>
            ))}
            <p>
              <Link className="cf-text-link" href={s.legacy}>
                {s.legacyLabel}
              </Link>
            </p>
            <p>
              <Link className="cf-text-link" href={`/sluzby/${related.slug}`}>
                {related.title}
              </Link>
            </p>
            {s.slug === "ai-automatizace" && (
              <p>
                <Link className="cf-text-link" href="/ai-agent">
                  AI agenti a asistenti
                </Link>
              </p>
            )}
            <p>
              <Link className="cf-text-link" href="/projekty">
                Prohlédnout projekty
              </Link>
            </p>
          </section>
          <section id="poptavka">
            <ContactForm
              service={s.title}
              title={s.slug === "seo" ? "Domluvte si 15min konzultaci zdarma" : undefined}
              subtitle={s.contactPrompt ?? "Napište, co potřebujete změnit a jaký web máte. Domluvíme se, kde začít."}
            />
          </section>
        </div>
        {s.showReviews && <GoogleReviews />}
      </main>
      <SiteFooter />
    </>
  );
}
