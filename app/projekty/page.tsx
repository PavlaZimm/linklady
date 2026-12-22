import JsonLd from '@/components/json-ld'
import {pageGraph} from '@/lib/site-schema'
import {projects} from '@/lib/projects'
import Navigation from "@/components/navigation";
import SiteFooter from "@/components/site-footer";
import ProjectFilter from "@/components/project-filter";
import { pageMetadata } from "@/lib/creative-metadata";
export const metadata = pageMetadata(
  "/projekty",
  "Moje práce: weby, aplikace a obsah",
  "Dvanáct projektů z oblasti webových aplikací, cestovatelského obsahu a firemních webů. Prohlédněte si portfolio Linklady.",
);
export default function Portfolio() {
  return (
    <>
      <Navigation />
      <main id="main-content"><JsonLd data={pageGraph("/projekty","Projekty",projects.filter(p=>!p.pending).map(p=>({href:"/projekty/"+p.slug,title:p.name})))}/>
        <header className="cf-page-hero">
          <div className="cf-wrap">
            <p className="cf-eyebrow">MOJE PRÁCE</p>
            <h1>
              Weby a aplikace
              <br />
              <em>z mé dílny.</em>
            </h1>
            <p>
              Od leteckých dat přes vesmír až po regionální weby a cestovatelské
              magazíny.
            </p>
          </div>
        </header>
        <section className="cf-section cf-wrap" aria-label="Portfolio projektů">
          <p className="cf-art-note">
            U vybraných projektů najdete snímky webů, u ostatních doprovodné ilustrace.
          </p>
          <ProjectFilter />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
