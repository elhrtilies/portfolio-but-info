import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, GitlabLogo } from "@phosphor-icons/react/ssr";
import { domains, projects } from "@/data/content";
import Flow from "./Flow";

// One wide row per project. The screenshot sits on a stage tinted with the domain color and runs off its outer edge.
export default function CaseStudies() {
  return (
    <ul className="mt-14 grid gap-20 md:mt-16 lg:gap-28">
      {projects.slice(0, 4).map((p, i) => {
        const flip = i % 2 === 1;
        const img = p.images[0];
        return (
          <li key={p.slug} className="reveal" style={{ "--c": domains[p.domain].color } as React.CSSProperties}>
            <article className="group relative grid items-center gap-7 rounded-3xl has-[.card-link:focus-visible]:outline-2 has-[.card-link:focus-visible]:outline-offset-8 has-[.card-link:focus-visible]:outline-accent lg:grid-cols-12 lg:gap-14">
              <div className={`overflow-hidden rounded-3xl bg-[color-mix(in_oklab,var(--c)_20%,var(--color-surface))] pt-6 sm:pt-10 lg:col-span-7 lg:pt-14 ${flip ? "pr-6 sm:pr-10 lg:order-2 lg:pr-14" : "pl-6 sm:pl-10 lg:pl-14"}`}>
                {img && (
                  <div className={`relative aspect-[16/10] overflow-hidden shadow-[0_24px_60px_-12px_rgb(0_0_0/0.6)] transition-transform duration-500 ease-snappy group-hover:-translate-y-1.5 motion-reduce:transform-none ${flip ? "rounded-tr-xl" : "rounded-tl-xl"}`}>
                    <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover object-left-top" />
                  </div>
                )}
              </div>
              <div className="lg:col-span-5">
                <p className="font-mono text-xs text-[var(--c)]">{domains[p.domain].label} · {p.meta}</p>
                <h3 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
                  {/* Stretched link: the whole row opens the case study, other links stay clickable above it */}
                  <Link href={`/projets/${p.slug}/`} className="card-link after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">{p.title}</Link>
                </h3>
                <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-fg/80">{p.problem}</p>
                {p.flow && <div className="mt-6 border-t border-line pt-5"><Flow flow={p.flow} compact /></div>}
                <p className="mt-4 text-sm leading-relaxed text-muted">{p.stack.slice(0, 6).join(", ")}</p>
                <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
                  <span className="inline-flex items-center gap-2 font-medium">
                    Voir l&apos;étude de cas
                    <span className="grid size-8 place-items-center rounded-full bg-white/10 transition duration-200 ease-snappy group-hover:bg-[var(--c)] group-hover:text-bg">
                      <ArrowUpRight size={14} aria-hidden />
                    </span>
                  </span>
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="relative z-10 inline-flex items-center gap-1.5 text-muted transition-colors hover:text-fg">
                      <GitlabLogo size={16} aria-hidden /> Code sur GitLab
                    </a>
                  ))}
                </div>
              </div>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
