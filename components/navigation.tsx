import Link from "next/link";
export default function Navigation() {
  return (
    <div className="ll">
      <a className="cf-skip" href="#main-content">
        Přeskočit na obsah
      </a>
      <header>
        <div className="identity">
          <Link className="logo" href="/">
            linklady<span>.</span>
          </Link>
          <em>
            Pavla
            <br />
            Zimmermannová
          </em>
        </div>
        <nav>
          <Link href="/projekty">Projekty</Link>
          <Link href="/#sluzby">Služby a ceny</Link>
          <Link href="/o-mne">O mně</Link>
          <Link href="/blog">Blog</Link>
        </nav>
        <Link href="/kontakt">Napsat mi</Link>
      </header>
    </div>
  );
}
