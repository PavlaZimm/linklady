import { aiGuides } from './ai-editorial-guides'

export type Guide = {
  slug: string;
  title: string;
  description: string;
  topic: 'SEO' | 'Weby' | 'AI';
  heroImage?: string;
  heroAlt?: string;
  ctaLabel?: string;
  date: string;
  /** Datum poslední podstatné obsahové změny (ne jen stylistické úpravy). */
  updated?: string;
  intro: string;
  sections: {
    id: string;
    title: string;
    paragraphs: string[];
    bullets?: string[];
    table?: { headers: string[]; rows: string[][] };
    links?: { href: string; label: string }[];
  }[];
  related: { href: string; label: string }[];
};

export const guides: Guide[] = [
  ...aiGuides,
  {
    slug: 'seo-optimalizace-webu',
    title: 'SEO a GEO optimalizace webu: postup a prvky',
    description: 'Jak optimalizovat vstupní stránky webu pro Google i AI vyhledávání (GEO): titulky, popisky, nadpisy, odkazy, obrázky, Open Graph a co dnes už neplatí.',
    topic: 'SEO',
    date: '2026-12-07',
    heroImage: '/blog/seo-optimalizace-webu.webp',
    heroAlt: "Graf návštěvnosti pod lupou",
    ctaLabel: 'Chci probrat SEO a GEO pro svůj web',
    updated: '2026-12-22',
    intro: 'Zkuste si otevřít svůj web na telefonu. Kolik kliknutí vás dělí od ceny služby nebo termínu kurzu? Právě u takové otázky začíná úprava stránky pro vyhledávání. Ukážu vám, co napsat do titulku, kam dát odpověď a jak v Search Console ověřit, jestli lidé stránku nacházejí.',
    sections: [
      {
        id: 'prosincova-aktualizace',
        title: 'Po aktualizaci Googlu klesly prokliky. Kde začít?',
        paragraphs: [
          'Prosincová aktualizace hlavního algoritmu skončila 18. prosince 2026. Google doporučuje s vyhodnocením počkat alespoň týden. Letos do srovnání zasáhnou Vánoce, takže u některých služeb bude užitečné podívat se i na stejné období loni.',
          'Představte si, že u stránky „Autoškola Bílina“ klesly prokliky ze 40 na 20. Pokud se zároveň počet zobrazení snížil z 1 000 na 500, míra prokliku zůstala na 4 %. Samotná čísla tedy nestačí k závěru, že potřebujete lepší titulek.',
        ],
        bullets: [
          'V přehledu Výkon v Search Console porovnejte stejně dlouhá období před aktualizací a po ní. Dny samotného zavádění vynechte.',
          'Na kartě Stránky vyberte konkrétní adresu. V Dotazech zjistěte, zda pokles souvisí s názvem firmy, cenou kurzu nebo třeba termíny jízd.',
          'Porovnejte výsledky na mobilu a počítači. Pokud lidé hledají cenu, zkuste ji sami najít na telefonu. Zkontrolujte i to, jestli se tabulka vejde na obrazovku.',
        ],
        links: [
          { href: 'https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X', label: 'Google Search Status Dashboard – prosinec 2026' },
          { href: 'https://developers.google.com/search/docs/ranking/core-updates', label: 'Jak Google doporučuje vyhodnotit změny návštěvnosti' },
        ],
      },
      {
        id: 'seo-vs-geo',
        title: 'Co je SEO a co k němu přidává GEO',
        paragraphs: [
          'Klasické SEO řeší, aby Google stránku prošel, zaindexoval a nabídl lidem na správné vyhledávací dotazy. GEO (Generative Engine Optimization) k tomu přidává srozumitelnost obsahu pro generativní odpovědi, tedy Google AI Overviews, AI Mode a nástroje jako ChatGPT nebo Perplexity.',
          'Dokumentace Google Search Central k AI funkcím to říká jasně: pro AI přehledy nepotřebujete žádné speciální AI soubory typu llms.txt ani skryté značky. Rozhodují stejné technické základy, jasná struktura a ověřitelná fakta, která může systém bezpečně citovat.',
        ],
        links: [
          { href: 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide', label: 'Google Search Central: průvodce základy SEO' },
          { href: 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide', label: 'Google Search Central: AI funkce ve vyhledávání a váš web' },
        ],
      },
      {
        id: 'titulek-a-popisek',
        title: 'Titulek stránky a meta popisek',
        paragraphs: [
          'Pro každou stránku napište výstižný titulek. Google při sestavování odkazu ve výsledcích využívá také hlavní nadpis, další text na stránce nebo text odkazů, které na ni vedou.',
          'U stránky autoškoly bych místo „Naše nabídka“ zvolila „Řidičský průkaz skupiny B v Bílině | Autoškola Jana“. Když na ní uvádíte cenu a termín nejbližšího kurzu, zmiňte je i v popisku. Google může pro každý dotaz vybrat jiný úryvek přímo z textu. Pro titulek ani popisek nestanovuje pevný počet znaků.',
        ],
        table: {
          headers: ['Prvek', 'Co funguje v roce 2026', 'Čemu se vyhnout'],
          rows: [
            ['Titulek (<title>)', 'Hlavní téma na začátku, případně lokalita a název firmy', 'Stejný titulek na více stránkách, vycpávání klíčovými slovy, dekorativní znaky a emoji'],
            ['Meta popisek', 'Stručné shrnutí s konkrétní informací, kterou čtenář na stránce najde', 'Obecné fráze bez důkazu, prázdný popisek u hlavních služeb, shluky emotikonů'],
          ],
        },
        links: [
          { href: 'https://developers.google.com/search/docs/appearance/title-link', label: 'Google Search Central: jak ovlivnit odkazy s titulky ve vyhledávání' },
          { href: 'https://developers.google.com/search/docs/appearance/snippet', label: 'Google Search Central: správa popisků (snippets)' },
        ],
      },
      {
        id: 'nadpisy-a-obsah',
        title: 'Nadpisy, sémantika a text pro SEO i GEO',
        paragraphs: [
          'Stránka má mít jeden hlavní nadpis H1 a pod ním logicky poskládané podnadpisy H2 a H3 bez přeskakování úrovní. Pomáhá to čtenářům na mobilu, čtečkám obrazovky i AI systémům, které si z textu vybírají samostatné sekce.',
          'Google neudává doporučený počet slov. U ceníku může stačit tabulka a vysvětlení, co je v ceně. U návodu na výběr kurzu se hodí i příklady. Tučně zvýrazněte údaje, které lidé hledají při rychlém čtení.',
        ],
        bullets: [
          'Pod otázkovým podnadpisem odpovězte přímo a věcně hned v prvním odstavci, bez zdlouhavé omáčky.',
          'Srovnání, ceny a parametry dávejte do přehledných tabulek se záhlavím sloupců, jednotkami a datem ověření.',
          'U cizích tvrzení a statistik uvádějte primární zdroj; vlastní zkušenost a konkrétní rozsah služby AI nenahradí.',
        ],
        links: [
          { href: '/blog/jak-psat-texty-eeat-ai', label: 'Jak psát texty na web s AI podle E-E-A-T' },
          { href: '/blog/analyza-klicovych-slov', label: 'Analýza klíčových slov: od dotazů ke stránkám' },
        ],
      },
      {
        id: 'odkazy-a-anchor-texty',
        title: 'Interní odkazy a anchor texty',
        paragraphs: [
          'Interní odkazy vysvětlují Googlu i návštěvníkům, jak stránky souvisejí a které jsou na webu hlavní. Z každého informačního článku by měla vést přirozená cesta na související službu a z hlavních rozcestníků zase zpět na detailní návody.',
          'Rozhoduje i text odkazu (anchor text). Místo obecného „klikněte zde“ nebo „více informací“ popište, co je v cíli, například „co obsahuje SEO audit“. Odkazy mají být standardní HTML prvky s atributem href, aby je roboty bezpečně prošly.',
        ],
        links: [{ href: 'https://developers.google.com/search/docs/crawling-indexing/links-crawlable', label: 'Google Search Central: doporučené postupy pro odkazy' }],
      },
      {
        id: 'obrazky-a-alt',
        title: 'Obrázky, ALT popisky a rychlost načítání',
        paragraphs: [
          'ALT popisek obrázku slouží hlavně pro zrakově postižené a pro vyhledávání v Obrázcích Google. Popisujte přesně to, co je na snímku opravdu vidět, bez hromadění klíčových slov. Google nestanovuje pevný strop znaků, v praxi ale nejlépe funguje stručný a výstižný popis.',
          'Kromě ALT textu hlídejte technickou stránku: moderní formát WebP, rozměry odpovídající šířce článku (ne obří originál z foťáku), uvedené atributy width a height proti poskakování stránky a odložené načítání (lazy loading) u fotek níže v textu. Přímo to ovlivňuje ukazatele Core Web Vitals.',
        ],
        links: [
          { href: 'https://developers.google.com/search/docs/appearance/google-images', label: 'Google Search Central: doporučené postupy pro SEO obrázků' },
          { href: 'https://developers.google.com/search/docs/appearance/core-web-vitals', label: 'Google Search Central: Core Web Vitals a rychlost stránek' },
        ],
      },
      {
        id: 'open-graph-a-schema',
        title: 'Open Graph a strukturovaná data (JSON-LD)',
        paragraphs: [
          'Když někdo sdílí váš odkaz na LinkedInu, Facebooku nebo v chatu, vzhled náhledové karty řídí Open Graph značky. Základní pětice je og:url (kanonická adresa), og:title, og:description, og:type (website nebo article) a og:image v rozměru 1200 × 630 px (poměr stran 1,91 : 1).',
          'Strukturovaná data pomáhají vyhledávači rozpoznat článek, jeho autora nebo drobečkovou navigaci. Uvádějte jen údaje, které odpovídají tomu, co čtenář vidí. Ani správně vyplněná data nezaručují rozšířený výsledek ve vyhledávání.',
        ],
      },
      {
        id: 'poradi-a-cena',
        title: 'V jakém pořadí začít a kolik stojí pomoc',
        paragraphs: [
          'Kolik z toho zvládnete sami? Základní úklid na vstupních stránkách zvládnete i bez agentury: napojit Google Search Console, zkontrolovat indexaci, přepsat duplicitní titulky, doplnit chybějící ceny a kontakty a propojit články se stránkami služeb.',
          'Tohle se neříká rádo, ale SEO ani GEO nepřinesou poptávky ze dne na den a nikdo nemůže zaručit první pozici v Googlu. Výsledky se vyhodnocují po týdnech v Search Console podle skutečných kliků a poptávek, ne podle samotných zobrazení.',
          'Pokud chcete mít jistotu, co opravit jako první, začíná u mě jednorázový SEO audit na 5 000 Kč, průběžná SEO správa na 8 000 Kč měsíčně a hodinová sazba na konzultace nebo dílčí úpravy je 750 Kč/h. Jde o orientační ceny „od“ platné k 7. 12. 2026; konkrétní rozsah vždy potvrdím předem a krátký úvodní rozhovor nenahrazuje placený audit.',
        ],
        links: [
          { href: '/sluzby/seo', label: 'SEO služby: audit, analýza a průběžná péče' },
          { href: '/blog/co-obsahuje-seo-audit', label: 'Co obsahuje SEO audit a jak vypadají nálezy' },
          { href: '/kontakt', label: 'Probrat SEO a GEO pro váš web' },
        ],
      },
      {
        id: 'zdroje',
        title: 'Odkud jsou pravidla v článku',
        paragraphs: [
          'Pravidla pro titulky, popisky, odkazy, obrázky, Core Web Vitals, základy SEO i AI funkce ve vyhledávání jsem 7. 12. 2026 ověřila přímo v dokumentaci Google Search Central. Odkazy na jednotlivé dokumenty najdete u příslušných kapitol výše.',
        ],
      },
    ],
    related: [
      { href: '/sluzby/seo', label: 'SEO služby: audit, analýza a průběžná péče' },
      { href: '/blog/jak-psat-texty-eeat-ai', label: 'Jak psát texty na web s AI podle E-E-A-T' },
      { href: '/blog/lokalni-seo', label: 'Lokální SEO: co firmě přinese a kolik stojí' },
    ],
  },
  {
    slug: 'jak-ziskat-recenze-na-google',
    title: 'Jak získat recenze na Google: postup a vzor',
    description: 'Praktický postup, jak získat recenze do Firemního profilu na Googlu: přímý odkaz, modelový text prosby, pravidla Googlu proti manipulaci a odpovědi.',
    topic: 'SEO',
    date: '2026-12-07',
    heroImage: '/blog/jak-ziskat-recenze-na-google.webp',
    heroAlt: "Hodnocení zákazníka s hvězdičkou",
    ctaLabel: 'Chci probrat lokální SEO a profil',
    intro: 'Zákazník si hledá kadeřnictví, účetní nebo servis ve svém městě a ještě před samotnými weby na něj v Googlu vyskočí mapa se třemi firmami. Vedle dvou svítí hvězdičky a desítky hodnocení, u třetí stojí „Žádné recenze“. Dokud tam tenhle popisek zůstane, i dobrý web ztrácí kliky zbytečně.',
    sections: [
      {
        id: 'proc-recenze-rozhoduji',
        title: 'Proč recenze rozhodují dřív než váš web',
        paragraphs: [
          'V nápovědě k místním výsledkům Google výslovně uvádí, že počet recenzí a celkové hodnocení vstupují do významu firmy. Recenze tak neřeší jen důvěru člověka v Mapách, ale přímo pomáhají i viditelnosti Firemního profilu.',
          'Málokterý spokojený zákazník si na recenzi vzpomene sám. Většina lidí hodnocení napíše až ve chvíli, kdy o něj slušně požádáte a pošlete jim přímý odkaz, kde stačí pár kliknutí.',
        ],
      },
      {
        id: 'primy-odkaz',
        title: 'Kde vzít přímý odkaz na napsání recenze',
        paragraphs: [
          'Neposílejte lidem jen název firmy s tím, ať si vás najdou na Googlu. Čím víc kroků musí udělat, tím méně recenzí přijde. Firemní profil umí vygenerovat krátký odkaz, který otevře rovnou okno pro hvězdičky a text.',
        ],
        bullets: [
          'Přihlaste se na business.google.com nebo vyhledejte název své firmy přímo v Googlu pod účtem správce profilu.',
          'V přehledu profilu vyberte možnost Požádat o recenze.',
          'Zkopírujte vygenerovaný krátký odkaz (typicky ve tvaru g.page/r/…/review).',
          'Odkaz si uložte do šablony e-mailu po předání zakázky, případně z něj udělejte QR kód na vizitku nebo pokladnu v provozovně.',
        ],
        links: [{ href: 'https://support.google.com/business/answer/3474122?hl=cs', label: 'Google: jak získat recenze do Firemního profilu' }],
      },
      {
        id: 'kdy-a-koho-pozadat',
        title: 'Koho a kdy o recenzi požádat',
        paragraphs: [
          'Nejlepší chvíle je hned po úspěšném předání práce, nejpozději během několika týdnů. Čerstvá zkušenost funguje mnohem lépe než připomínka zakázky staré tři roky.',
          'Pište každému zvlášť, ne hromadným e-mailem ve skryté kopii. Pokud oslovujete starší zákazníky, rozložte prosby do několika týdnů, třeba po třech až čtyřech lidech týdně, ať recenze přibývají přirozeným tempem.',
        ],
      },
      {
        id: 'modelova-prosba',
        title: 'Modelový příklad: jak může vypadat prosba',
        paragraphs: [
          'Následující texty jsou modelový příklad, nikoli záznam konkrétní klientské korespondence Linklady. Můžete si je upravit podle svého oboru a způsobu komunikace se zákazníky.',
          'Dobře fungují čtyři věci: vysvětlíte proč prosíte, řeknete upřímně, že to zabere dvě minuty, dáte přímý odkaz a neděláte na člověka tlak, aby napsal jen chválu.',
        ],
        table: {
          headers: ['Kanál', 'Modelový text prosby'],
          rows: [
            ['E-mail po zakázce', 'Dobrý den [jméno], děkuji za spolupráci na [název zakázky]. Sbírám hodnocení do Firemního profilu na Googlu, aby noví zákazníci věděli, jak práce probíhá. Kdybyste měl/a dvě minuty a napsal/a pár vět o své zkušenosti, moc mi to pomůže. Přímý odkaz: [ODKAZ]. Klidně i s připomínkou, co příště udělat lépe.'],
            ['Krátká zpráva (SMS, WhatsApp)', 'Dobrý den [jméno], moc díky za dnešní spolupráci. Neměl/a byste prosím dvě minuty na krátké hodnocení na Googlu? Odkaz vede rovnou na formulář: [ODKAZ]. Děkuji.'],
          ],
        },
      },
      {
        id: 'co-google-zakazuje',
        title: 'Co Google zakazuje a za co hrozí postih',
        paragraphs: [
          'Pravidla Googlu proti falešné aktivitě a manipulaci s hodnocením jsou přísnější, než si mnoho firem myslí. Porušení nekončí jen smazáním jedné recenze.',
          'Podle zásad Googlu může při zjištění manipulace dojít ke skrytí stávajících recenzí, dočasnému zablokování nových hodnocení nebo k veřejnému upozornění přímo na vašem Firemním profilu, že z něj byly odstraněny nepravé recenze.',
        ],
        bullets: [
          'Nenabízejte za recenzi slevu, dárek, voucher ani účast v soutěži. Pobídky výměnou za hodnocení nebo za smazání negativní recenze jsou výslovně zakázané.',
          'Nefiltrujte zákazníky podle spokojenosti (review gating). Google zakazuje odrazovat od negativních recenzí nebo posílat odkaz na Google jen těm, kdo předem zakliknou, že byli spokojení.',
          'Nekupujte recenze a nepište je z vlastních ani zaměstnaneckých účtů. Nepište ani text recenze za zákazníka.',
        ],
        links: [{ href: 'https://support.google.com/contributionpolicy/answer/7400114?hl=cs', label: 'Google: zásady pro zakázaný a omezený obsah (falešná aktivita)' }],
      },
      {
        id: 'odpovedi-a-negativni',
        title: 'Jak odpovídat na recenze a co s nepravdivou kritikou',
        paragraphs: [
          'Odpovídejte na každou recenzi, i na pět hvězdiček bez komentáře. Stačí krátké poděkování jménem firmy; nápověda Googlu odpovídání přímo doporučuje jako znak aktivního profilu.',
          'U negativní recenze nepište v emocích. Odpověď nečte jen nespokojený autor, ale hlavně další zákazníci, kteří si vás prověřují. Věcně shrňte situaci, uznejte chybu, pokud se stala, a nabídněte konkrétní kontakt k vyřešení.',
          'Pokud dostanete spam, recenzi od člověka, který u vás nikdy nebyl, nebo urážlivý příspěvek porušující zásady, můžete ji nahlásit přímo ve správě Firemního profilu. Samotný nesouhlas s názorem zákazníka ale důvodem k odstranění není.',
        ],
        links: [
          { href: 'https://support.google.com/business/answer/3474050?hl=cs', label: 'Google: jak číst recenze a odpovídat na ně' },
          { href: 'https://support.google.com/business/answer/4596773?hl=cs', label: 'Google: nahlášení nevhodných recenzí ve Firemním profilu' },
        ],
      },
      {
        id: 'zdroje',
        title: 'Odkud jsou pravidla v článku',
        paragraphs: [
          'Postup získání odkazu, pravidla proti falešné aktivitě, pobídkám a filtrování recenzí i možnosti odpovídání a nahlašování jsem 7. 12. 2026 ověřila přímo v nápovědě Firemního profilu na Googlu a v zásadách pro obsah uživatelů Google Maps.',
          'Pokud potřebujete projít celý Firemní profil, srovnat údaje na webu i na Firmy.cz nebo vyhodnotit místní dotazy v Search Console, podívejte se na návod k lokálnímu SEO nebo se ozvěte. Hodinová sazba na konzultace je 750 Kč/h a jednorázový SEO audit začíná na 5 000 Kč (orientační ceny „od“ platné k 7. 12. 2026).',
        ],
        links: [
          { href: '/blog/lokalni-seo', label: 'Lokální SEO: co firmě přinese a kolik stojí' },
          { href: '/kontakt', label: 'Probrat Firemní profil a lokální SEO' },
        ],
      },
    ],
    related: [
      { href: '/blog/lokalni-seo', label: 'Lokální SEO: co firmě přinese a kolik stojí' },
      { href: '/blog/seo-optimalizace-webu', label: 'SEO a GEO optimalizace webu: postup a prvky' },
      { href: '/sluzby/seo', label: 'SEO služby: audit, analýza a průběžná péče' },
    ],
  },
  {
    slug: 'jak-psat-texty-eeat-ai',
    title: 'Jak psát texty na web s AI podle E-E-A-T',
    description: 'Jak psát texty na web s pomocí AI tak, aby obstály u čtenářů i v Googlu. Zásady E-E-A-T, rozdělení práce, modelové srovnání a časté mýty.',
    topic: 'SEO',
    date: '2026-12-07',
    updated: '2026-12-22',
    heroImage: '/blog/jak-psat-texty-eeat-ai.webp',
    heroAlt: "Rozepsaný článek se značkou ověření",
    ctaLabel: 'Chci probrat texty a SEO',
    intro: 'Otevřete AI nástroj, zadáte mu popis své firmy a za deset vteřin máte pět hladkých odstavců na stránku služeb nebo na blog. Text působí uhlazeně, jenže kdybyste v něm vyměnili název firmy, seděl by na dalších dvacet konkurentů. Právě v tomhle bodě rozhoduje, jestli stránka přivede poptávky, nebo zapadne.',
    sections: [
      {
        id: 'ukazka-z-projektu',
        title: 'Co AI z popisu zakázky nevyčte',
        paragraphs: [
          'Když do zadání napíšu jen „formulář pro Yes.cz“, snadno vznikne věta „Moderní formulář šetří zákazníkům čas.“ Kolik času? Bez měření to nevím. Navíc se z textu vytratilo to nejdůležitější. Formulář je součástí aukčního systému.',
          'Na web bych dala tuhle verzi. „Pro Yes.cz jsem vytvořila aukční systém. Zákazník může do jedné poptávky přidat několik produktů, u každého zadat množství a zvolit požadovaný termín dodání. Formulář je k dispozici v češtině i angličtině.“',
          'Při kontrole návrhu označte každé tvrzení, které slibuje výsledek. Dokážete ho doložit daty, ukázkou práce nebo vyjádřením klienta? Pokud máte jen snímek obrazovky, popište, co na něm zákazník dokáže udělat.',
        ],
        links: [
          { href: '/projekty/yes', label: 'Ukázka aukčního systému Yes.cz' },
          { href: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content', label: 'Otázky Googlu pro kontrolu kvality obsahu' },
        ],
      },
      {
        id: 'co-vadi-googlu',
        title: 'Co Googlu na AI textech skutečně vadí',
        paragraphs: [
          'Google samotné použití umělé inteligence nezakazuje. Ve své dokumentaci k AI obsahu opakovaně uvádí, že hodnotí užitečnost a kvalitu výsledného textu bez ohledu na to, jakým nástrojem vznikl.',
          'Problém nastává jinde. Zásady proti spamu výslovně míří na takzvané hromadné zneužívání obsahu (scaled content abuse), tedy chrlení desítek či stovek zaměnitelných stránek jen kvůli pozicím ve vyhledávání. Nezáleží přitom, jestli takové texty vygenerovala AI, nebo je narychlo přepsal člověk.',
          'Užitečnost obsahu navíc Google vyhodnocuje i za web jako celek. Když na firemní web nasypete dvacet prázdných článků bez vlastní zkušenosti a ověřených údajů, mohou stáhnout dolů i stránky, na kterých vám záleží.',
        ],
        links: [
          { href: 'https://developers.google.com/search/blog/2023/02/google-search-and-ai-content', label: 'Google Search Central: postoj k obsahu generovanému AI' },
          { href: 'https://developers.google.com/search/docs/essentials/spam-policies', label: 'Google Search Central: zásady týkající se spamu' },
        ],
      },
      {
        id: 'co-je-eeat',
        title: 'Co znamená E-E-A-T v praxi',
        paragraphs: [
          'Zkratka E-E-A-T stojí za čtyřmi pojmy: zkušenost (Experience), odbornost (Expertise), autorita (Authoritativeness) a důvěryhodnost (Trustworthiness). Často se o ní mluví jako o skóre, které si na webu zapnete pluginem, ale v praxi takhle nefunguje.',
          'Sám Google v nápovědě k užitečnému obsahu uvádí, že E-E-A-T není samostatný přímý hodnoticí faktor. Slouží jako vodítko pro lidské hodnotitele kvality i pro kombinaci automatických signálů. Největší váhu z celé čtveřice má důvěryhodnost: bez ní ostatní tři body nestačí.',
          'Zvlášť přísně se kvalita posuzuje u témat, která mohou ovlivnit zdraví, peníze, právo nebo bezpečnost čtenáře (takzvaná oblast YMYL). Pokud píšete v takovém oboru, AI text nestačí jen jazykově učesat, musí ho věcně zkontrolovat člověk s reálnou praxí v dané profesi.',
        ],
        table: {
          headers: ['Pilíř', 'Co Google sleduje', 'Co doplníte na vlastní web'],
          rows: [
            ['Zkušenost (Experience)', 'Zda autor danou věc opravdu dělal, testoval nebo řešil v praxi', 'Vlastní postup, konkrétní příklady ze zakázek, reálné fotky práce nebo výstupy z nástrojů'],
            ['Odbornost (Expertise)', 'Hloubku znalostí v tématu, zvlášť u financí, práva a zdraví', 'Přesné pojmy bez vaty, uvedené meze řešení a odkazy na oficiální podklady'],
            ['Autorita (Authoritativeness)', 'Zda autora nebo web ostatní berou jako spolehlivý zdroj v oboru', 'Podepsané články, stránka O mně s praxí, zmínky a odkazy z oborových webů'],
            ['Důvěryhodnost (Trustworthiness)', 'Přesnost údajů, poctivost a průhlednost webu', 'Kontakty s IČO, ověřená fakta se zdroji, jasné ceny a reálné recenze zákazníků'],
          ],
        },
        links: [{ href: 'https://developers.google.com/search/docs/fundamentals/creating-helpful-content', label: 'Google Search Central: tvorba užitečného a spolehlivého obsahu' }],
      },
      {
        id: 'kdo-jak-proc',
        title: 'Tři otázky před vydáním: kdo, jak a proč',
        paragraphs: [
          'Když si nejste jistí, jestli text obstojí, projděte tři otázky přímo z dokumentace Googlu: kdo text napsal, jak vznikl a proč na webu je. Zabere to pět minut a odhalí to slabá místa dřív, než stránku zveřejníte.',
        ],
        bullets: [
          'Kdo za textem stojí. Má článek konkrétního autora s proklikem na jeho profil, nebo je pod ním anonymní „Redakce“? U firemního webu chce čtenář vědět, kdo mu radí a jakou má praxi.',
          'Jak obsah vznikl. Jsou v něm vlastní měření, ceny, postup z vaší firmy, nebo jde o shrnutí prvních tří výsledků z vyhledávání? Pokud si pomáháte AI, někdo musí ověřit každé číslo i tvrzení.',
          'Proč stránka vznikla. Pomáhá člověku rozhodnout se, objednat službu nebo vyřešit konkrétní úkol, anebo vznikla jen proto, že nástroj na klíčová slova ukázal vysokou hledanost?',
          'Odkud jsou údaje a kam stránka vede. Každé cizí číslo má primární zdroj s datem ověření a článek přirozeně odkazuje na související službu nebo další návody na webu.',
        ],
      },
      {
        id: 'rozdeleni-prace',
        title: 'Jak si práci s AI rozdělit',
        paragraphs: [
          'Kolik z toho zvládnete sami? U většiny menších firem skoro všechno, když si předem rozdělíte, co patří do AI a co zůstává u vás. AI totiž funguje jako jazykový model, který odhaduje pravděpodobné pokračování věty. Neví, kolik u vás stojí výjezd, kde děláte nejčastější opravy ani co zákazníky u konkurence štve.',
          'Při psaní vlastních článků i klientských podkladů používám AI jako pomocníka na přípravu, ne jako náhradu za odborníka. Nejprve posbírám data z Search Console a oficiálních zdrojů, teprve potom nechávám model navrhnout varianty struktury nebo si s ním vyjasňuju slepá místa v argumentaci.',
        ],
        table: {
          headers: ['Krok přípravy', 'Kde AI pomůže', 'Co musí zůstat u člověka'],
          rows: [
            ['Námět a zadání', 'Sesbírá možné podotázky a navrhne kostru nadpisů', 'Výběr tématu podle poptávek zákazníků a dat z Search Console'],
            ['Fakta a čísla', 'Pomůže najít, co je potřeba ověřit v primárních zdrojích', 'Otevření zdrojové stránky, kontrola dat, cen a platnosti'],
            ['Samotný text', 'Připraví hrubou verzi nebo pomůže rozbít dlouhou větu', 'Vlastní zkušenost, příklady z praxe, přiznané limity a hlas firmy'],
            ['Kontrola před vydáním', 'Upozorní na překlepy, opakující se slova a délku titulku', 'Faktická revize, kontrola interních odkazů a schválení výsledku'],
          ],
        },
      },
      {
        id: 'modelove-srovnani',
        title: 'Modelový příklad: obecný text vs. konkrétní verze',
        paragraphs: [
          'Následující srovnání je modelový příklad pro fiktivní elektrikářskou firmu, nikoli popis konkrétní zakázky Linklady. Ukazuje rozdíl mezi větami, které běžně vypadnou ze základního promptu, a textem, který zákazníkovi i vyhledávači řekne něco použitelného.',
        ],
        table: {
          headers: ['Část stránky', 'Obecný výstup z AI', 'Konkrétní verze z praxe (modelový příklad)'],
          rows: [
            ['Úvod služby', 'Nabízíme komplexní a kvalitní elektroinstalační služby na míru pro domácnosti i firmy s důrazem na spokojenost.', 'Dělám rozvody v bytech, rodinných domech a menších provozech v Bílině, Teplicích a okolí do 30 km.'],
            ['Cena a rozsah', 'Ceny se odvíjejí od náročnosti projektu, neváhejte nás kontaktovat pro nezávaznou kalkulaci.', 'Výjezd a první hodina práce stojí 950 Kč, revize bytu 2+1 začíná na 2 800 Kč. Přesný rozpočet posílám předem po prohlídce.'],
            ['Omezení služby', 'V obecném textu obvykle chybí.', 'Havarijní výjezdy v noci a o víkendech nedělám. Na běžnou rekonstrukci rozvodů mám termíny za dva až tři týdny.'],
          ],
        },
      },
      {
        id: 'myty-a-limity',
        title: 'Časté mýty a co samotný text nezachrání',
        paragraphs: [
          'Kolem psaní pro Google a AI vyhledávače koluje několik rad, které znějí technicky, ale v dokumentaci Googlu nemají oporu. Vyplatí se je rozlišit dřív, než do nich dáte čas nebo peníze.',
          'Tohle se neříká rádo, ale sebelepší článek nezachrání web, na kterém chybí jasná nabídka, kontakty nebo funkční formulář. Stejně tak vám E-E-A-T nepomůže u dotazů, kde Google odpoví jedním slovem rovnou ve výsledcích a člověk na žádný web neklikne.',
        ],
        bullets: [
          'Soubor llms.txt pro Google nepotřebujete. Dokumentace Google Search Central k AI funkcím výslovně uvádí, že pro zobrazení v AI Overviews a AI Mode nejsou potřeba žádné speciální AI soubory ani zvláštní značení. Platí běžná indexovatelnost a srozumitelný obsah.',
          'Přepisování data publikace bez změny obsahu škodí. Google se v nápovědě k užitečnému obsahu přímo ptá, zda měníte datum stránky jen kvůli dojmu čerstvosti. Viditelné datum posouvejte jen při skutečné věcné úpravě.',
          'Delší text neznamená lepší pozici. Nafouknout článek obecnými frázemi, aby měl přes dva tisíce slov, čtenáři nepomůže a AI výstup se z něj pozná po prvním odstavci.',
          'Strukturovaná data sama o sobě pozice nezvednou. Schéma Article nebo Person pomáhá vyhledávačům správně přečíst autora a vazby na webu, ale nenahradí chybějící obsah ani důvěryhodnost.',
        ],
        links: [{ href: 'https://developers.google.com/search/docs/fundamentals/ai-optimization-guide', label: 'Google Search Central: AI funkce ve vyhledávání a váš web' }],
      },
      {
        id: 'mereni-a-cena',
        title: 'Jak poznáte výsledek a kolik stojí pomoc',
        paragraphs: [
          'Jak poznáte, že úprava textů zabrala? Ne podle jednoho zkontrolovaného slova v anonymním okně. Po dvou až čtyřech týdnech otevřete Search Console a sledujte u konkrétní stránky kliknutí a skutečné dotazy, na které se zobrazuje. Samotná zobrazení bez kliků a poptávek nejsou výsledek.',
          'Pokud si nejste jistí, kde začít, pomůžu vám projít stávající stránky nebo nastavit postup psaní pro váš web. Jednorázový SEO audit u mě začíná na 5 000 Kč, průběžná SEO správa na 8 000 Kč měsíčně a hodinová sazba na konzultace nebo redakční úpravy je 750 Kč/h. Jde o orientační ceny „od“ platné k 7. 12. 2026; přesný rozsah a cenu vždy potvrdím před zahájením práce.',
        ],
        links: [
          { href: '/sluzby/seo', label: 'SEO služby: audit, analýza a průběžná péče' },
          { href: '/kontakt', label: 'Probrat texty a SEO pro váš web' },
        ],
      },
      {
        id: 'zdroje',
        title: 'Odkud jsou pravidla v článku',
        paragraphs: [
          'Všechna pravidla o E-E-A-T, hodnocení AI obsahu, zásadách proti hromadnému zneužívání obsahu a požadavcích pro AI funkce jsem 7. 12. 2026 ověřila přímo v dokumentaci Google Search Central. Odkazy na jednotlivé dokumenty najdete u příslušných kapitol výše.',
          'Srovnání textů pro elektrikářskou firmu je modelový příklad a nepopisuje skutečnou realizaci ani doložené výsledky konkrétního klienta.',
        ],
      },
    ],
    related: [
      { href: '/sluzby/seo', label: 'SEO služby: audit, analýza a průběžná péče' },
      { href: '/blog/lokalni-seo', label: 'Lokální SEO: co firmě přinese a kolik stojí' },
      { href: '/blog/analyza-klicovych-slov', label: 'Analýza klíčových slov: od dotazů ke stránkám' },
    ],
  },
  {
    slug: 'lokalni-seo',
    title: 'Lokální SEO: co firmě přinese a kolik stojí',
    description: 'Lokální SEO v praxi: z čeho Google skládá místní výsledky, co zvládnete sami, co stojí odborná pomoc a jak výsledek poznáte v Search Console.',
    topic: 'SEO',
    date: '2026-12-07',
    updated: '2026-12-22',
    heroImage: '/blog/lokalni-seo.webp',
    heroAlt: "Mapa se značkou místa",
    ctaLabel: 'Chci probrat lokální SEO',
    intro: 'Lokální SEO je práce na tom, aby Google nabídl vaši firmu člověku, který hledá službu ve svém okolí. Sám Google v nápovědě uvádí, že místní výsledky staví na relevanci, vzdálenosti a významu firmy. Z toho plyne i to, co od lokálního SEO čekat můžete a co ne.',
    sections: [
      {
        id: 'koho-se-tyka',
        title: 'Koho se lokální SEO týká',
        paragraphs: [
          'Smysl má tam, kde zákazník řeší vzdálenost. Kadeřnictví, zubní ordinace, autoservis, restaurace, řemeslník s výjezdem do okolních obcí. Google potřebuje vědět, kde firmu najde a co dělá, zákazník to, jestli k vám má daleko.',
          'Pokud prodáváte po celé republice z jednoho skladu a adresa zákazníka vás nezajímá, lokální SEO vám moc nedá. Pak jsou užitečnější texty na webu a jeho technický stav. Hranice ale není ostrá: e-shop s výdejním místem v Ústí nad Labem má důvod oba přístupy spojit.',
        ],
      },
      {
        id: 'tri-faktory',
        title: 'Z čeho Google skládá místní výsledky',
        paragraphs: [
          'Google to má popsané v nápovědě Firemního profilu. Místní výsledky vycházejí z relevance, vzdálenosti a významu firmy. S každým z nich ale zvládnete něco jiného.',
          'V téže nápovědě stojí i tohle: lepší umístění ve výsledcích lokálního vyhledávání si nelze vyžádat ani koupit. Když vám někdo slibuje první trojku do tří měsíců, slibuje něco, co neovládá.',
        ],
        table: {
          headers: ['Faktor', 'Co znamená', 'Co s ním zvládnete'],
          rows: [
            ['Relevance', 'Jak moc profil odpovídá tomu, co člověk hledá', 'Doplnit kategorii, popis, služby a atributy'],
            ['Vzdálenost', 'Jak daleko jste od hledajícího', 'Nic. Adresu kvůli SEO nepřestěhujete'],
            ['Význam', 'Jak je firma známá; Google jmenuje počet odkazujících webů a počet recenzí', 'Získávat recenze a odpovídat na ně'],
          ],
        },
        links: [{ href: 'https://support.google.com/business/answer/7091?hl=cs', label: 'Google: tipy, jak zlepšit umístění ve výsledcích lokálního vyhledávání' }],
      },
      {
        id: 'co-prinese',
        title: 'Co lokální SEO reálně přinese',
        paragraphs: [
          'Místní panel s mapou je u lokálních dotazů pořád běžný. Whitespark v květnu 2025 ručně zadal 540 dotazů: u dotazů s jasně lokálním záměrem se panel objevil u 93 % z nich, napříč celým vzorkem u 39 %.',
          'Dva rozbory uvádějí rozdílné podíly výsledků s AI odpovědí. Ahrefs v září 2025 prošel 146 milionů výsledkových stránek a u lokálních dotazů našel AI odpověď v 7,9 % případů. Whitespark u dotazů na typ místního podniku naměřil 68 %. Liší se, co každý z nich měří: Ahrefs bere velký automatický vzorek, Whitespark malý ruční výběr z USA a z oborů služeb. Odhady se zatím rozcházejí a česká čísla z nich nevyčtete.',
          'U provozovny porovnejte otevírací dobu na webu, ve Firemním profilu a přímo na dveřích. Pokud má o svátcích zavřeno, nastavte zvláštní otevírací dobu. Zákazníkovi tím můžete ušetřit zbytečnou cestu.',
          'Profil a texty na webu navíc nezmizí v den, kdy přestanete platit reklamu. Bez péče ale zestárnou: otevírací doba přes svátky, zrušená služba nebo starý telefon udělají škodu rychle.',
        ],
        links: [
          { href: 'https://whitespark.ca/blog/case-study-the-prevalence-of-ai-overviews-in-local-search/', label: 'Whitespark – ruční test místního vyhledávání' },
          { href: 'https://ahrefs.com/blog/ai-overview-triggers/', label: 'Ahrefs – rozbor 146 milionů výsledků' },
        ],
      },
      {
        id: 'co-neprinese',
        title: 'Co lokální SEO neudělá',
        paragraphs: [
          'Není zdarma. Buď na něj padne váš čas, nebo cizí faktura. Tvrzení, že „lokální SEO vás nic nestojí“, platí jen tam, kde si svou hodinu nepočítáte.',
          'Nenahradí reklamu, když potřebujete poptávku hned. Profil a obsah se usazují v týdnech a měsících, kampaň běží od zítřka.',
          'A u části dotazů klik nepřijde vůbec. U hybridních dotazů, kde se k místu přidá zodpověditelná otázka, naměřil Whitespark AI odpověď až v 97 % případů. Google navíc 18. září 2026 uvedl v dokumentaci, že jednotky agregátorů a dodavatelů v Evropském hospodářském prostoru rozšiřuje i na dotazy na místní podniky, takže se do výsledků dostávají i katalogy. Nedopadá to na každý místní dotaz, ochrana místního záměru ale slábne.',
        ],
      },
      {
        id: 'seznam-a-firmy',
        title: 'Jaký podíl má Seznam a proč Firmy.cz vyplnit',
        paragraphs: [
          'Lokální SEO se neřeší jen na Googlu. Seznam drží část trhu a jeho katalog Firmy.cz je samostatný zápis, který za vás nikdo nevyplní.',
          'StatCounter počítá prokliky z vyhledávačů na webech, které mají jeho měřicí kód, ne počet zadaných dotazů. Podíl se navíc mezi měsíci hýbe.',
        ],
        table: {
          headers: ['Vyhledávač', 'Podíl v Česku, listopad 2026'],
          rows: [
            ['Google', '78,87 %'],
            ['Seznam', '14,08 %'],
            ['Bing', '5,36 %'],
            ['Yandex', '0,68 %'],
            ['DuckDuckGo', '0,54 %'],
            ['Yahoo!', '0,31 %'],
          ],
        },
      },
      {
        id: 'firemni-profil',
        title: 'Firemní profil na Googlu: co mít hotové',
        paragraphs: [
          'Služba se dávno nejmenuje Google Moje firma. Dnes je to Firemní profil na Googlu a spravuje se z vyhledávání, z Map nebo na business.google.com. Nápověda Googlu jmenuje konkrétní položky, které na místní výsledky mají vliv. Nejsou překvapivé, jen je málokdo má vyplněné všechny.',
        ],
        bullets: [
          'Ověření firmy. Dokud profil ověřený není, Google ho zákazníkům vůbec nezobrazuje.',
          'Úplná adresa u provozovny, kam lidé chodí, a oblast působení u výjezdových služeb.',
          'Otevírací doba včetně zvláštní doby na svátky. Zavřeno 24. 12. patří do profilu, ne jen na dveře.',
          'Kategorie firmy a atributy, například parkování nebo Wi-Fi.',
          'Fotky a videa toho, co nabízíte.',
          'Odpovědi na recenze. Google u faktoru významu zmiňuje počet recenzí i to, jak lidé firmu hodnotí.',
          'Produkty z kamenné prodejny. Tohle je jen pro maloobchod v podporovaných zemích, dostupnost si ověřte.',
        ],
      },
      {
        id: 'profil-v-gemini',
        title: 'Správa profilu v Gemini a její podmínky',
        paragraphs: [
          'Nově se dá profil spravovat konverzačně ve webové aplikaci Gemini. Podle nápovědy Googlu takhle jde upravit otevírací dobu a kontakty, nechat si připravit koncept odpovědi na recenzi, shrnout témata z recenzí a dostat se ke statistikám včetně klíčových slov, kterými zákazníci firmu najdou.',
          'Podmínky ale vyřadí dost lidí. Musíte být vlastník nebo správce jediného ověřeného profilu a starší 18 let, přihlásit se osobním účtem Google, ne pracovním ani školním, mít zapnutou Historii a pracovat na gemini.google.com. Kdo spravuje víc ověřených profilů, tuhle možnost nemá. Pro jednu provozovnu je to úspora klikání, pro firmu s pěti pobočkami nebo pro agenturu zatím ne.',
        ],
        links: [{ href: 'https://support.google.com/business/answer/17142585?hl=cs', label: 'Google: správa Firemního profilu pomocí webové aplikace Gemini' }],
      },
      {
        id: 'jak-poznat-vysledek',
        title: 'Jak poznáte, že to funguje',
        paragraphs: [
          'Pozice je u místních dotazů špatné měřítko. Mění se podle toho, odkud se člověk ptá, takže dva lidé uvidí na stejné slovo jiné pořadí. Sledujte proto, co lidé udělali.',
        ],
        bullets: [
          'Search Console: kliky a dotazy u stránek, které míří na místní poptávku. Porovnávejte stejně dlouhá období.',
          'Statistiky Firemního profilu: volání, kliky na web, žádosti o navigaci a slova, kterými vás lidé našli.',
          'Vlastní evidence: kolik poptávek přišlo a kolik z nich bylo z vaší oblasti.',
        ],
        links: [{ href: '/blog/co-obsahuje-seo-audit', label: 'Co obsahuje SEO audit a jak vypadají nálezy' }],
      },
      {
        id: 'cena',
        title: 'Kolik to stojí a čím začít',
        paragraphs: [
          'U mě začíná jednorázový SEO audit na 5 000 Kč a průběžná SEO správa na 8 000 Kč měsíčně, hodinová sazba je 750 Kč. Jsou to orientační ceny „od“ platné k 7. 12. 2026. Konkrétní rozsah a cenu si potvrdíme před začátkem práce.',
          'Když chcete začít sami, má smysl tohle pořadí: ověřit profil, srovnat adresu, telefon a otevírací dobu na webu, ve Firemním profilu a na Firmy.cz, doplnit kategorii a fotky, a teprve potom sahat na texty.',
        ],
        links: [
          { href: '/sluzby/seo', label: 'SEO služby: audit, analýza a průběžná péče' },
          { href: '/kontakt', label: 'Probrat lokální SEO pro vaši firmu' },
        ],
      },
      {
        id: 'zdroje',
        title: 'Odkud jsou čísla v článku',
        paragraphs: [
          'Pravidla i podmínky jsem 7. 12. 2026 ověřila přímo v nápovědě Firemního profilu na Googlu. Podíly vyhledávačů jsou z přehledu StatCounter Global Stats pro Česko za listopad 2026, opsané téhož dne.',
          'Čísla o místním panelu a AI odpovědích jsou z rozborů Ahrefs (září 2025, 146 milionů výsledkových stránek) a Whitespark (květen 2025, 540 ručně zadaných dotazů v USA, obory služeb). Oba vzorky jsou zahraniční, česká čísla z nich nevyčtete. Rozšíření jednotek agregátorů a dodavatelů v Evropském hospodářském prostoru na dotazy na místní podniky je změna v dokumentaci Google Search Central z 18. září 2026.',
        ],
        links: [{ href: 'https://gs.statcounter.com/search-engine-market-share/all/czech-republic', label: 'StatCounter Global Stats: podíl vyhledávačů v Česku' }],
      },
    ],
    related: [
      { href: '/blog/jak-ziskat-recenze-na-google', label: 'Jak získat recenze na Google: postup a vzor' },
      { href: '/sluzby/seo', label: 'SEO služby: audit, analýza a průběžná péče' },
      { href: '/seo-konzultant-usti-nad-labem', label: 'SEO konzultace pro firmy v Ústí nad Labem a okolí' },
    ],
  },
  {
    slug: 'reporting-a-dashboard',
    title: 'Reporting a dashboard: jak mít firemní data pod kontrolou',
    description: 'Jak připravit reporting a vlastní dashboard: výběr ukazatelů, datové zdroje, aktualizace a zadání. S modelovým příkladem přehledu pro malou agenturu.',
    topic: 'Weby',
    date: '2026-10-31',
    updated: '2026-12-22',
    heroImage: '/blog/reporting-a-dashboard.webp',
    heroAlt: "Koláčový a spojnicový graf",
    intro: 'Můžete mít dashboard plný grafů a přesto nevědět, co máte ve firmě udělat dál. Dobrý reporting proto začíná otázkou, na kterou potřebujete odpověď. Teprve potom vybíráte čísla, jejich zdroje a podobu přehledu. Ukážu, jak si v tom udělat pořádek.',
    sections: [
      {
        id: 'priklad-z-praxe',
        title: 'Proč se počet poptávek liší od počtu událostí v GA4?',
        paragraphs: ['V evidenci máte deset přijatých poptávek, ale v GA4 jen sedm událostí generate_lead. Nejdřív si ověřte, že porovnáváte stejné dny a stejné formuláře. Potom odešlete testovací poptávku se souhlasem s měřením. Událost má vzniknout jednou, až po potvrzení přijetí. U webu, který bez souhlasu analytiku nespouští, může být rozdíl přirozený. Tržby a skutečné poptávky proto vyhodnocujte z firemní evidence.'],
        links: [{href:'https://developers.google.com/analytics/devguides/collection/ga4/reference/events#generate_lead',label:'Google Analytics – událost generate_lead'}],
      },
      {
        id: 'reporting-a-dashboard',
        title: 'Jaký je rozdíl mezi reportingem a dashboardem',
        paragraphs: [
          'Reporting je postup, kterým z dat připravujete pravidelnou zprávu nebo odpověď na konkrétní otázku. Může zahrnovat tabulku, komentář i doporučení dalšího kroku. Dashboard je rozhraní s vybranými přehledy, filtry a ukazateli. Může být součástí reportingu, nemusí ho ale celý nahradit.',
          'Pro týdenní vyhodnocení může stačit tabulka s krátkým komentářem. Vlastní webový dashboard dává smysl, pokud více lidí potřebuje průběžně pracovat s několika zdroji, filtrovat záznamy nebo vidět stav konkrétních úkolů. Než začnete stavět, vyzkoušejte si potřebný výstup na malém vzorku dat.',
        ],
      },
      {
        id: 'ukazatele',
        title: 'KPI dashboard začíná otázkami, ne grafy',
        paragraphs: [
          'Kdo přehled otevře a co podle něj udělá? Majitel e-shopu může potřebovat najít objednávky čekající na vyřízení. Agentura může chtít zkontrolovat, které klientské reporty nemají aktuální data. Každá otázka vede k jinému výběru ukazatelů i detailu zobrazení.',
          'Ke každému ukazateli si napište, jak se počítá, z jakého systému pochází a za jaké období platí. Počet odeslaných formulářů není totéž co počet obchodních případů nebo zaplacených objednávek. Bez společné definice mohou dvě správně vypadající čísla znamenat úplně jinou věc.',
        ],
        bullets: [
          'Rozhodnutí: co potřebuji zjistit a jaký krok bude následovat?',
          'Zdroj: odkud údaj přichází a kdo má potřebný přístup?',
          'Výpočet: co přesně počítáme a které záznamy vynecháváme?',
          'Aktuálnost: kdy se data naposledy úspěšně obnovila?',
        ],
      },
      {
        id: 'priklad',
        title: 'Modelový příklad: přehled pro malou agenturu',
        paragraphs: [
          'Představte si agenturu, která spravuje několik klientských webů. Každý týden otevírá Search Console, kontroluje tabulku dokončených úkolů a ručně skládá zprávu pro klienta. Následující návrh je modelový příklad, nikoli popis dokončené zakázky nebo doložené časové úspory.',
          'První verze může obsahovat výběr klienta, porovnání dvou odpovídajících období a seznam dokončených změn. U každého zdroje bude datum aktualizace. SEO reporting přitom ponechá naměřené kliky ze Search Console oddělené od odhadů hledanosti z výzkumných nástrojů.',
        ],
        table: {
          headers: ['Co potřebuje tým zjistit', 'Co ukáže přehled', 'Na co dát pozor'],
          rows: [
            ['Jak se mění výkon webu', 'Kliky a imprese za zvolená období', 'Stejná délka období, sezónnost a dostupnost dat'],
            ['Co jsme na webu změnili', 'Dokončené úkoly a datum zásahu', 'Časová souvislost sama nedokazuje příčinu změny výkonu'],
            ['Zda je report aktuální', 'Poslední úspěšná aktualizace každého zdroje', 'Výpadek nesmí vypadat jako nulový výkon'],
          ],
        },
      },
      {
        id: 'zdroje',
        title: 'Odkud se vezmou data a kdo zkontroluje chyby',
        paragraphs: [
          'Nejdřív ověřte dostupné API, databázi nebo export. U každého zdroje vyzkoušejte vzorek a zkontrolujte, zda obsahuje potřebné údaje. Pokud je nutný sběr z webových stránek, řešte jej jako samostatnou část dodávky: zdroj, požadovaná pole, četnost a kontrolu výsledku.',
          'Domluvte také postup při vypršení přístupu, změně formátu nebo výpadku. Nula, chybějící hodnota a starší údaj mají jiný význam. Přehled je má odlišit a ukázat, kdy proběhla poslední úspěšná aktualizace. Někdo musí mít odpovědnost za opravu i za kontrolu jejího výsledku.',
        ],
        links: [{ href: '/sluzby/web-scraping', label: 'Web scraping a automatizovaný sběr dat' }],
      },
      {
        id: 'vizualizace',
        title: 'Vizualizace dat má usnadnit konkrétní úkol',
        paragraphs: [
          'Pro vývoj v čase se hodí graf, pro porovnání konkrétních záznamů tabulka s filtrem. U souhrnného čísla ponechte informaci o období a možnost zjistit jeho podklad. Všechny ukazatele nemusí být vidět najednou; uspořádejte je podle práce uživatele.',
          'Vyzkoušejte přehled i na telefonu. Široká tabulka může potřebovat vodorovný posun nebo jednodušší mobilní zobrazení. Stav chyby označte textem, ne pouze barvou. Při kontrole nechte budoucího uživatele dokončit konkrétní úkol bez vysvětlování každého tlačítka.',
        ],
      },
      {
        id: 'zadani',
        title: 'Co připravit pro návrh vlastního dashboardu',
        paragraphs: [
          'Pošlete anonymizovanou ukázku současného reportu, seznam zdrojů a tři otázky, na které potřebujete pravidelně odpověď. Přidejte počet uživatelů, požadovanou četnost aktualizace a případné rozdělení přístupů. Z toho lze vymezit první verzi a prověřit napojení.',
          'Cenu rozdělte na přípravu dat, vývoj rozhraní a další provoz. Napojení několika různých systémů může být větší část práce než samotné grafy. U nabídky si proto nechte rozepsat také hosting, placené nástroje a údržbu integrací. U LinkLady můžeme začít menším dashboardem pro jeden konkrétní proces.',
        ],
        links: [{ href: '/sluzby/webove-aplikace', label: 'Vývoj webové aplikace a vlastního dashboardu' }],
      },
    ],
    related: [
      { href: '/sluzby/webove-aplikace', label: 'Vlastní webové aplikace a dashboardy' },
      { href: '/sluzby/web-scraping', label: 'Sběr a příprava dat' },
      { href: '/projekty/spacelady', label: 'SpaceLady: ukázka práce s daty a interaktivním rozhraním' },
    ],
  },
  {
    slug: 'kolik-stoji-webove-stranky',
    title: 'Kolik stojí webové stránky a co zahrnout do rozpočtu',
    description: 'Orientační ceny webů Linklady, porovnání nabídek a rozpočet na provoz. Co si ověřit před objednávkou a které náklady čekat další rok.',
    topic: 'Weby',
    date: '2026-10-16',
    updated: '2026-11-23',
    heroImage: '/blog/kolik-stoji-webove-stranky.webp',
    heroAlt: "Kalkulačka a peněženka pro rozpočet webu",
    intro: 'U Linklady začíná jednoduchý web na 9 000 Kč, firemní web na 25 000 Kč a e-shop na 40 000 Kč. Jsou to orientační ceny „od“, potvrzené k 16. říjnu 2026. Konečná nabídka závisí na rozsahu. Před porovnáním cen si proto napište, co má dodavatel za danou částku skutečně odevzdat.',
    sections: [
      {
        id: 'orientacni-ceny',
        title: 'Co znamená cena webu „od“',
        paragraphs: [
          'Výchozí cena pomůže určit, jestli má smysl projekt společně probrat. Sama ale neurčuje počet podstránek, rozsah textů, napojení ani následnou správu. Tyto položky potřebujete v nabídce rozepsané. U jednoho „firemního webu“ dodáte několik hotových textů, u druhého musí dodavatel teprve připravit celý katalog služeb.',
          'Níže jsou orientační ceny Linklady, nikoli přehled cen celého trhu. Konkrétní cenu a zahrnuté práce si potvrdíme před zahájením spolupráce. Hosting, doménu, placené nástroje a dlouhodobou správu řešíme v nabídce samostatně.',
        ],
        table: {
          headers: ['Položka', 'Orientační cena Linklady'],
          rows: [['Jednoduchý web', 'od 9 000 Kč'], ['Firemní web', 'od 25 000 Kč'], ['E-shop', 'od 40 000 Kč'], ['Hodinová sazba', '750 Kč/h']],
        },
        links: [{ href: '/sluzby/tvorba-webu', label: 'Tvorba webů: nabídka a průběh spolupráce' }],
      },
      {
        id: 'rozsah',
        title: 'Rozpočet mění hlavně práce kolem webu',
        paragraphs: [
          'Připravujete texty a fotografie sami, nebo je má zajistit dodavatel? Stačí poptávkový formulář, nebo potřebujete rezervace napojené na další systém? Máte původní web s články, které potřebujete zachovat? Odpovědi mění rozsah práce ještě před prvním návrhem vzhledu.',
          'U e-shopu si nechte vyjasnit také vložení produktů, varianty, způsob dopravy a plateb a případné propojení se skladovým systémem. Samotné označení „e-shop“ neříká, které z těchto úkolů nabídka pokrývá. Do zadání patří i člověk, který bude obsah schvalovat, a termín dodání podkladů.',
          'Když je rozpočet napjatý, rozdělte zadání na první verzi a pozdější rozšíření. Například poptávkový formulář může být součástí první verze, zatímco zákaznická sekce počká. Toto rozdělení musí odpovídat tomu, co vaši zákazníci potřebují při objednávce.',
        ],
        links: [{ href: '/sluzby/tvorba-webu-wordpress', label: 'Web ve WordPressu: rozsah tvorby, licence a následná správa' }],
      },
      {
        id: 'porovnani-nabidek',
        title: 'Jak porovnat dvě nabídky na stejný web',
        paragraphs: [
          'Pošlete oběma dodavatelům stejné zadání a vyžádejte si odpověď ke stejným položkám. U nejasného bodu si poznamenejte „není potvrzeno“. Prázdné místo v nabídce neznamená, že je práce zdarma nebo že ji dodavatel automaticky udělá.',
          'Modelový příklad: firma potřebuje úvodní stránku, tři služby, reference a kontakt. První nabídka počítá s texty od firmy. Druhá zahrnuje jejich přípravu. Než srovnáte celkové částky, požádejte prvního dodavatele o cenu přípravy textů a ověřte, zda druhý zahrnuje i jejich schválené úpravy. Teprve potom porovnáváte podobný rozsah.',
        ],
        bullets: [
          'Obsah a návrh: které stránky vzniknou, kdo připraví texty a fotografie a kolik kol připomínek nabídka zahrnuje?',
          'Funkce a kontrola: jaké formuláře či napojení dostanete a jak se před předáním ověří jejich funkčnost?',
          'Předání: kdo bude mít přístupy k doméně, hostingu a administraci a jak budete měnit obsah?',
          'Další práce: co už je mimo nabídku, jak se změna odsouhlasí a podle čeho se nacení?',
        ],
      },
      {
        id: 'provoz',
        title: 'Spočítejte si první i druhý rok',
        paragraphs: [
          'Oddělte jednorázovou tvorbu od opakovaných plateb. U každé provozní položky si zapište poskytovatele, cenu při prodloužení, četnost platby a vlastníka účtu. Zkontrolujte také, jestli je placený nástroj pro zamýšlenou funkci vůbec potřeba.',
          'Do rozpočtu na první rok zahrňte tvorbu webu, provoz a schválené práce navíc. Na druhý rok počítejte s provozem, domluvenou správou a plánovanými úpravami. Úvodní sleva za hosting nebo licenci sama neříká, kolik zaplatíte při obnovení služby.',
        ],
        table: {
          headers: ['Položka v rozpočtu', 'Co doplnit z konkrétní nabídky'],
          rows: [
            ['Tvorba a spuštění', 'Jednorázová cena a přesný rozsah'],
            ['Doména a hosting', 'První období i běžná cena prodloužení'],
            ['Licence a externí nástroje', 'Potřebné tarify a jejich pravidelné platby'],
            ['Správa a úpravy', 'Zahrnuté práce, reakční doba a způsob účtování'],
          ],
        },
      },
      {
        id: 'poptavka',
        title: 'Co poslat pro konkrétní nacenění',
        paragraphs: [
          'Připravte adresu současného webu a seznam služeb. Popište, co má návštěvník na webu udělat a které funkce k tomu potřebuje. Napište také, které podklady už máte a jaký rozpočet chcete držet. Dodavatel pak může navrhnout odpovídající rozsah a označit položky, které bude potřeba upřesnit.',
          'Pokud už nabídku máte, projděte ji podle tabulek výše. Nevyjasněné položky si nechte doplnit písemně ještě před objednávkou.',
        ],
        links: [{ href: '/blog/zadani-webu', label: 'Vzor zadání pro tvorbu webu' }, { href: '/kontakt', label: 'Poslat zadání Linklady' }],
      },
    ],
    related: [{ href: '/sluzby/tvorba-webu', label: 'Tvorba webových stránek' }, { href: '/blog/zadani-webu', label: 'Jak připravit zadání webu' }],
  },
  {
    slug: 'zadani-webu',
    title: 'Zadání webu: vzor, podklady a kontrola předání',
    description: 'Připravte zadání webu s použitelným vzorem. Ujasněte si obsah, rozpočet, přesun starých URL a konkrétní podmínky pro kontrolu hotového webu.',
    topic: 'Weby',
    date: '2026-10-16',
    heroImage: '/blog/zadani-webu.webp',
    heroAlt: "Seznam požadavků na web a tužka",
    intro: 'Zadání nového webu nemusí mít dvacet stránek. Mělo by ale jasně říkat, pro koho web vzniká, co na něm návštěvník potřebuje udělat a co od dodavatele očekáváte. Stačí začít společným dokumentem. Technologie můžete vybrat později; cíle, obsah a odpovědnosti si ujasněte už před naceněním.',
    sections: [
      {
        id: 'cil',
        title: 'Začněte situací zákazníka',
        paragraphs: [
          'Věta „chci moderní web“ nechává otevřené téměř všechno. Popište raději, proč na web zákazník přijde a jak pozná, že je na správném místě. U služby může potřebovat ověřit zaměření firmy, orientační cenu a dostupný kontakt. U produktu potřebuje jiné informace a jinou cestu k objednávce.',
          'Modelový příklad zadání pro firmu nabízející úklid: návštěvník má zjistit, zda firma uklízí kanceláře v jeho městě, a odeslat poptávku s přibližnou plochou a požadovanou četností. Z takového cíle už lze odvodit obsah služby i pole formuláře. Příklad je smyšlený a nepopisuje konkrétní realizaci Linklady.',
        ],
      },
      {
        id: 'vzor',
        title: 'Vzor zadání, který si můžete zkopírovat',
        paragraphs: [
          'Odpovězte vlastními slovy. U bodu, na který zatím neumíte odpovědět, napište „potřebuji doporučit“. Dodavatel tak pozná, kde může pracovat s hotovým rozhodnutím a kde má navrhnout možnosti. Tento vzor je podklad ke společnému upřesnění nabídky.',
        ],
        bullets: [
          'Firma a zákazníci: nabízíme …; hlavní zákazník je …; působíme v …; po návštěvě webu má člověk …',
          'Obsah a funkce: potřebujeme stránky …; formulář má zjistit …; nutné napojení je …; texty a fotografie dodá … do …',
          'Současný web a provoz: původní adresa je …; zachovat potřebujeme …; doménu a hosting spravuje …; obsah bude upravovat …',
          'Rozpočet a předání: rozpočet na tvorbu je …; provoz chceme řešit …; požadovaný termín je … kvůli …; za naši stranu schvaluje …; hotový web přijmeme podle těchto kontrol …',
        ],
      },
      {
        id: 'podklady',
        title: 'Přiložte podklady a vysvětlete inspiraci',
        paragraphs: [
          'Ke každé plánované stránce přiřaďte podklady a člověka, který je schválí. U služby to může být popis práce, podmínky objednávky, ověřené reference a fotografie, které smíte použít. Prázdná složka pojmenovaná „texty“ ještě není dodaný obsah.',
          'Když posíláte cizí web jako inspiraci, označte konkrétní věc: čitelnost ceníku, způsob výběru služby nebo přehled kontaktů. Samotné „ať je to podobné“ může znamenat barvy, strukturu i funkce. Cizí texty a fotografie nepřebírejte bez oprávnění.',
          'Zapište i požadavky na vlastní editaci. Potřebujete měnit telefon a cenu, nebo pravidelně publikovat celé články? Při ukázce administrace si nechte předvést právě tuto činnost. Obecný slib snadného ovládání ji nenahradí.',
        ],
        links: [{ href: '/sluzby/tvorba-webu-wordpress', label: 'Tvorba WordPress webu s vlastní správou obsahu' }],
      },
      {
        id: 'migrace',
        title: 'Při redesignu sepište původní adresy',
        paragraphs: [
          'Pokud nahrazujete starý web, přidejte do zadání seznam jeho URL. U každé rozhodněte, zda zůstane zachovaná, dostane odpovídající novou adresu, nebo se obsah ruší bez náhrady. Zvlášť si označte stránky, na které vedou odkazy nebo které podle Search Console přivádějí návštěvníky.',
          'Google v dokumentaci k přesunu webu doporučuje mapovat staré adresy na relevantní nové stránky. Hromadné přesměrování nesouvisejících článků na úvodní stránku může vyhodnotit jako soft 404. Tabulka přesměrování proto patří do přípravy i do kontroly po spuštění.',
          'Předem určete, kdo ověří přesměrování, interní odkazy a dostupnost důležitých stránek. Přístupy k původnímu řešení ponechte dostupné, dokud není domluvený přesun dokončený a zkontrolovaný.',
        ],
        links: [{ href: 'https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes', label: 'Google: přesun webu se změnou URL' }],
      },
      {
        id: 'predani',
        title: 'Domluvte si, jak hotový web zkontrolujete',
        paragraphs: [
          'Nahraďte neurčité „web bude fungovat“ seznamem konkrétních kontrol. U formuláře kontrolujte doručení zprávy na správnou adresu i chování při chybně vyplněných polích. Kontrolní zprávu si označte, aby se nepletla se skutečnou poptávkou.',
        ],
        bullets: [
          'Na telefonu i počítači otevřeme menu, najdeme službu a dokončíme sjednanou poptávku nebo objednávku.',
          'Projdeme dohodnutý seznam starých URL a ověříme jejich cílové stránky; zkontrolujeme i neexistující adresu.',
          'Převezmeme přístupy pod vlastními účty a vyzkoušíme úpravu obsahu, kterou budeme dělat běžně.',
          'Sepíšeme nedodělky, termíny jejich dokončení, odpovědnou osobu a podmínky následné podpory.',
        ],
      },
      {
        id: 'zmeny',
        title: 'Co když se zadání během práce změní',
        paragraphs: [
          'Nový požadavek si nechte popsat s dopadem na cenu a termín a schvalte ho před realizací. Rozlišujte opravu chyby vůči domluvenému zadání a přidání nové funkce. U obou má být jasné, kdo rozhoduje a kdy bude hotovo.',
          'Před odesláním zadání si zkontrolujte, zda dodavatel pozná, co musí zvládnout první verze a co může počkat. Vyplněný vzor můžete poslat spolu s adresou současného webu a podklady, které už máte.',
        ],
        links: [{ href: '/kontakt', label: 'Probrat zadání webu s Linklady' }],
      },
    ],
    related: [{ href: '/blog/kolik-stoji-webove-stranky', label: 'Kolik stojí web a jeho provoz' }, { href: '/sluzby/tvorba-webu', label: 'Tvorba webů u Linklady' }],
  },
  {
    slug: 'analyza-klicovych-slov',
    title: 'Analýza klíčových slov: od dotazů ke stránkám',
    description: 'Jak převést analýzu klíčových slov do struktury webu a plánu obsahu. Konkrétní mapování služeb a článků na příkladu Linklady.',
    topic: 'SEO',
    date: '2026-10-16',
    updated: '2026-12-22',
    heroImage: '/blog/analyza-klicovych-slov.webp',
    heroAlt: "Vyhledávání v textu a klíč",
    intro: 'Zákazník často hledá službu jinými slovy, než používáte na webu vy. Analýza klíčových slov pomůže zjistit, na co se lidé ptají a které stránky jim mají odpovědět. Nestačí ale tabulka hledaných výrazů. Důležité je přiřadit témata ke konkrétním URL a rozhodnout, co na webu upravit, doplnit nebo zatím nechat být.',
    sections: [
      {
        id: 'priklad-z-praxe',
        title: 'Kam patří tři dotazy na autoškolu?',
        paragraphs: ['„Autoškola Bílina“ je dotaz na školu v konkrétním městě. Na hlavní stránce by měl zájemce najít místo výuky, nabídku kurzů a kontakt. „Autoškola Bílina cena“ ho vede k ceníku. Pro „kolik jízd má kurz B“ se hodí vysvětlení průběhu kurzu. Pokud to všechno přehledně pokrývá jedna stránka, klidně na ni odkažte z více řádků analýzy.'],
        links: [{href:'/projekty/autoskola-jana',label:'Jak si Autoškola Jana spravuje ceník a termíny'}],
      },
      {
        id: 'nabidka',
        title: 'Nejdřív nabídka, potom seznam dotazů',
        paragraphs: [
          'Sepište služby nebo produkty, které skutečně nabízíte, komu jsou určené a v jaké oblasti je dodáváte. Přidejte otázky z poptávek: co zákazníci chtějí vědět před objednávkou a které pojmy používají sami. Tím získáte výchozí témata pro sběr dotazů.',
          'Pro Linklady jsou takovým základem SEO a tvorba webových stránek. Téma AI dává smysl tam, kde souvisí s nabízenou automatizací nebo praktickou prací s webem. Zařazovat každou populární otázku o AI by rozšiřovalo obsah i do oblastí, které s nabídkou nesouvisejí.',
          'U existujícího webu přidejte dostupná data ze Search Console, seznam publikovaných stránek a jejich dosavadní účel. Dříve než zadáte nový článek, zjistěte, zda podobnou otázku neřeší některá stávající stránka.',
        ],
      },
      {
        id: 'sber',
        title: 'Získané dotazy potřebují roztřídit',
        paragraphs: [
          'SEO nástroj, například Marketing Miner, může doplnit související dotazy a údaje o jejich hledání. U exportu si zaznamenejte nástroj, zemi, jazyk a datum získání. Hledanost je podklad pro rozhodování. Sama neříká, kolik návštěvníků nebo objednávek získá váš web.',
          'Odstraňte duplicity a dotazy, které patří jinému významu slova nebo jiné službě. Podobné formulace seskupte podle potřeby návštěvníka. Pro „cenu webu“ a „kolik stojí webové stránky“ může stačit jedna dobře připravená stránka, pokud výsledky hledání ukazují stejný záměr.',
          'U nejdůležitějších témat prohlédněte aktuální výsledky vyhledávání. Zapište si, jestli převládají nabídky služeb, návody, srovnání nebo konkrétní produkty. Na otázku o ceně může odpovědět článek s rozpočtem; pro člověka hledajícího dodavatele potřebujete srozumitelnou nabídku služby.',
        ],
      },
      {
        id: 'mapovani',
        title: 'Modelové mapování témat na webu Linklady',
        paragraphs: [
          'Následující tabulka ukazuje modelové rozhodnutí nad skutečnými adresami Linklady. Není to výpis pozic ani důkaz výsledků. Každý řádek spojuje potřebu návštěvníka s hlavní stránkou, která ji má pokrýt. Související článek pak může návštěvníka přivést k nabídce služby.',
        ],
        table: {
          headers: ['Co návštěvník řeší', 'Hlavní stránka', 'Co má na stránce najít'],
          rows: [
            ['Hledá pomoc se SEO', '/sluzby/seo', 'Rozsah spolupráce, výstupy a kontakt'],
            ['Hledá dodavatele webu', '/sluzby/tvorba-webu', 'Nabídku tvorby webu a průběh zakázky'],
            ['Zjišťuje cenu nového webu', '/blog/kolik-stoji-webove-stranky', 'Ceny, rozsah nabídky a provozní náklady'],
            ['Chce rozumět SEO auditu', '/blog/co-obsahuje-seo-audit', 'Ukázky nálezů a použitelného výstupu'],
          ],
        },
        links: [{ href: '/sluzby/seo', label: 'SEO služby Linklady' }, { href: '/blog/co-obsahuje-seo-audit', label: 'Co obsahuje SEO audit' }],
      },
      {
        id: 'priority',
        title: 'Jak vybrat, co udělat první',
        paragraphs: [
          'U každého tématu posuďte vazbu na nabídku, stav současné stránky a náročnost doplnění. Chybějící popis hlavní služby může mít přednost před dalším obecným článkem. Naopak stránka, která už odpovídá na danou potřebu, může potřebovat jen doplnit chybějící informaci nebo odkaz.',
          'Modelový příklad: článek vysvětluje cenu webu, ale čtenář se z něj nedostane k nabídce tvorby. Do plánu zapište doplnění věcného odkazu a ověřte, že stránka služby vysvětluje další postup. Samostatný nový článek na mírně obměněnou otázku by stejný problém neřešil.',
          'Ke schválenému úkolu určete odpovědnou osobu a očekávaný výstup. „Zlepšit SEO“ nelze předat jako hotovou práci. „Doplnit na stránku služby rozsah auditu a ukázku doporučení“ už lze zkontrolovat.',
        ],
      },
      {
        id: 'vystup',
        title: 'Co má obsahovat předaná analýza',
        paragraphs: [
          'Při přebírání analýzy si nechte ukázat několik konkrétních rozhodnutí: proč téma patří na danou stránku, zda už ji web má a co se na ní má změnit. Tak ověříte, že se s tabulkou dá pracovat i po skončení konzultace.',
        ],
        bullets: [
          'Zdroj a datum dat, zvolený trh a poznámky k chybějícím údajům.',
          'Skupiny souvisejících dotazů s popisem potřeby návštěvníka.',
          'Přiřazení k existující nebo navržené URL, včetně rozhodnutí o překrývajících se stránkách.',
          'Pořadí úkolů, konkrétní doporučení a způsob následného vyhodnocení.',
        ],
      },
      {
        id: 'vyhodnoceni',
        title: 'Po úpravách sledujte jednotlivé stránky',
        paragraphs: [
          'Zapište datum a obsah provedené změny. V Search Console potom porovnávejte odpovídající období, dotazy a stránky. Při interpretaci počítejte se sezónností i s tím, že se výsledky vyhledávání mění. Samotná změna pozice neříká, zda přišly vhodné poptávky.',
          'Vedle výsledků vyhledávání proto sledujte i plnění domluveného obchodního cíle, například relevantní poptávky. Když téma přivádí čtenáře s jinou potřebou, vraťte se k jeho záměru a přiřazené stránce. Projděte vlastní nabídku a ke každé službě přiřaďte jednu hlavní URL.',
        ],
        links: [{ href: '/kontakt', label: 'Probrat analýzu pro váš web' }],
      },
    ],
    related: [{ href: '/sluzby/seo', label: 'SEO a analýza webu' }, { href: '/blog/jak-psat-texty-eeat-ai', label: 'Jak psát texty na web s AI podle E-E-A-T' }, { href: '/blog/co-obsahuje-seo-audit', label: 'Co obsahuje SEO audit' }],
  },
];
