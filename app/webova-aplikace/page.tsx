import Navigation from '@/components/navigation'
import ContactForm from '@/components/contact-form'
import Link from 'next/link'
import Image from 'next/image'
import type { Metadata } from 'next'
import JsonLd from '@/components/json-ld'
import SiteFooter from '@/components/site-footer'
import { getPageMetadata } from '@/lib/page-metadata'

export const metadata: Metadata = getPageMetadata('/webova-aplikace')

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.linklady.cz/webova-aplikace/#webpage",
      url: "https://www.linklady.cz/webova-aplikace",
      name: "Webová aplikace: co to je, jak funguje a příklady z praxe",
      description: "Srozumitelný průvodce webovými aplikacemi: co to je, jak funguje, příklady z praxe a kdy se vyplatí.",
      isPartOf: { "@id": "https://www.linklady.cz/#website" },
      about: {
        "@type": "Thing",
        name: "Webová aplikace",
        description: "Interaktivní softwarová aplikace běžící v prohlížeči, která umožňuje uživatelům provádět konkrétní úkoly bez nutnosti instalace.",
      },
      inLanguage: "cs",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Úvod",
          item: "https://www.linklady.cz",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Webová aplikace",
          item: "https://www.linklady.cz/webova-aplikace",
        },
      ],
    },
  ],
}

const sectionClass = "scroll-mt-28 py-10 border-b border-gray-200"
const headingClass = "text-2xl md:text-3xl font-bold text-gray-900 mb-6"
const linkClass = "text-primary font-semibold underline underline-offset-4"


const projectExamples = [
  {
    label: 'Správa obsahu',
    title: 'Autoškola Jana',
    href: 'https://autoskolajana.cz/',
    problem: 'Autoškola potřebuje udržovat aktuální ceník, termíny kurzů, skupiny oprávnění a další provozní informace.',
    solution: 'Obsah je uložený odděleně od vzhledu webu, takže ho lze měnit bez přepisování zdrojového kódu.',
    why: 'Veřejná část zobrazuje data, která správce průběžně mění přes administrační rozhraní.',
  },
  {
    label: 'Živá data',
    title: 'FlyQueens',
    href: 'https://www.flyqueens.cz/',
    problem: 'Uživatel chce rychle zjistit, co mu právě letí nad hlavou, a vidět dostupnou polohu, výšku, rychlost nebo trasu.',
    solution: 'Interaktivní mapa načítá dostupná ADS-B data, obnovuje provoz a umožňuje hledat let nebo registraci.',
    why: 'Obsah se mění v reálném čase podle externích dat a polohy uživatele; nejde o předem napsanou stránku.',
  },
  {
    label: 'E-commerce',
    title: 'Vše pro minerály',
    href: 'https://vsepromineraly.cz/',
    problem: 'Sběratelé potřebují vybírat krabičky, vitríny a další pomůcky, přidávat je do košíku a vytvořit objednávku.',
    solution: 'E-shop spojuje katalog, varianty produktů, košík a objednávkový proces v jednom rozhraní.',
    why: 'Každý uživatel pracuje s vlastním košíkem a aplikace zpracovává stav objednávky i produktová data.',
  },
  {
    label: 'Obsahový portál',
    title: 'Kastrup.cz',
    href: 'https://kastrup.cz/',
    problem: 'Rozsáhlý průvodce Dánskem potřebuje třídit články podle témat a průběžně přidávat nový obsah.',
    solution: 'Vlastní redakční část odděluje správu článků od jejich veřejného zobrazení a navigace.',
    why: 'Portál pracuje s databází článků, kategoriemi a redakčním procesem, takže může růst bez ručních zásahů do každé stránky.',
  },
]

const businessIdeas = [
  {
    title: 'Klientský portál',
    text: 'Zákazník po přihlášení vidí objednávky, dokumenty, faktury nebo stav řešení svého požadavku.',
  },
  {
    title: 'Interní evidence',
    text: 'Tým pracuje s jedním seznamem zakázek, zařízení, smluv nebo kontrol místo několika tabulek.',
  },
  {
    title: 'Rezervace a plánování',
    text: 'Aplikace hlídá dostupné termíny, kapacitu, potvrzení a případně platbu předem.',
  },
  {
    title: 'Kalkulačka nebo konfigurátor',
    text: 'Zákazník zadá parametry a získá orientační cenu, doporučenou variantu nebo připravenou poptávku.',
  },
  {
    title: 'Firemní dashboard',
    text: 'Data z CRM, e-shopu nebo výroby se spojí do jednoho přehledu a nemusí se ručně kopírovat.',
  },
  {
    title: 'Automatizované zpracování požadavků',
    text: 'Formulář vytvoří úkol, doplní údaje do systému a rozešle správná upozornění bez přepisování.',
  },
]

