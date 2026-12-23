import Image from "next/image";
import Link from "next/link";
import SiteFooter from "./site-footer";
import InteractiveHero from "./interactive-hero";
import GoogleReviews from "./google-reviews";
import WorkSamples from "./work-samples";
export default function HomePageContent() {
  return (
    <>
      <main id="main-content" className="ll">
        <InteractiveHero />
        <section className="clients" id="prace">
          <div className="clienthead">
            <h2>Pro klienty</h2>
            <a href="#vlastni" className="line">
              Moje vlastní projekty ↓
            </a>
          </div>
          <div className="cases">
            <Link href="/projekty/autoskola-jana">
              <figure>
                <Image
                  width={1250}
                  height={660}
                  sizes="(max-width:760px) 90vw, 44vw"
                  loading="lazy"
                  src="/showcase/autoskolajana.cz.webp"
                  alt="Web Autoškoly Jana v Bílině"
                />
              </figure>
              <h3>Autoškola Jana</h3>
              <p>
                Škola si na webu sama upraví ceník, vypíše termíny kurzů a přidá
                aktuality.
              </p>
              <span className="line">Detail projektu</span>
            </Link>
            <Link href="/projekty/yes">
              <figure>
                <Image
                  width={1250}
                  height={660}
                  sizes="(max-width:760px) 90vw, 44vw"
                  loading="lazy"
                  src="/showcase/yes-rfq-formular.webp"
                  alt="Zadání poptávky v aukčním systému Yes.cz"
                />
              </figure>
              <h3>Yes.cz</h3>
              <p>
                Pro Yes.cz jsem vytvořila aukční systém. V jeho českém i
                anglickém formuláři zákazník zadá více produktů, množství a
                termín dodání.
              </p>
              <span className="line">Detail projektu</span>
            </Link>
            <Link href="/projekty/csz-novosedlice">
              <figure>
                <Image
                  width={1250}
                  height={660}
                  sizes="(max-width:760px) 90vw, 44vw"
                  loading="lazy"
                  src="/showcase/csznovosedlice.cz.webp"
                  alt="Web Českého svazu žen v Novosedlicích"
                />
              </figure>
              <h3>Český svaz žen Novosedlice</h3>
              <p>
                Na nový web jsem přenesla texty i fotky. Členky spolku si teď
                samy upraví kontakty a doplní fotogalerii z akcí.
              </p>
              <span className="line">Detail projektu</span>
            </Link>
            <Link href="/projekty/vse-pro-mineraly">
              <figure>
                <Image
                  width={1250}
                  height={660}
                  sizes="(max-width:760px) 90vw, 44vw"
                  loading="lazy"
                  src="/showcase/vsepromineraly.cz.webp"
                  alt="Katalog vitrín a vybavení pro sběratele minerálů"
                />
              </figure>
              <h3>Vše pro minerály</h3>
              <p>
                Pro rodinnou firmu jsem připravila katalog s filtry, košíkem a
                anglickou verzí. Produkty si firma spravuje sama.
              </p>
              <span className="line">Detail projektu</span>
            </Link>
          </div>
        </section>
        <WorkSamples />
        <section className="services" id="sluzby">
          <h2>S čím vám pomůžu</h2>
          <div className="offers">
            <Link href="/sluzby/tvorba-webu">
              <svg viewBox="0 0 72 64" aria-hidden="true">
                <circle cx="27" cy="33" r="23" fill="#ff502b" stroke="none" />
                <path fill="#f8f7f2" d="M16 9H65V47H16Z" />
                <path d="M16 19H65M22 14h1m4 0h1m4 0h1M23 26h20M23 32h12" />
                <path
                  fill="#181818"
                  d="M43 32L64 47L54 48L59 58L53 61L48 50L41 58Z"
                />
              </svg>
              <b>Tvorba webů</b>
              <p>
                Navrhnu strukturu, připravím texty a postavím web. Cena platí
                pro jednoduchou prezentaci.
              </p>
              <span className="line">Od 9 000 Kč</span>
            </Link>
            <Link href="/sluzby/seo">
              <svg viewBox="0 0 72 64" aria-hidden="true">
                <circle cx="42" cy="24" r="20" fill="#ff502b" stroke="none" />
                <circle cx="29" cy="28" r="21" />
                <path d="M12 38L25 25L31 31L45 17M37 17H45V25" />
                <path strokeWidth="7" d="M45 44L60 59" />
              </svg>
              <b>SEO audit</b>
              <p>
                Prověřím, kde ve vyhledávání ztrácíte návštěvníky. Dostanete
                seznam oprav podle důležitosti.
              </p>
              <span className="line">Od 5 000 Kč</span>
            </Link>
            <Link href="/sluzby/ai-automatizace">
              <svg viewBox="0 0 72 64" aria-hidden="true">
                <circle cx="32" cy="32" r="18" fill="#ff502b" stroke="none" />
                <ellipse
                  cx="35"
                  cy="32"
                  rx="33"
                  ry="12"
                  transform="rotate(-35 35 32)"
                />
                <ellipse
                  cx="35"
                  cy="32"
                  rx="33"
                  ry="12"
                  transform="rotate(35 35 32)"
                />
                <circle cx="56" cy="14" r="5" fill="#181818" />
              </svg>
              <b>AI aplikace</b>
              <p>
                Propojím nástroje, které už používáte. Třeba tak, aby se z
                e-mailů samy připravily podklady pro nabídku.
              </p>
              <span className="line">Podle zadání</span>
            </Link>
          </div>
        </section>
        <GoogleReviews />
        <section id="pavla" className="end">
          <h2>
            Za Linklady stojím já,
            <br />
            Pavla Zimmermannová.
          </h2>
          <div>
            <p>
              Od roku 2015 se věnuju online marketingu. A když chci vyzkoušet
              nový nápad, stavím vlastní weby.
            </p>
            <Link className="line" href="/o-mne">
              Víc o mně
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
