import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, GitlabLogo } from "@phosphor-icons/react/ssr";
import { domains, projects } from "@/data/content";
import DomainIcon from "@/components/DomainIcon";
import Flow from "@/components/Flow";
import Gallery from "@/components/Gallery";
import Todo from "@/components/Todo";
import { Button, RuledList, Section, container, domainVars, frame } from "@/components/ui";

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
    { title: "Contexte", body: <div className="max-w-[65ch] space-y-3 leading-relaxed">{p.context.map((c) => <p key={c}>{c}</p>)}</div> },
    {
      title: p.contributions ? "Mes contributions" : "Mon rôle",
      body: (
        <>
          {p.role ? <p className="max-w-[65ch] leading-relaxed">{p.role}</p> : <Todo>ce que j&apos;ai fait moi-même dans l&apos;équipe</Todo>}
          {p.contributions && (
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {p.contributions.map((c) => (
                <li key={c.title} className="grid gap-2 py-6 md:grid-cols-[11rem_1fr] md:gap-6">
                  <h3 className="text-lg text-[var(--c)]">{c.title}</h3>
                  <div>
                    <p className="max-w-[60ch] leading-relaxed">{c.text}</p>
                    <p className="mt-2 leading-relaxed text-muted">{c.tags.join(" · ")}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </>
      ),
    },
    ...(p.features.length ? [{ title: p.contributions ? "Travail collectif" : "Réalisation", body: <RuledList items={p.features} /> }] : []),
    ...(p.tools ? [{
      title: "Technologies et outils",
      body: (
        <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {p.tools.map((t) => (
            <div key={t.group} className="border-t-2 border-[var(--c)] pt-3">
              <dt className="font-semibold">{t.group}</dt>
              <dd className="mt-2 leading-relaxed">{t.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      ),
    }] : []),
    { title: "Ce que j'ai appris", body: p.learnings.length ? <RuledList items={p.learnings} /> : <Todo>les apprentissages de ce projet</Todo> },
  ];

  return (
    <article style={domainVars(p.domain)}>
      <header className="bg-[var(--band)] text-[var(--on)]">
        <div className={`pb-12 pt-8 md:pb-14 ${container}`}>
          <Link href="/#projets" className="inline-flex items-center gap-2 py-1 font-medium underline-offset-4 hover:underline">
            <ArrowLeft size={18} aria-hidden /> Tous les projets
          </Link>
          <h1 className="mt-8 max-w-[22ch] text-4xl leading-tight md:text-6xl md:leading-none">{p.title}</h1>
          <p className="mt-5 max-w-[60ch] text-lg leading-relaxed md:text-xl">{p.summary}</p>
          <p className="mt-6 flex items-center gap-2 font-semibold"><DomainIcon domain={p.domain} size={20} /> {d.label}</p>
        </div>
      </header>

      <div className={`py-14 md:py-20 ${container}`}>
        <div className="grid gap-12 lg:grid-cols-[1fr_18rem] lg:gap-16">
          <div className="grid min-w-0 gap-20">
            {p.images.length ? <Gallery images={p.images} /> : <Todo>capture d&apos;écran à ajouter</Todo>}
            {(p.flow || p.architecture) && (
              <Section title="Architecture">
                {p.flow && <Flow flow={p.flow} />}
                {p.architecture && <p className="mt-5 max-w-[65ch] leading-relaxed">{p.architecture}</p>}
              </Section>
            )}
            {sections.map((s) => <Section key={s.title} title={s.title}>{s.body}</Section>)}
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <dl className="space-y-6 border-t-4 border-[var(--c)] pt-5">
              <div><dt className="font-semibold">Cadre</dt><dd className="mt-1">{p.meta}</dd></div>
              {p.contributions && (
                <div>
                  <dt className="font-semibold">Mes contributions</dt>
                  <dd className="mt-1"><ul className="space-y-1">{p.contributions.map((c) => <li key={c.title}>{c.title}</li>)}</ul></dd>
                </div>
              )}
              <div><dt className="font-semibold">Stack</dt><dd className="mt-1 leading-relaxed">{p.stack.join(", ")}</dd></div>
            </dl>
            {p.links.length > 0 && (
              <div className="mt-7 flex flex-col items-start gap-3">
                {p.links.map((l) => <Button key={l.href} href={l.href} external tone="sea" icon={<GitlabLogo size={20} aria-hidden />}>{l.label}</Button>)}
              </div>
            )}
          </aside>
        </div>

        <nav aria-label="Autres projets" className="mt-24 grid gap-5 border-t border-line pt-12 sm:grid-cols-2">
          {[{ q: prev, label: "Projet précédent", end: false }, { q: next, label: "Projet suivant", end: true }].map(({ q, label, end }) => {
            const img = q.images[0];
            return (
              <Link key={label} href={`/projets/${q.slug}/`} style={domainVars(q.domain)}
                className={`group flex items-center gap-5 p-3 ${frame} ${end ? "sm:flex-row-reverse sm:text-right" : ""}`}>
                  <span aria-hidden className="relative grid aspect-[4/3] w-28 shrink-0 place-items-center overflow-hidden bg-[var(--band)] text-[var(--on)]">
                    {img
                      ? <Image src={img.src} alt={img.alt} fill sizes="112px" className="object-cover object-top" />
                      : <DomainIcon domain={q.domain} size={28} />}
                  </span>
                  <span className="min-w-0">
                    <span className={`flex items-center gap-2 text-muted ${end ? "sm:justify-end" : ""}`}>
                      {!end && <ArrowLeft size={14} aria-hidden />}
                      {label}
                      {end && <ArrowRight size={14} aria-hidden />}
                    </span>
                    <span className="mt-1 block font-display text-xl font-semibold leading-tight tracking-tight decoration-2 underline-offset-4 group-hover:underline">{q.title}</span>
                  </span>
              </Link>
            );
          })}
        </nav>
      </div>
    </article>
  );
}
