import {articleNode,articles} from '@/lib/site-schema'
import Byline from '@/components/byline'
import Navigation from '@/components/navigation'
import ContactForm from '@/components/contact-form'
import Link from 'next/link'
import type { Metadata } from 'next'
import JsonLd from '@/components/json-ld'
import SiteFooter from '@/components/site-footer'
import { getPageMetadata } from '@/lib/page-metadata'
import ArticleHeroImage from '@/components/article-hero-image'
import { blogImages } from '@/lib/blog-images'

export const metadata: Metadata = getPageMetadata('/ai-agent')

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    articleNode("ai-agent",metadata.description??""),
    {
      "@type": "WebPage",
      mainEntity:{"@id":"https://www.linklady.cz/ai-agent#article"},
      "@id": "https://www.linklady.cz/ai-agent/#webpage",
      url: "https://www.linklady.cz/ai-agent",
      name: "Co je AI agent a jak funguje",
      description: "Srozumitelný průvodce světem AI agentů: co to je, jak funguje, typy agentů a praktické využití.",
      isPartOf: { "@id": "https://www.linklady.cz/#website" },
      about: {
        "@type": "Thing",
        name: "AI Agent",
        description: "Autonomní softwarový systém založený na umělé inteligenci, který samostatně plánuje, rozhoduje a vykonává úkoly.",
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
          name: "AI Agent",
          item: "https://www.linklady.cz/ai-agent",
        },
      ],
    },
  ],
}

