import JsonLd from '@/components/json-ld'
import {pageGraph} from '@/lib/site-schema'
import Link from "next/link";
import Navigation from "@/components/navigation";
import SiteFooter from "@/components/site-footer";
import { orderedServices } from "@/lib/services";
import { pageMetadata } from "@/lib/creative-metadata";
export const metadata = pageMetadata(
  "/sluzby",
  "SEO služby a tvorba webových stránek",
  "SEO a obsah, linkbuilding, tvorba webů, webové aplikace a AI automatizace od Pavly Zimmermannové.",
);
export default function Services() {
  return (
    <>
      <Navigation />
      <main id="main-content"><JsonLd data={pageGraph("/sluzby","Služby",orderedServices.map(s=>({href:"/sluzby/"+s.slug,title:s.title})))}/>
        <header className="cf-page-hero">
          <div className="cf-wrap">
            <p className="cf-eyebrow">SLUŽBY / LINKLADY</p>
            <h1>
              SEO služby a tvorba
              <br />
              <em>webových stránek.</em>
            </h1>
            <p>
              SEO a tvorba webů jsou základ mé práce. Podle vašeho zadání
              je doplním obsahem, aplikací nebo automatizací.
            </p>
          </div>
        </header>
        <section
          className="cf-section cf-wrap cf-service-index"
          aria-label="Přehled služeb"
        >
          {orderedServices.map((s, i) => (
            <article key={s.slug} className={i < 2 ? "cf-main-offer" : undefined}>
              <p className="cf-eyebrow">0{i + 1}</p>
              <h2>{s.title}</h2>
              <p>{s.intro}</p>
              <Link href={`/sluzby/${s.slug}`} className="cf-text-link">
                Více o službě
              </Link>
            </article>
          ))}
          <article>
            <p className="cf-eyebrow">{String(orderedServices.length + 1).padStart(2, "0")}</p>
            <h2>Obsah a video</h2>
            <p>
              Články, obsah pro sociální sítě a střih videa jako součást vaší
              komunikace. Rozsah domluvíme podle konkrétního zadání.
            </p>
            <Link className="cf-text-link" href="/kontakt">
              Probrat obsah
            </Link>
          </article>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
