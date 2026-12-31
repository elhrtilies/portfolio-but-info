import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, GitlabLogo } from "@phosphor-icons/react/ssr";
import { domains, projects } from "@/data/content";
import DomainIcon from "@/components/DomainIcon";
import Flow from "@/components/Flow";
import Gallery from "@/components/Gallery";
import Shot from "@/components/Shot";
import Todo from "@/components/Todo";
import { NumberedSection, Pill, RuledList, core, shell } from "@/components/ui";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const p = projects[index];
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const d = domains[p.domain];

  const sections: { title: string; body: React.ReactNode }[] = [
    { title: "Contexte", body: <div className="max-w-[65ch] space-y-3 leading-relaxed text-fg/85">{p.context.map((c) => <p key={c}>{c}</p>)}</div> },
    {
      title: p.contributions ? "Mes contributions" : "Ma part",
      body: (
        <>
          {p.role ? <p className="max-w-[65ch] leading-relaxed text-fg/85">{p.role}</p> : <Todo>ce que j&apos;ai fait moi-même dans l&apos;équipe</Todo>}
          {p.contributions && (
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {p.contributions.map((c) => (
                <li key={c.title} className="grid gap-2 py-6 md:grid-cols-[11rem_1fr] md:gap-6">
                  <h3 className="font-semibold tracking-tight text-[var(--c)]">{c.title}</h3>
                  <div>
                    <p className="max-w-[60ch] leading-relaxed text-fg/85">{c.text}</p>
                    <p className="mt-3 font-mono text-xs leading-relaxed text-muted">{c.tags.join(" · ")}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      ),
    },
    ...(p.features.length ? [{ title: p.contributions ? "Ce que nous avons réalisé en équipe" : "Ce que fait le projet", body: <RuledList items={p.features} /> }] : []),
    ...(p.tools ? [{
      title: "Technologies et outils",
      body: (
        <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {p.tools.map((t) => (
            <div key={t.group} className="border-t border-line pt-3">
              <dt className="font-mono text-xs text-muted">{t.group}</dt>
              <dd className="mt-2 leading-relaxed text-fg/85">{t.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      ),
    }] : []),
    { title: "Ce que j'ai appris", body: p.learnings.length ? <RuledList items={p.learnings} /> : <Todo>les apprentissages de ce projet</Todo> },
  ];

  return (
    <article style={{ "--c": d.color } as React.CSSProperties} className="relative">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[32rem] bg-[radial-gradient(44rem_22rem_at_15%_0%,color-mix(in_srgb,var(--c)_16%,transparent),transparent)]" />
      <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-28 sm:px-6 md:pt-36">
        <Link href="/#projets" className="group flex w-fit items-center gap-2 text-sm text-muted transition-colors hover:text-fg">
          <ArrowLeft size={16} className="transition-transform duration-200 ease-snappy group-hover:-translate-x-0.5" aria-hidden /> Tous les projets
        </Link>

        <header className="mt-10">
          <p className="flex items-center gap-2 font-mono text-xs text-[var(--c)]">
            <DomainIcon domain={p.domain} size={16} /> {d.label} · {p.meta}
          </p>
          <h1 className="mt-4 max-w-[18ch] text-5xl font-semibold leading-[0.95] tracking-tighter md:text-6xl">{p.title}</h1>
          <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-fg/75">{p.summary}</p>
        </header>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_17rem] lg:gap-14">
          <div className="grid min-w-0 gap-20">
            {p.images.length ? <Gallery images={p.images} /> : <Shot />}
            {(p.flow || p.architecture) && (
              <section aria-labelledby="architecture" className="reveal">
                <h2 id="architecture" className="font-mono text-xs font-normal text-muted">Architecture</h2>
                <div className="mt-4">{p.flow && <Flow flow={p.flow} />}</div>
                {p.architecture && <p className="mt-5 max-w-[65ch] leading-relaxed text-fg/85">{p.architecture}</p>}
              </section>
            )}
            {sections.map((s, i) => <NumberedSection key={s.title} n={i + 1} title={s.title}>{s.body}</NumberedSection>)}
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className={shell}>
              <div className={`p-5 text-sm ${core}`}>
              <dl className="space-y-6">
                <div>
                  <dt className="font-mono text-xs text-muted">Cadre</dt>
                  <dd className="mt-1.5">{p.meta}</dd>
                </div>
                {p.contributions && (
                  <div>
                    <dt className="font-mono text-xs text-muted">Mes contributions</dt>
                    <dd className="mt-1.5"><ul className="space-y-1">{p.contributions.map((c) => <li key={c.title}>{c.title}</li>)}</ul></dd>
                  </div>
                )}
                <div>
                  <dt className="font-mono text-xs text-muted">Stack</dt>
                  <dd className="mt-2.5 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => <span key={s} className="rounded-full px-2.5 py-1 font-mono text-xs text-fg/85 ring-1 ring-[var(--c)]/30">{s}</span>)}
                  </dd>
                </div>
              </dl>
                {p.links.length > 0 && (
                  <div className="mt-6 flex flex-col items-start gap-2 border-t border-line pt-5">
                    {p.links.map((l) => <Pill key={l.href} href={l.href} external domain icon={<GitlabLogo size={16} />}>{l.label}</Pill>)}
                  </div>
                )}
              </div>
            </div>
          </aside>
        </div>

        <nav aria-label="Autres projets" className="mt-28 grid gap-5 border-t border-line pt-12 sm:grid-cols-2">
          {[{ q: prev, label: "Projet précédent", end: false }, { q: next, label: "Projet suivant", end: true }].map(({ q, label, end }) => {
            const img = q.images[0];
            return (
              <Link key={label} href={`/projets/${q.slug}/`} style={{ "--c": domains[q.domain].color } as React.CSSProperties}
                className={`group block transition-transform duration-150 ease-snappy active:scale-[0.99] ${shell}`}>
                <span className={`flex items-center gap-4 p-3 ${core} ${end ? "sm:flex-row-reverse sm:text-right" : ""}`}>
                  <span aria-hidden className="relative grid aspect-[4/3] w-24 shrink-0 place-items-center overflow-hidden rounded-xl bg-black/30 text-[var(--c)]">
                    {img
                      ? <Image src={img.src} alt={img.alt} fill sizes="96px" className="object-cover object-top transition-transform duration-300 ease-snappy group-hover:scale-[1.05]" />
                      : <DomainIcon domain={q.domain} size={28} />}
                  </span>
                  <span className="min-w-0">
                    <span className={`flex items-center gap-2 font-mono text-xs text-muted ${end ? "sm:justify-end" : ""}`}>
                      {!end && <ArrowLeft size={14} aria-hidden className="transition-transform duration-200 ease-snappy group-hover:-translate-x-0.5" />}
                      {label}
                      {end && <ArrowRight size={14} aria-hidden className="transition-transform duration-200 ease-snappy group-hover:translate-x-0.5" />}
                    </span>
                    <span className="mt-1.5 block font-display text-lg font-semibold tracking-tight transition-colors group-hover:text-[var(--c)]">{q.title}</span>
                  </span>
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </article>
  );
}
