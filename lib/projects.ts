export type Project = {
  slug: string;
  art: string;
  name: string;
  category: "apps" | "content" | "other";
  tag: string;
  heading: string;
  description: string;
  url: string;
  paragraphs: string[];
  serviceContext?: { before: string; href: string; label: string; after: string };
  features: string[];
  screenshot?: { src: string; alt: string; caption: string; href: string };
  source: string;
  pending?: boolean;
};
export const projects: Project[] = [
  {
    slug: "flyqueens",
    serviceContext: { before: "Propojení externích dat s vlastním rozhraním může být součástí ", href: "/sluzby/webove-aplikace", label: "vývoje webové aplikace", after: ". Pro konkrétní projekt nejdřív ověřím zdroje a potřebné funkce." },
    art: "fly",
    name: "FlyQueens.cz",
    category: "apps",
    tag: "LETECTVÍ / DATA",
    heading: "Sledování letů.",
    description: "Aplikace pro sledování letů a práci s leteckými daty.",
    url: "https://www.flyqueens.cz/",
    paragraphs: [
      "FlyQueens zobrazuje letecká data a umožňuje sledovat lety.",
      "Aplikace čerpá data z externího zdroje a zobrazuje je v reálném čase. Napojení popisuji na stránce Webová aplikace na míru.",
    ],
    features: [
      "Sledování letů",
      "Externí zdroj dat",
      "Zobrazení leteckých informací",
    ],
    source: "/webova-aplikace",
  },
  {
    slug: "spacelady",
    serviceContext: { before: "Podobné propojení dat a interaktivních funkcí řeším při ", href: "/sluzby/webove-aplikace", label: "návrhu a vývoji webových aplikací", after: "." },
    art: "space",
    name: "SpaceLady.cz",
    category: "apps",
    tag: "ASTRONOMIE / INTERAKTIVNÍ NÁSTROJE",
    heading: "Co je dnes na obloze.",
    description: "Průvodce oblohou, fázemi Měsíce a vesmírnými misemi.",
    url: "https://spacelady.cz/",
    paragraphs: [
      "SpaceLady jsem vytvořila pod značkou LinkLady jako českého průvodce vesmírem. Projekt přibližuje noční oblohu lidem, kteří chtějí zjistit, kdy a kam se podívat, bez nutnosti orientovat se v odborných přehledech.",
      "Návštěvník si v nástroji Obloha dnes vybere místo a datum. Dostane vypočtenou fázi Měsíce, časy východů a západů Slunce i Měsíce a přehled poloh planet. Předpověď oblačnosti se zobrazuje zvlášť pro nejbližší hodiny, nezávisle na zvoleném datu výpočtu.",
      "Web rozlišuje výpočty od skutečných podmínek pozorování a uvádí jejich omezení. Počasí, okolní terén a překážky mohou výhled změnit. Vedle přehledu oblohy nabízí také informace o Měsíci, ISS a startech raket.",
    ],
    features: [
      "Výběr místa a data pro výpočet oblohy",
      "Fáze a osvětlení Měsíce, východy a západy",
      "Směr a výška planet ve zvoleném čase přehledu",
      "Předpověď oblačnosti oddělená od astronomického výpočtu",
      "Přehledy ISS a vesmírných misí",
    ],
    screenshot: {
      src: "/projects/spacelady-obloha-2026-10-22.webp",
      alt: "Rozhraní SpaceLady s výběrem místa a data, vypočtenou fází Měsíce a časy východů a západů pro Bílinu.",
      caption: "Skutečné rozhraní nástroje Obloha dnes, zachycené 22. 10. 2026. Údaje na snímku odpovídají okamžiku pořízení.",
      href: "https://spacelady.cz/obloha-dnes",
    },
    source: "https://spacelady.cz/",
  },
  {
    slug: "attersee",
    serviceContext: { before: "Pokud chcete sami publikovat články a rozvíjet podobně strukturovaný obsah, prohlédněte si nabídku ", href: "/sluzby/tvorba-webu-wordpress", label: "tvorby webových stránek ve WordPressu", after: "." },
    art: "attersee",
    name: "Attersee.cz",
    category: "content",
    tag: "RAKOUSKO / CESTOVÁNÍ",
    heading: "Mezi horami a jezery.",
    description: "Obsahový průvodce rakouskými jezery a výlety do Alp.",
    url: "https://attersee.cz/",
    paragraphs: [
      "Attersee.cz je cestovatelský web o rakouských jezerech a jejich okolí. Vedle Attersee na něm najdete i další místa v Rakousku.",
      "Čtenáři na něm najdou tipy na výlety, turistiku a ubytování. Obsah propojuje konkrétní destinace s praktickými informacemi pro cestu.",
    ],
    features: ["Průvodci jezery", "Tipy na výlety", "Informace o ubytování"],
    source: "https://attersee.cz/",
  },
  {
    slug: "ithaka",
    art: "ithaka",
    name: "Ithaka.cz",
    category: "content",
    tag: "ŘECKO / CESTOVATELSKÝ MAGAZÍN",
    heading: "Příběhy Řecka.",
    description: "Řecké ostrovy, cestování a příběhy míst.",
    url: "https://ithaka.cz/",
    paragraphs: [
      "Ithaka.cz se věnuje cestování po Řecku a jeho ostrovech. Spojuje inspiraci pro další cestu s průvodci jednotlivými místy.",
      "Magazín nabízí tematické články pro čtenáře, kteří chtějí poznat řecké destinace před odjezdem.",
    ],
    features: ["Řecké ostrovy", "Průvodci destinacemi", "Cestovatelský obsah"],
    source: "https://ithaka.cz/",
  },
  {
    slug: "tripradar",
    art: "tripradar",
    name: "Tripradar.cz",
    category: "content",
    tag: "EVROPA / CESTOVATELSKÝ OBSAH",
    heading: "Výlety po Evropě.",
    description: "Tipy na evropské destinace, města a výlety.",
    url: "https://tripradar.cz/",
    paragraphs: [
      "Tripradar.cz je cestovatelský magazín zaměřený na evropské destinace. Nabízí inspiraci pro výlety a poznávání měst.",
      "Články pomáhají čtenářům prozkoumat místa a připravit si vlastní cestu.",
    ],
    features: [
      "Evropské destinace",
      "Města a výlety",
      "Cestovatelská inspirace",
    ],
    source: "https://tripradar.cz/",
  },
  {
    slug: "bilinsko",
    art: "bilinsko",
    name: "Bílinsko.cz",
    category: "content",
    tag: "REGION / MÍSTA A VÝLETY",
    heading: "Výlety po Bílinsku.",
    description: "Výlety a tipy z Bíliny a jejího okolí.",
    url: "https://bilinsko.cz/",
    paragraphs: [
      "Bílinsko.cz přibližuje místa v okolí Bíliny. Regionální obsah nabízí tipy pro místní i návštěvníky.",
      "Články se věnují výletům a poznávání okolí Bíliny.",
    ],
    features: ["Bílina a okolí", "Regionální obsah", "Tipy na výlety"],
    source: "https://bilinsko.cz/",
  },
  {
    slug: "csz-novosedlice",
    art: "csz",
    name: "ČSZ Novosedlice",
    category: "other",
    tag: "SPOLKOVÝ WEB",
    heading: "Web ČSZ Novosedlice.",
    description: "Web Českého svazu žen v Novosedlicích.",
    url: "https://csznovosedlice.cz/",
    paragraphs: [
      "Na nový web jsem přenesla texty i fotografie. Členky spolku si samy upravují kontakty a doplňují fotogalerii z akcí.",
    ],
    features: ["Fotogalerie akcí","Správa kontaktů"],
    screenshot:{src:"/showcase/csznovosedlice.cz.webp",alt:"Web Českého svazu žen",caption:"ČSZ Novosedlice",href:"https://csznovosedlice.cz/"},
    source: "https://csznovosedlice.cz/",

  },
  {
    slug: "vse-pro-mineraly",
    art: "mineraly",
    name: "Vše pro minerály",
    category: "other",
    tag: "E-SHOP / SBĚRATELSTVÍ",
    heading: "Svět minerálů.",
    description: "E-shop s vybavením pro sběratele minerálů.",
    url: "https://vsepromineraly.cz/",
    paragraphs: [
      "Vše pro minerály je e-shop s krabičkami, vitrínami a podstavci pro sběratele minerálů.",
      "Projekt najdete také mezi ukázkami na stránce Webová aplikace na míru.",
    ],
    features: ["Krabičky", "Vitríny", "Podstavce pro minerály"],
    source: "/webova-aplikace",
  },
  {
    slug: "autoskola-jana",
    serviceContext: { before: "Pokud potřebujete podobně představit své služby, podívejte se, co zahrnuje ", href: "/sluzby/tvorba-webu", label: "tvorba firemního webu", after: "." },
    art: "jana",
    name: "Autoškola Jana",
    category: "other",
    tag: "LOKÁLNÍ FIREMNÍ WEB",
    heading: "Autoškola v Bílině.",
    description: "Web autoškoly v Bílině s ceníkem, kurzy a aktualitami.",
    url: "https://autoskolajana.cz/",
    paragraphs: [
      "Web Autoškoly Jana představuje nabídku výuky řízení v Bílině. Návštěvníci na něm najdou ceník, informace o kurzech a aktuality.",
      "V popisu realizace na Linklady uvádím Next.js s databází. Autoškola může obsah spravovat bez přepisování kódu.",
    ],
    features: [
      "Ceník a nabídka kurzů",
      "Aktuality",
      "Samostatná správa obsahu",
    ],
    source: "/webova-aplikace",
  },
{"slug": "traseto", "name": "Traseto", "art": "truck", "tag": "DOPRAVA", "category": "apps", "heading": "Doklady k přepravě přímo z telefonu.", "description": "Doklady k přepravě přímo z telefonu.", "url": "https://traseto.cz/", "paragraphs": ["Řidič po předání nákladu vyfotí doklady telefonem. V kanceláři hned vidí, kde doklady chybí a které přepravy už můžou fakturovat."], "features": ["Přehled přeprav", "Kontrola dokladů"], "source": "https://traseto.cz/", "screenshot": {"src": "/showcase/traseto.cz.webp", "alt": "Traseto s přehledem přeprav a stavem dokladů", "caption": "Traseto", "href": "https://traseto.cz/"}},
{"slug": "autoschool", "name": "Autoschool", "art": "auto", "tag": "VÝUKA", "category": "apps", "heading": "Příprava na řidičák.", "description": "Příprava na řidičák.", "url": "https://autoschool.cz/", "paragraphs": ["Kdo má na křižovatce přednost? Vyzkoušejte si otázky k řidičáku, přečtěte si vysvětlení a najděte autoškolu poblíž."], "features": ["Cvičné otázky", "Mapa autoškol"], "source": "https://autoschool.cz/", "screenshot": {"src": "/showcase/autoschool.cz.webp", "alt": "Autoschool s ukázkovou otázkou o přednosti na křižovatce", "caption": "Autoschool", "href": "https://autoschool.cz/"}},
{"slug": "yes", "name": "Yes.cz", "art": "yes", "tag": "AUKČNÍ SYSTÉM", "category": "other", "heading": "Od výběru produktů po termín dodání.", "description": "Od výběru produktů po termín dodání.", "url": "https://yes.cz/", "paragraphs": ["Pro Yes.cz jsem vytvořila aukční systém. V jeho českém i anglickém formuláři zákazník zadá více produktů, množství a termín dodání."], "features": ["Více položek v jedné poptávce", "Česká a anglická verze"], "source": "/webova-aplikace", "screenshot": {"src": "/showcase/yes-rfq-formular.webp", "alt": "Zadání poptávky v aukčním systému Yes.cz", "caption": "Yes.cz", "href": "https://yes.cz/"}},
];
export const categories = [
  { id: "all", label: "Všechny" },
  { id: "apps", label: "Aplikace & data" },
  { id: "content", label: "Obsahové weby" },
  { id: "other", label: "Další realizace" },
] as const;
