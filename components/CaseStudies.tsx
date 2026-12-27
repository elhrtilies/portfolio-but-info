import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, GitlabLogo } from "@phosphor-icons/react/ssr";
import { domains, projects } from "@/data/content";
import Flow from "./Flow";
import { core, shell } from "./ui";

// Asymmetric bento: lead case big on the left, two stacked on the right, the last one as a wide row.
const layout = ["lg:col-span-7 lg:row-span-2", "lg:col-span-5", "lg:col-span-5", "lg:col-span-12"];

export default function CaseStudies() {
  return (
    <ul className="reveal-stagger mt-12 grid gap-5 lg:grid-cols-12">
      {projects.slice(0, 4).map((p, i) => {
        const wide = i === 3;
        return (
          <li key={p.slug} className={`${layout[i]} ${shell} has-[.card-link:focus-visible]:ring-2 has-[.card-link:focus-visible]:ring-accent`} style={{ "--c": domains[p.domain].color } as React.CSSProperties}>
            <article className={`group relative flex h-full flex-col overflow-hidden ${core} ${wide ? "lg:flex-row" : ""}`}>
              <div className={`relative overflow-hidden bg-black/30 ${wide ? "aspect-video lg:aspect-auto lg:w-1/2" : i === 0 ? "aspect-video lg:aspect-[16/10]" : "aspect-video"}`}>
                {p.images[0] && (
                  <Image src={p.images[0].src} alt={p.images[0].alt} fill sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-300 ease-snappy group-hover:scale-[1.03]" />
                )}
              </div>
              <div className={`flex flex-1 flex-col p-5 sm:p-6 ${wide ? "lg:p-8" : ""}`}>
                <p className="font-mono text-xs text-[var(--c)]">{domains[p.domain].label} · {p.meta}</p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">
                  {/* Stretched link: the whole card opens the case study, other links stay clickable above it */}
                  <Link href={`/projets/${p.slug}/`} className="card-link relative after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
                    <span className="bg-[linear-gradient(var(--c),var(--c))] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 ease-snappy group-hover:bg-[length:100%_1px]">{p.title}</span>
                  </Link>
                </h3>
                <dl className={`mt-4 grid gap-3 text-sm leading-relaxed sm:mt-5 sm:gap-4 ${wide ? "lg:grid-cols-2" : ""}`}>
                  <div><dt className="text-muted">Problème</dt><dd className="mt-1 text-fg/85">{p.problem}</dd></div>
                  <div>
                    <dt className="text-muted">Architecture</dt>
                    {/* On mobile the flow line stands in for the paragraph, to keep cards short. */}
                    <dd className="mt-1.5">{p.flow && <Flow flow={p.flow} compact />}</dd>
                    <dd className={`mt-2 text-fg/85 ${p.flow ? "hidden sm:block" : ""}`}>{p.architecture}</dd>
                  </div>
                </dl>
                <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-fg/60" aria-label="Stack">
                  {p.stack.slice(0, 6).map((s) => <li key={s}>{s}</li>)}
                </ul>
                <div className="mt-auto flex items-center gap-4 pt-6 text-sm">
                  <span className="inline-flex items-center gap-2 text-fg/80">
                    Étude de cas
                    <span className="grid size-8 place-items-center rounded-full bg-white/5 transition-transform duration-200 ease-snappy group-hover:-translate-y-px group-hover:translate-x-0.5 group-hover:bg-[var(--c)] group-hover:text-bg">
                      <ArrowUpRight size={14} />
                    </span>
                  </span>
                  {p.links.map((l) => (
                    <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="relative z-10 inline-flex items-center gap-1.5 text-muted transition-colors hover:text-fg">
                      <GitlabLogo size={16} /> Code sur GitLab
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
