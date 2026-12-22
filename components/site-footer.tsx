import Link from "next/link";
import { AnalyticsSettings } from "./analytics-consent";
export default function SiteFooter() {
  return (
    <>
      <div className="ll">
        <footer>
          <a href="#">Nahoru ↑</a>
          <Link href="/kontakt">
            Napsat mi
            <svg
              className="mail"
              viewBox="0 0 100 90"
              fill="none"
              stroke="currentColor"
              strokeWidth="5"
              strokeLinejoin="round"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path className="lid" d="M7 25L50 57L93 25Z" fill="#ff532e" />
              <g className="letter">
                <rect x="17" y="30" width="66" height="43" fill="#f8f7f2" />
                <path strokeWidth="3" d="M28 42H69M28 50H55" />
              </g>
              <path d="M7 25L50 57L93 25V80H7Z" fill="#ff532e" />
              <path d="M8 79L39 49M92 79L61 49" />
            </svg>
          </Link>
        </footer>
      </div>
      <footer className="cf-footer">
        <div className="cf-wrap">
          <div className="cf-footer-grid">
            <div>
              <Link href="/" className="cf-brand">
                linklady<span>.</span>
              </Link>
              <p>SEO · Weby · AI & automatizace</p>
              <a href="mailto:zimmermannovap@gmail.com">
                zimmermannovap@gmail.com
              </a>
            </div>
            <nav aria-label="Odkazy v patičce">
              <Link href="/sluzby">Služby</Link>
              <Link href="/projekty">Moje práce</Link>
              <Link href="/o-mne">O mně</Link>
              <Link href="/blog">Blog</Link>
              <Link href="/kontakt">Kontakt</Link>
              <Link href="/ebook">E-book</Link>
              <Link href="/soukromi">Soukromí a údaje</Link>
              <AnalyticsSettings />
            </nav>
            <nav aria-label="Specializace">
              <Link href="/seo-konzultant-usti-nad-labem">
                SEO Ústí nad Labem
              </Link>
              <Link href="/tvorba-webu-bilina">Tvorba webu Bílina</Link>
              <Link href="/webova-aplikace">Webové aplikace</Link>
              <Link href="/ai-agent">AI agenti</Link>
              <Link href="/automatizace">Automatizace</Link>
              <Link href="/vibecoding">Vibecoding</Link>
            </nav>
          </div>
          <div className="cf-footer-bottom">
            <span>
              © {new Date().getFullYear()} Pavla Zimmermannová · IČO 04352041
            </span>
            <a
              href="https://www.linkedin.com/in/pavla-zimmermannov%C3%A1-750112ab/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
