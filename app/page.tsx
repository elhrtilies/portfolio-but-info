import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Car, DownloadSimple, EnvelopeSimple, GithubLogo, LinkedinLogo, MapPin, Translate } from "@phosphor-icons/react/ssr";
import { about, profile, projects, skills } from "@/data/content";
import CopyEmail from "@/components/CopyEmail";
import CaseStudies from "@/components/CaseStudies";
import ProjectIndex from "@/components/ProjectIndex";
import Timeline from "@/components/Timeline";
import WordReveal from "@/components/WordReveal";
import { Pill, SectionHeader, core, shell } from "@/components/ui";

const factIcons = { pin: MapPin, language: Translate, car: Car };
// Hero stack: lead project in front, two others tilted behind it (desktop only).
const stack = [
  { p: projects[0], cls: "relative lg:absolute lg:left-0 lg:top-[14%] lg:z-20 lg:w-[80%] lg:-rotate-2 lg:group-hover:-translate-x-3 lg:group-hover:-rotate-3" },
  { p: projects[1], cls: "hidden lg:block lg:absolute lg:right-0 lg:top-0 lg:z-10 lg:w-[62%] lg:rotate-3 lg:group-hover:translate-x-3 lg:group-hover:-translate-y-2 lg:group-hover:rotate-[5deg]" },
  { p: projects[2], cls: "hidden lg:block lg:absolute lg:bottom-0 lg:right-[4%] lg:z-30 lg:w-[50%] lg:rotate-1 lg:group-hover:translate-x-2 lg:group-hover:translate-y-2" },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(44rem_30rem_at_10%_10%,rgb(74_222_128/0.10),transparent)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-28 sm:px-6 sm:pt-32 lg:min-h-[100dvh] lg:gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
          <div>
            <p className="inline-flex items-start gap-2.5 rounded-2xl bg-accent/10 py-1.5 pl-3 pr-4 text-sm text-accent ring-1 ring-accent/25 sm:items-center sm:rounded-full">
              <span className="relative mt-1.5 flex size-2 shrink-0 sm:mt-0">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                <span className="relative size-2 rounded-full bg-accent" />
              </span>
              {profile.availability}
            </p>
            <WordReveal as="h1" text={profile.name} className="mt-6 text-[3.5rem] font-semibold leading-[0.95] tracking-tighter sm:mt-7 sm:text-7xl xl:text-8xl" />
            <WordReveal text={profile.title} start={3} className="mt-5 font-display text-xl text-fg/90 md:text-2xl" />
            <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-muted">{profile.heroText}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Pill href="#projets" primary icon={<ArrowRight size={16} />}>Voir les projets</Pill>
              <Pill href={profile.cv} external icon={<DownloadSimple size={16} />}>Télécharger le CV</Pill>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              {profile.facts.map((f) => {
                const Icon = factIcons[f.icon];
                return <li key={f.text} className="flex items-center gap-2"><Icon size={16} className="text-fg/60" aria-hidden /> {f.text}</li>;
              })}
            </ul>
          </div>

          <div className="group relative lg:aspect-[6/5]">
            {stack.map(({ p, cls }, i) => (
              <Link key={p.slug} href={`/projets/${p.slug}/`} aria-label={`Étude de cas : ${p.title}`} tabIndex={i === 0 ? 0 : -1}
                className={`stack-in block transition-transform duration-500 ease-snappy ${shell} ${cls}`} style={{ "--i": i } as React.CSSProperties}>
                <span className={`relative block aspect-video overflow-hidden ${core}`}>
                  <Image src={p.images[0].src} alt={p.images[0].alt} fill priority={i === 0} sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover object-top" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <section id="projets" className="scroll-mt-24 pb-16 pt-24 md:pb-20 md:pt-32">
          <SectionHeader eyebrow="Études de cas" title="Quatre projets, du code au serveur." />
          <CaseStudies />
        </section>

        <section className="pb-28 md:pb-40">
          <SectionHeader size="md" title="Autres réalisations" />
          <ProjectIndex />
        </section>

        <section id="stack" className="scroll-mt-24 border-t border-line pb-28 pt-24 md:pb-36 md:pt-32">
          <SectionHeader title="Stack et savoir-faire" />
          <div className="reveal-stagger mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((s, i) => (
              <div key={s.group}>
                <p className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-lg font-medium">{s.group}</h3>
                <ul className="mt-5 divide-y divide-line border-t border-line text-sm text-fg/80">
                  {s.items.map((item) => <li key={item} className="py-2.5">{item}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="parcours" className="scroll-mt-24 border-t border-line pb-28 pt-24 md:pb-36 md:pt-32">
          <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <SectionHeader title="Parcours" />
              <p className="reveal mt-8 max-w-[52ch] text-xl leading-relaxed text-fg/85">{profile.manifesto}</p>
              <div className="reveal mt-8"><Pill href="/a-propos/" icon={<ArrowRight size={16} />}>Bio, centres d&apos;intérêt et vision</Pill></div>
            </div>
            <Timeline />
          </div>
        </section>

        <section id="contact" className="reveal scroll-mt-24 pb-24 md:pb-32">
          <div className={shell}>
            <div className={`relative overflow-hidden px-6 py-14 md:px-12 md:py-20 ${core}`}>
              <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(36rem_20rem_at_90%_0%,rgb(74_222_128/0.12),transparent)]" />
              <div className="relative">
                <h2 className="text-4xl font-semibold tracking-tighter md:text-5xl">Un stage à proposer ?</h2>
                <p className="mt-4 max-w-[48ch] text-muted">{about.nextStep} Je réponds par e-mail ou sur LinkedIn.</p>
                <div className="mt-10"><CopyEmail email={profile.email} /></div>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Pill href={`mailto:${profile.email}`} external icon={<EnvelopeSimple size={16} />}>Écrire un e-mail</Pill>
                  <Pill href={profile.linkedin} external icon={<LinkedinLogo size={16} />}>LinkedIn</Pill>
                  <Pill href={profile.github} external icon={<GithubLogo size={16} />}>GitHub</Pill>
                  <Pill href={profile.cv} external icon={<DownloadSimple size={16} />}>CV</Pill>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
