const { createElement } = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const icons = require("lucide-react");
const sharp = require("sharp");
const covers = {
  "seo-optimalizace-webu": "ChartNoAxesCombined Search",
  "claude-opus-5-6": "CodeXml FileCheck2",
  "claude-sonnet-5-6": "Scale Coins",
  "claude-3d-builds": "Box Ruler",
  "jak-psat-texty-eeat-ai": "FilePenLine BadgeCheck",
  "gemini-helium": "Gauge Coins",
  "search-console-ai-overviews-kliky-api": "ChartColumn MousePointerClick",
  "gemini-titanium": "ShieldCheck KeyRound",
  "nano-banana-3": "Image Crop",
  "canva-cora": "Layers Paintbrush",
  "jak-ziskat-recenze-na-google": "MessageSquareText Star",
  "lokalni-seo": "Map MapPin",
  "kolik-stoji-webove-stranky": "Calculator Wallet",
  "automaticky-strih-videa": "Film Scissors",
  "automaticka-sprava-socialnich-siti": "CalendarDays Send",
  "reporting-a-dashboard": "ChartPie ChartLine",
  "zadani-webu": "ClipboardList Pencil",
  "analyza-klicovych-slov": "TextSearch KeyRound",
  "co-obsahuje-seo-audit": "ListChecks Search",
  "ai-agent": "Bot MessageCircle",
  automatizace: "Workflow Clock3",
  "barterova-spoluprace": "Handshake Package",
  "jak-ziskat-zpetne-odkazy": "Link2 Plus",
  "typy-zpetnych-odkazu": "GitFork Link",
  "linkbuilding-outreach": "Mail Link2",
  "jak-vytvorit-webovou-aplikaci": "PanelsTopLeft CodeXml",
  vibecoding: "Terminal MessageSquareCode",
  "prodej-firmy-strategicky-krok": "Building2 Handshake",
};
const ink = "#191918",
  paper = "#f8f7f2",
  red = "#ff502b";
function icon(name, x, y, width, color) {
  return renderToStaticMarkup(
    createElement(icons[name], { x, y, size: width, color, strokeWidth: 1.55 }),
  );
}
async function render([slug, pair], i) {
  const [a, b] = pair.split(" ");
  const dark = i % 3 === 0,
    rot = [-9, 6, -5, 9][i % 4];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
 <defs><pattern id="dots" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><circle cx="4" cy="4" r="2.4" fill="${dark ? paper : ink}"/></pattern></defs>
 <rect width="1200" height="630" fill="${dark ? ink : paper}"/>
 <circle cx="665" cy="313" r="271" fill="${red}"/>
 <circle cx="440" cy="330" r="229" fill="url(#dots)"/>
 <g stroke="${ink}" stroke-width="8" stroke-linejoin="round" transform="rotate(${rot} 555 310)">
 <rect x="361" y="146" width="424" height="372" fill="${ink}"/>
 <rect x="341" y="126" width="424" height="372" fill="${paper}"/>
 <path d="M341 183H765M369 154h9m15 0h9m15 0h9M679 154h58"/>
 ${icon(a, 420, 211, 255, ink)}</g>
 <g transform="rotate(${-rot * 1.7} 799 399)">
 <circle cx="809" cy="411" r="124" fill="${ink}"/>
 <circle cx="799" cy="399" r="123" fill="${paper}" stroke="${ink}" stroke-width="10"/>
 ${icon(b, 724, 324, 150, red)}</g>
 <path d="M935 129v96m-48-48h96m-82-34 68 68m0-68-68 68" stroke="${dark ? paper : ink}" stroke-width="10"/></svg>`;
  await sharp(Buffer.from(svg))
    .webp({ quality: 90 })
    .toFile("public/blog/" + slug + ".webp");
}
Promise.all(Object.entries(covers).map(render));