export default function AiAgentPage() {
  return (
    <div className="min-h-screen bg-white">
      <JsonLd data={jsonLd} />
      <Navigation />
      <main id="main-content">

      {/* Hero Section */}
      <header className="cf-page-hero">
        <div className="cf-wrap">
          <p className="cf-eyebrow">LINKLADY / SEO · WEBY · AI</p>
          <h1>
              AI agent: co to je, jak funguje a k&nbsp;čemu ho využijete
            </h1><Byline {...articles["ai-agent"]}/>
          <p>
              Jak AI agent pracuje s nástroji, kde ho využít ve firmě a co před nasazením ověřit.
            </p>
          <div className="cf-buttons"><Link href="/" className="cf-button">Úvod</Link></div>
        </div>
      </header>

      {/* Article Content */}
      <article className="py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ArticleHeroImage src={blogImages['ai-agent'].src} alt={blogImages['ai-agent'].alt} />

          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            AI agent dostane úkol a s pomocí dostupných nástrojů postupuje k jeho splnění. Může například prohledat web, porovnat údaje a připravit report.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            Při výběru agenta záleží na tom, jaký úkol mu svěříte a ke kterým nástrojům bude mít přístup.
          </p>

          {/* Co je AI agent */}
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-12 mb-6">
            Co je AI agent
          </h2>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            AI agent je software, kterému zadáte cíl a zpřístupníte nástroje potřebné k jeho splnění. Může si rozdělit úkol na kroky, pracovat s podklady a navrhovat další postup. Od běžného chatbotu se liší tím, že nejen odpovídá, ale podle nastavení také provádí akce. Důležité je určit, co smí udělat sám a co musí člověk schválit.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Agent může při práci s finančními podklady hledat problémy a navrhovat řešení. Jednotlivé kroky si plánuje podle zadání.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            Agenti založení na velkém jazykovém modelu (LLM) využívají stejný typ technologie jako ChatGPT nebo Claude. Připojené nástroje jim umožňují prohledávat web, upravovat soubory, volat API a pracovat s&nbsp;databázemi.
          </p>

          {/* Jak AI agent funguje */}
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-12 mb-6">
            Jak AI agent funguje
          </h2>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Práci agenta lze popsat smyčkou čtyř kroků:
          </p>

          <div className="space-y-6 mb-8">
            <div className="flex items-start bg-blue-50 rounded-lg p-5">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Vnímání</h3>
                <p className="text-gray-700">Agent si načte podklady, ke kterým má přístup: třeba e-mail, soubor nebo záznam v&nbsp;databázi. Jeho další postup závisí na kvalitě těchto údajů, proto je potřeba počítat i s chybějícími nebo chybnými informacemi.</p>
              </div>
            </div>

            <div className="flex items-start bg-blue-50 rounded-lg p-5">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.35 10.04C18.67 6.59 15.64 4 12 4 9.11 4 6.6 5.64 5.35 8.04 2.34 8.36 0 10.91 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM14 13v4h-4v-4H7l5-5 5 5h-3z"/>
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Rozhodování</h3>
                <p className="text-gray-700">Na základě toho, co zjistil, se agent rozhodne, jaký bude další krok. Rozloží složitý úkol na menší části a naplánuje postup.</p>
              </div>
            </div>

            <div className="flex items-start bg-blue-50 rounded-lg p-5">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M13 10V3L4 14h7v7l9-11h-7z"/>
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Akce</h3>
                <p className="text-gray-700">Agent provede konkrétní akci: odešle e-mail, upraví dokument, zavolá API, vytvoří záznam v&nbsp;CRM. Používá k&nbsp;tomu nástroje, ke&nbsp;kterým má přístup.</p>
              </div>
            </div>

            <div className="flex items-start bg-blue-50 rounded-lg p-5">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mr-4">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Vyhodnocení</h3>
                <p className="text-gray-700">Agent zkontroluje výsledek a podle něj pokračuje dalším krokem nebo zkusí jiný postup.</p>
              </div>
            </div>
          </div>

          {/* Typy AI agentů */}
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-12 mb-6">
            Typy AI agentů
          </h2>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Podle zaměření a způsobu práce můžeme rozlišit několik typů agentů:
          </p>

          <div className="space-y-8 mb-8">
            <div className="border-l-4 border-primary pl-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Konverzační agenti</h3>
              <p className="text-gray-700 leading-relaxed">
                Pokročilé chatboty pro zákaznickou podporu, prodejní asistenty nebo interní helpdesky. Rozumí kontextu konverzace, pamatují si předchozí zprávy a dokážou řešit složitější požadavky než klasický chatbot.
              </p>
            </div>

            <div className="border-l-4 border-yellow-400 pl-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Kódovací agenti</h3>
              <p className="text-gray-700 leading-relaxed">
                Agenti specializovaní na programování. Rozumí celému projektu, píšou kód, opravují chyby a testují výsledky. Patří sem nástroje jako Claude Code, Cursor nebo GitHub Copilot. Kódovací agenti se používají při <Link href="/vibecoding" className="text-primary font-semibold hover:underline">vibecodingu</Link>, tedy tvorbě softwaru pomocí AI.
              </p>
            </div>

            <div className="border-l-4 border-blue-300 pl-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Automatizační agenti</h3>
              <p className="text-gray-700 leading-relaxed">
                Agenti, kteří propojují různé systémy a automatizují pracovní postupy. Napojí se na váš e-mail, CRM, fakturační systém nebo e-shop a pracují za vás. Platformy jako <a href="https://www.make.com/" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Make.com</a> nebo n8n tohle umožňují. Více o&nbsp;tom na stránce o&nbsp;<Link href="/automatizace" className="text-primary font-semibold hover:underline">automatizaci procesů</Link>.
              </p>
            </div>

            <div className="border-l-4 border-green-400 pl-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Analytičtí agenti</h3>
              <p className="text-gray-700 leading-relaxed">
                Agenti zaměření na práci s&nbsp;daty. Analyzují tabulky, generují reporty, hledají trendy a anomálie. Využijete je například při vyhodnocování marketingu, financí nebo projektů.
              </p>
            </div>

            <div className="border-l-4 border-gray-300 pl-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Krypto AI agenti</h3>
              <p className="text-gray-700 leading-relaxed">
                Specifická kategorie agentů pro svět kryptoměn. Krypto AI agenti analyzují trhy, provádějí on-chain analýzu, automatizují obchodování a monitorují DeFi protokoly. Pracují s tržními daty v&nbsp;reálném čase.
              </p>
            </div>
          </div>

          {/* AI agent vs. chatbot */}
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-12 mb-6">
            AI agent vs. chatbot: jaký je rozdíl
          </h2>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Rozdíl je především v tom, zda systém odpovídá na zprávy, nebo také plánuje a provádí další kroky:
          </p>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Chatbot je reaktivní: čeká na váš vstup a odpovídá. Každá konverzace je v&nbsp;podstatě samostatná. Zeptáte se &bdquo;jaké bude počasí?&ldquo; a dostanete odpověď.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            AI agent je proaktivní: dostane cíl a sám si naplánuje cestu. Může použít desítky nástrojů, vrátit se a opravit chybu, požádat o&nbsp;upřesnění. Řeknete mu &bdquo;připrav mi analýzu konkurence&ldquo; a on prohledá weby, stáhne data, porovná je a připraví report.
          </p>

          {/* K čemu se AI agenti používají */}
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-12 mb-6">
            K&nbsp;čemu se AI agenti používají v&nbsp;praxi
          </h2>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Firmy používají AI agenty například v těchto oblastech:
          </p>

          <ul className="space-y-4 mb-8">
            <li className="flex items-start">
              <div className="w-2 h-2 bg-[#FF795E] rounded-full mr-4 mt-2.5 flex-shrink-0"></div>
              <span className="text-gray-700">Marketing a obsah: AI agenti analyzují kampaně, generují personalizovaný obsah, optimalizují reklamní rozpočty a připravují reporty</span>
            </li>
            <li className="flex items-start">
              <div className="w-2 h-2 bg-[#FF795E] rounded-full mr-4 mt-2.5 flex-shrink-0"></div>
              <span className="text-gray-700">Zákaznická podpora: pokročilí chatboti, kteří rozumí kontextu, řeší reklamace, přesměrovávají na správné oddělení a eskalují složité případy</span>
            </li>
            <li className="flex items-start">
              <div className="w-2 h-2 bg-[#FF795E] rounded-full mr-4 mt-2.5 flex-shrink-0"></div>
              <span className="text-gray-700">Vývoj softwaru: kódovací agenti píšou, testují a nasazují kód. Právě proto roste <Link href="/vibecoding" className="text-primary font-semibold hover:underline">vibecoding</Link></span>
            </li>
            <li className="flex items-start">
              <div className="w-2 h-2 bg-[#FF795E] rounded-full mr-4 mt-2.5 flex-shrink-0"></div>
              <span className="text-gray-700">HR a nábor: screening životopisů, automatizace onboardingu, plánování pohovorů</span>
            </li>
            <li className="flex items-start">
              <div className="w-2 h-2 bg-[#FF795E] rounded-full mr-4 mt-2.5 flex-shrink-0"></div>
              <span className="text-gray-700">Analýza dat: zpracování tabulek, hledání trendů, generování dashboardů a doporučení</span>
            </li>
            <li className="flex items-start">
              <div className="w-2 h-2 bg-[#FF795E] rounded-full mr-4 mt-2.5 flex-shrink-0"></div>
              <span className="text-gray-700">Finance a účetnictví: automatická fakturace, párování plateb, příprava podkladů pro daňové přiznání</span>
            </li>
          </ul>

          {/* Proč právě teď */}
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-12 mb-6">
            Propojení s nástroji a specializace
          </h2>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Při nasazení agenta pomáhá propojení s firemními nástroji a zaměření na konkrétní obor.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Model Context Protocol (MCP) je standard, který umožňuje AI agentům přímo se napojit na firemní nástroje jako Slack, Google Drive, Notion nebo CRM.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Vertikální agenti se specializují na konkrétní obory, například účetnictví, e-commerce nebo HR.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            O přínosu rozhoduje konkrétní úkol. Před nasazením porovnejte čas potřebný k ruční práci s náklady na provoz, kontrolu výsledků a řešení chyb. Začněte malým ověřitelným scénářem.
          </p>

          {/* AI agent v marketingu */}
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-12 mb-6">
            AI agent v&nbsp;marketingu: co s&nbsp;ním dělám já
          </h2>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Provozuju šest vlastních webů a agenta na nich používám denně. Pomáhá mi s daty ze Search Console i s kontrolou článků.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Čte data místo mě. Agent si sáhne do Search Console na všechny weby najednou, srovná je meziročně a vrátí seznam stránek, kde se něco zlomilo. Ručně to trvá odpoledne, agentovi minutu. Důležitější je ale to, co se z&nbsp;toho dá vyčíst: na dvou mých webech nezávisle vyšlo, že dotazy typu &bdquo;kam na&ldquo; a &bdquo;co vidět&ldquo; klikají několikanásobně víc než dotazy na holý údaj, a to i&nbsp;při horší pozici. Bez agenta bych to nespočítala, protože by se mi do toho nechtělo.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Ověřuje čísla u&nbsp;zdroje. Než se do článku dostane cena nebo otevírací doba, agent otevře oficiální web provozovatele a údaj přečte tam. Co nenajde, označí jako neověřené a do textu to nedá.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Hlídá, co zestárlo. Ceníky a otevírací doby v&nbsp;článcích tichounce lžou už po pár měsících. Agent projde odkazy a údaje a nahlásí, co přestalo sedět.
          </p>

          <div className="bg-blue-50 border-l-4 border-primary rounded-r-lg p-6 mb-8">
            <p className="text-gray-700 leading-relaxed">
              Agent si během té práce dvakrát domyslel údaj, který v&nbsp;žádném zdroji nebyl, a jednou dvě věci prohodil. Všechno se to našlo při kontrole, ale nenašlo by se to samo. Výsledky proto kontroluju a za odevzdanou práci ručím.
            </p>
          </div>

          {/* Co ovlivňuje cenu */}
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-12 mb-6">
            Co ovlivňuje cenu AI agenta
          </h2>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Paušální ceník u&nbsp;agentů nedává smysl, protože stejně znějící zadání se liší v&nbsp;práci klidně desetkrát. Tohle jsou věci, které cenu tlačí nahoru a&nbsp;dolů:
          </p>

          <ul className="space-y-3 mb-8 text-lg text-gray-700">
            <li>Kolik systémů má agent obsluhovat. Napojit jeden nástroj bývá jednodušší. Pět propojených, kde si každý drží data po svém, je něco úplně jiného.</li>
            <li>Jestli existují data v&nbsp;použitelné podobě. Když jsou informace v&nbsp;PDF, v&nbsp;e-mailech a v&nbsp;hlavě jednoho kolegy, největší část práce je dostat je ven, ne postavit agenta.</li>
            <li>Co se stane, když se agent splete. U&nbsp;interní pomůcky se to opraví. U&nbsp;něčeho, co mluví se zákazníkem nebo hýbe penězi, se musí postavit kontroly, a to je násobek práce.</li>
            <li>Následný provoz. Modely se mění, rozhraní se mění, a co dnes funguje, za půl roku nemusí.</li>
          </ul>

          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            Napište mi, co má agent dělat, a řeknu vám rovnou, jestli to má smysl a v&nbsp;jakém řádu se pohybujeme. Když to bude blbost, řeknu to taky.
          </p>

          {/* Jak začít */}
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-12 mb-6">
            Jak začít s&nbsp;AI agentem
          </h2>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Nemusíte hned budovat složité systémy. Začněte jednoduše a postupně rozšiřujte:
          </p>

          <div className="space-y-6 mb-8">
            <div className="flex items-start bg-blue-50 rounded-lg p-5">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold flex-shrink-0 mr-4">
                1
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Identifikujte rutinní úkoly</h3>
                <p className="text-gray-700">Co ve&nbsp;firmě děláte pořád dokola? Odpovídání na stejné dotazy, třídění e-mailů, přepisování dat? Přesně tohle je ideální kandidát pro AI agenta.</p>
              </div>
            </div>

            <div className="flex items-start bg-blue-50 rounded-lg p-5">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold flex-shrink-0 mr-4">
                2
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Vyberte správný typ agenta</h3>
                <p className="text-gray-700">Potřebujete chatbota pro zákazníky? Automatizaci procesů? Pomoc s&nbsp;programováním? Každý typ úkolu vyžaduje jiný přístup a jiné nástroje.</p>
              </div>
            </div>

            <div className="flex items-start bg-blue-50 rounded-lg p-5">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold flex-shrink-0 mr-4">
                3
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Začněte s&nbsp;jednoduchým scénářem</h3>
                <p className="text-gray-700">Neautomatizujte všechno najednou. Vyberte jeden konkrétní proces, nastavte agenta a důkladně otestujte. Až bude fungovat spolehlivě, přidávejte další.</p>
              </div>
            </div>

            <div className="flex items-start bg-blue-50 rounded-lg p-5">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-bold flex-shrink-0 mr-4">
                4
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Iterujte a rozšiřujte</h3>
                <p className="text-gray-700">Sledujte výsledky, sbírejte zpětnou vazbu a postupně vylepšujte. Zlepšení vyžaduje vyhodnocení chyb a úpravy zadání, nástrojů nebo podkladů. Samotný provoz automaticky nezaručuje učení ani vyšší přesnost.</p>
              </div>
            </div>
          </div>

          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            Pokud si nevíte rady, kde začít, nebo chcete pomoct s&nbsp;výběrem a nastavením AI agenta, <Link href="/kontakt" className="text-primary font-semibold hover:underline">ozvěte se mi</Link>. Zajímá vás i&nbsp;jak efektivně promptovat AI? Podívejte se na můj <Link href="/ebook" className="text-primary font-semibold hover:underline">e-book o&nbsp;promptování</Link>.
          </p>

          {/* FAQ */}
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-12 mb-6">
            Časté otázky o&nbsp;AI agentech
          </h2>

          <div className="space-y-6 mb-8">
            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Co je AI agent?</h3>
              <p className="text-gray-700">AI agent je softwarový systém postavený na umělé inteligenci. Podle zadaného cíle plánuje kroky a provádí úkoly pomocí nástrojů, které má k dispozici.</p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Jaký je rozdíl mezi AI agentem a chatbotem?</h3>
              <p className="text-gray-700">Chatbot reaguje na jednotlivé zprávy: zeptáte se, odpoví. AI agent jde dál: dokáže si rozložit složitý úkol na kroky, použít nástroje (prohlížeč, databázi, API), vyhodnocovat výsledky a podle nich pokračovat v práci.</p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Jsou AI agenti bezpeční?</h3>
              <p className="text-gray-700">Záleží na implementaci. Kvalitní AI agenti mají bezpečnostní vrstvy: omezená oprávnění, lidský dohled nad důležitými rozhodnutími a auditní záznamy. Důležité je nastavit jasné hranice toho, co agent smí a nesmí dělat.</p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Kolik stojí AI agent?</h3>
              <p className="text-gray-700">Cena závisí na typu agenta. Jednoduchý chatbot pro zákaznickou podporu lze provozovat za stovky korun měsíčně. Složitější automatizační agenti stojí tisíce korun. Návratnost závisí na ušetřeném čase a přínosu pro práci.</p>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Potřebuji k&nbsp;používání AI agenta umět programovat?</h3>
              <p className="text-gray-700">Ne nutně. Existují platformy jako <a href="https://www.make.com/" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Make.com</a> nebo <a href="https://zapier.com/" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">Zapier</a>, kde si AI agenta sestavíte vizuálně bez kódu. Pro pokročilejší scénáře se hodí základní technické znalosti, které si můžete osvojit například při <Link href="/vibecoding" className="text-primary font-semibold hover:underline">vibecodingu</Link>.</p>
            </div>
          </div>

          {/* Poptávka */}
          <div id="poptavka" className="mt-12 scroll-mt-24">
            <ContactForm
              service="AI asistent nebo agent"
              title="Chcete AI agenta ve firmě?"
              subtitle="Napište, co vám žere čas. Odpovím do 24 hodin a řeknu rovnou, jestli na to agent je, nebo jestli stačí jednodušší automatizace. Konzultace zdarma."
            />
          </div>
        </div>
      </article>

      </main>
      <SiteFooter />
    </div>
  )
}
