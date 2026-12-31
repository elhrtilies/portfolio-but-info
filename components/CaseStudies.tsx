import Link from "next/link";
import Image from "next/image";
import { ArrowRight, GitlabLogo } from "@phosphor-icons/react/ssr";
import { domains, projects } from "@/data/content";
import Flow from "./Flow";
import PointerArea from "./PointerArea";
import { domainVars } from "./ui";

// One wide row per project, alternating sides. cover = real screenshot placed in a generated scene, else the plain screenshot.
export default function CaseStudies() {
  return (
    <ul className="mt-12 grid gap-20 lg:gap-28">
      {projects.slice(0, 4).map((p, i) => {
        const flip = i % 2 === 1;
        const img = p.cover ? { src: p.cover, alt: `${p.images[0].alt}, sur un ordinateur portable` } : p.images[0];
        return (
          <li key={p.slug} style={domainVars(p.domain)}>
            <article>
              <PointerArea className="group relative grid items-center gap-7 has-[.card-link:focus-visible]:outline-3 has-[.card-link:focus-visible]:outline-offset-8 has-[.card-link:focus-visible]:outline-accent lg:grid-cols-12 lg:gap-14">
              {/* clip, not hidden: a hidden box would become the scroller measured by view() in .rise */}
              <div className={`relative aspect-[16/10] overflow-clip bg-[var(--band)] lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
                {img && (
                  <span className="rise absolute inset-0"><span className="drift absolute inset-0">
                    <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover object-left-top" />
                  </span></span>
                )}
              </div>
              <div className="lg:col-span-5">
                <p className="font-semibold text-[var(--c)]">{domains[p.domain].label} · {p.meta}</p>
                <h3 className="mt-2 text-3xl md:text-4xl">
                  {/* Stretched link: the whole row opens the case study, other links stay clickable above it */}
                  <Link href={`/projets/${p.slug}/`} className="card-link after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">{p.title}</Link>
                </h3>
                <p className="mt-4 max-w-[48ch] text-lg leading-relaxed">{p.problem}</p>
                {p.mine && <p className="mt-4 max-w-[52ch] leading-relaxed"><strong className="font-semibold">Ma part :</strong> {p.mine[0].toLowerCase() + p.mine.slice(1)}</p>}
                {p.flow && <div className="mt-6 border-t border-line pt-5"><Flow flow={p.flow} compact /></div>}
                <p className="mt-3 leading-relaxed text-muted">{p.stack.slice(0, 6).join(", ")}</p>
                <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
                  <span className="inline-flex items-center gap-2 font-semibold text-accent decoration-2 underline-offset-4 group-hover:underline">
                    Voir l&apos;étude de cas <ArrowRight size={18} weight="bold" aria-hidden />
                  </span>
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="relative z-10 inline-flex items-center gap-1.5 py-1 underline-offset-4 hover:underline">
                      <GitlabLogo size={18} aria-hidden /> Code sur GitLab
                    </a>
                  ))}
                </div>
              </div>
              </PointerArea>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