export default function WebovaAplikacePage() {
  return (
    <div className="min-h-screen bg-white">
      <JsonLd data={jsonLd} />
      <Navigation />
      <main id="main-content">
        <header className="cf-page-hero">
          <div className="cf-wrap">
            <p className="cf-eyebrow">LINKLADY / WEBOVÉ APLIKACE</p>
            <h1>Webová aplikace: co to je, jak funguje a&nbsp;příklady z&nbsp;praxe</h1>
            <p>Webová aplikace je program, který používáte v&nbsp;prohlížeči. Můžete v&nbsp;ní vyřídit objednávku, upravit dokument nebo sledovat stav zakázky. Mezi známé příklady patří Gmail, Google Docs a&nbsp;Fakturoid.</p>
            <div className="cf-buttons">
              <a href="#priklady" className="cf-button">Podívat se na příklady</a>
              <a href="#poptavka-aplikace" className="inline-flex items-center min-h-11 text-white underline underline-offset-4 hover:text-orange-200">Probrat vlastní aplikaci</a>
            </div>
          </div>
        </header>

        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 text-lg text-gray-700 leading-relaxed">
          <section className={sectionClass} aria-labelledby="rozdil">
            <h2 id="rozdil" className={headingClass}>Jaký je rozdíl mezi webem a webovou aplikací</h2>
            <p className="mb-6">Web autoškoly s&nbsp;ceníkem, popisem kurzů a&nbsp;kontakty je prezentační web. Pokud by autoškola měla také systém, ve kterém si žák vybere volnou jízdu a&nbsp;rovnou ji rezervuje, tato část by byla webovou aplikací.</p>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="rounded-lg bg-gray-50 p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Prezentační web</h3>
                <p>Popisuje služby, ukazuje reference a&nbsp;uvádí kontakt. Pro firmu, která potřebuje představit svou nabídku, může stačit web s&nbsp;poptávkovým formulářem.</p>
              </div>
              <div className="rounded-lg bg-purple-50 p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Webová aplikace</h3>
                <p>Zpracovává vaše zadání. Třeba spočítá cenu podle vybraných parametrů nebo zobrazí objednávky přihlášeného zákazníka.</p>
              </div>
            </div>
            <p className="mt-6">Webovou aplikaci poznáte podle toho, že:</p>
            <ul className="mt-3 list-disc pl-6 space-y-2">
              <li>pracuje s&nbsp;formulářem, databází nebo externím zdrojem dat,</li>
              <li>pamatuje si stav, výběr nebo přihlášeného uživatele,</li>
              <li>provádí výpočet, změnu, objednávku nebo jiný úkol.</li>
            </ul>
            <p className="mt-6">Obojí může být součástí jednoho webu. Ani přihlášení není podmínkou: veřejnou kalkulačku můžete použít bez účtu.</p>
          </section>

          <section id="priklady" className={sectionClass} aria-labelledby="priklady-nadpis">
            <h2 id="priklady-nadpis" className={headingClass}>Příklady webových aplikací z praxe</h2>
            <p className="mb-6">V&nbsp;Google Docs upravujete dokument, ve Fakturoidu vystavujete faktury. Ve firmě může podobně fungovat klientský portál s&nbsp;doklady, evidence zakázek nebo rezervační systém.</p>
            <h3 className="text-xl font-semibold text-gray-900 mb-3">Moje ukázka: poptávkový systém pro Yes.cz</h3>
            <p className="mb-6">Pro Yes.cz jsem vytvořila formulář pro poptávky produktů. Zákazník zadá specifikaci a&nbsp;počet kusů, může přidat další položky stejné značky a&nbsp;vybere požadovaný termín dodání. Formulář je dostupný česky i&nbsp;anglicky.</p>
            <figure className="mb-6">
              <Image src="/projects/yes-rfq-formular.jpg" alt="Formulář Yes.cz s výběrem značky, specifikací produktu, počtem kusů a tlačítkem pro přidání další položky" width={1440} height={710} sizes="(max-width: 768px) 100vw, 704px" className="w-full h-auto rounded-lg border border-gray-200" />
              <figcaption className="text-sm mt-3">Snímek obrazovky poptávkového formuláře Yes.cz: výběr produktů a&nbsp;zadání množství.</figcaption>
            </figure>
            <p className="mb-4">Poptávka má předem danou strukturu: položky s&nbsp;množstvím, termín dodání, čas pro zpracování nabídky a&nbsp;kontaktní údaje. Na tomto příkladu je vidět, jak se formulář přizpůsobuje konkrétnímu způsobu objednávání.</p>
            <h3 className="text-xl font-semibold text-gray-900 mt-10 mb-4">Další aplikace, na kterých jsem pracovala</h3>
            <div className="space-y-6">
              {projectExamples.map((project) => (
                <div key={project.title} className="rounded-xl border border-gray-200 p-6">
                  <p className="text-sm font-semibold text-primary mb-2">{project.label}</p>
                  <h4 className="text-xl font-bold text-gray-900 mb-4">
                    <a href={project.href} target="_blank" rel="noopener noreferrer" className="hover:text-primary hover:underline">{project.title}</a>
                  </h4>
                  <dl className="space-y-3 text-base">
                    <div><dt className="font-semibold text-gray-900">Potřeba</dt><dd>{project.problem}</dd></div>
                    <div><dt className="font-semibold text-gray-900">Řešení</dt><dd>{project.solution}</dd></div>
                    <div><dt className="font-semibold text-gray-900">Proč je to aplikace</dt><dd>{project.why}</dd></div>
                  </dl>
                </div>
              ))}
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mt-10 mb-4">Kde ještě může webová aplikace firmě pomoct</h3>
            <p className="mb-4">Vlastní aplikace dává největší smysl tam, kde se stejný proces opakuje, vznikají chyby při přepisování nebo běžný nástroj nutí lidi pracovat oklikou.</p>
            <ul className="list-disc pl-6 space-y-3">
              {businessIdeas.map((idea) => <li key={idea.title}><strong>{idea.title}:</strong> {idea.text}</li>)}
            </ul>
          </section>

          <section className={sectionClass} aria-labelledby="vyber">
            <h2 id="vyber" className={headingClass}>Kdy stačí hotový nástroj a kdy aplikace na míru</h2>
            <p className="mb-6">Nejdřív si sepište, co má člověk v&nbsp;aplikaci vyřídit. U&nbsp;rezervací to může být výběr termínu, potvrzení a&nbsp;zrušení. Pak ověřte, jestli tento postup zvládne některá z&nbsp;hotových služeb.</p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-base">
                <caption className="sr-only">Volba řešení podle situace ve firmě</caption>
                <thead><tr className="border-b border-gray-300"><th scope="col" className="py-3 pr-5">Co potřebujete</th><th scope="col" className="py-3">Co ověřit jako první</th></tr></thead>
                <tbody>
                  <tr className="border-b border-gray-200"><th scope="row" className="py-4 pr-5 font-medium">Představit služby a přijmout zprávu</th><td className="py-4">Běžný web s kontaktním formulářem.</td></tr>
                  <tr className="border-b border-gray-200"><th scope="row" className="py-4 pr-5 font-medium">Rezervovat termíny nebo vystavovat faktury</th><td className="py-4">Hotovou službu, její cenu a možnosti nastavení.</td></tr>
                  <tr className="border-b border-gray-200"><th scope="row" className="py-4 pr-5 font-medium">Přenášet údaje mezi používanými nástroji</th><td className="py-4">Možnosti jejich propojení. Někdy stačí automatizace.</td></tr>
                  <tr><th scope="row" className="py-4 pr-5 font-medium">Vlastní postup schvalování nebo klientskou zónu s různými oprávněními</th><td className="py-4">Zda hotový nástroj pokryje celý postup. Chybějící funkce mohou být důvodem pro vývoj na míru.</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-6">Při rozhodování počítejte i&nbsp;s&nbsp;provozem. U&nbsp;vlastní aplikace potřebujete zajistit údržbu, zálohování a&nbsp;další úpravy. U&nbsp;hotové služby si ověřte předplatné, omezení a&nbsp;možnost exportovat svá data.</p>
            <p className="mt-4">Pokud dnes hlavně přepisujete údaje mezi systémy, podívejte se také na <Link href="/automatizace" className={linkClass}>automatizaci procesů</Link>.</p>
          </section>

          <section className={sectionClass} aria-labelledby="cena">
            <h2 id="cena" className={headingClass}>Kolik stojí webová aplikace</h2>
            <p className="mb-4">Cenu ovlivňuje hlavně to, kolik různých uživatelů bude aplikaci používat, co smí každý z&nbsp;nich dělat a&nbsp;s&nbsp;jakými daty pracuje. Do rozpočtu patří také napojení na další systémy, testování, nasazení a&nbsp;provoz: hosting a&nbsp;placené externí služby.</p>
            <p>Moji sazbu, postup nacenění a&nbsp;to, co dostanete před zahájením práce, popisuji na stránce <Link href="/sluzby/webove-aplikace" className={linkClass}>vývoj webové aplikace na míru</Link>.</p>
          </section>

          <section className={sectionClass} aria-labelledby="fungovani">
            <h2 id="fungovani" className={headingClass}>Jak webová aplikace funguje</h2>
            <p className="mb-4">Když v&nbsp;rezervačním systému vyberete termín, prohlížeč odešle požadavek na server. Ten ověří dostupnost, uloží rezervaci do databáze a&nbsp;vrátí potvrzení. V&nbsp;prohlížeči pak uvidíte výsledek.</p>
            <p className="mb-4">Rozhraní, které ovládáte, se označuje jako frontend. Zpracování na serveru zajišťuje backend. Konkrétní rozdělení práce mezi prohlížeč a&nbsp;server záleží na aplikaci.</p>
            <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">Co znamenají SPA, PWA a SaaS</h3>
            <p className="mb-4">SPA označuje způsob, kdy se obsah aplikace mění bez načítání celé nové stránky. PWA může nabídnout instalaci na zařízení nebo některé funkce bez připojení. Dostupné možnosti záleží na tom, co vývojář připraví a&nbsp;co podporuje zařízení.</p>
            <p>SaaS znamená software poskytovaný jako služba, často za předplatné. Tato označení se mohou kombinovat. Samostatně neříkají, zda jde o&nbsp;rezervační systém, e-shop nebo jiný nástroj.</p>
          </section>

          <section className={sectionClass} aria-labelledby="postup">
            <h2 id="postup" className={headingClass}>Jak webová aplikace vzniká</h2>
            <p className="mb-4">Dobrá aplikace nevzniká ze seznamu všech funkcí, které by se jednou mohly hodit. Začíná jedním pracovním postupem a&nbsp;prototypem, na kterém si ho vyzkoušíte. Pak přijde první verze, kterou lidé opravdu používají, a&nbsp;další funkce přibývají podle zkušeností z&nbsp;provozu.</p>
            <p>Jednotlivé kroky, přípravu zadání a&nbsp;nejčastější chyby rozebírám v&nbsp;návodu <Link href="/blog/jak-vytvorit-webovou-aplikaci" className={linkClass}>jak vytvořit webovou aplikaci</Link>. Jak probíhá spolupráce se mnou, najdete u&nbsp;služby <Link href="/sluzby/webove-aplikace" className={linkClass}>vývoj webové aplikace na míru</Link>.</p>
          </section>

          <section className={sectionClass} aria-labelledby="otazky">
            <h2 id="otazky" className={headingClass}>Bude webová aplikace fungovat v telefonu?</h2>
            <p>Webovou aplikaci můžete otevřít v&nbsp;mobilním prohlížeči. Ovládání a&nbsp;zobrazení je potřeba navrhnout a&nbsp;otestovat i&nbsp;pro menší obrazovky. Samostatná aplikace do App Store je jiný typ projektu.</p>
          </section>

          <div id="poptavka-aplikace" className="scroll-mt-28 mt-12">
            <ContactForm service="Webová aplikace na míru" title="Proberme vaši aplikaci" subtitle="Popište, co dnes řešíte ručně a kdo bude aplikaci používat. Odpovím do 24 hodin. Konzultace je zdarma a nezávazná." />
          </div>
        </article>
      </main>
      <SiteFooter />
    </div>
  )
}
