import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Car, DownloadSimple, MapPin, Translate } from "@phosphor-icons/react/ssr";
import { about, profile, projects, skills } from "@/data/content";
import CaseStudies from "@/components/CaseStudies";
import ContactPanel from "@/components/ContactPanel";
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
            <WordReveal as="h1" text={profile.name.replace("El ", "El\u00a0")} className="mt-6 text-[3.5rem] font-semibold leading-[0.95] tracking-tighter sm:mt-7 sm:text-7xl xl:text-8xl" />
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

        <section className="pb-24 pt-8 md:pb-32 md:pt-16">
          <SectionHeader size="md" title="Autres réalisations" />
          <ProjectIndex />
        </section>

        <section id="stack" className="scroll-mt-24 border-t border-line pb-28 pt-24 md:pb-36 md:pt-32">
          <SectionHeader title="Stack et savoir-faire" />
          <dl className="reveal-stagger mt-12 border-t border-line">
            {skills.map((s) => (
              <div key={s.group} className="grid gap-3 border-b border-line py-7 md:grid-cols-[1fr_2fr] md:gap-10 md:py-9">
                <dt className="font-display text-xl font-medium tracking-tight md:text-2xl">{s.group}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-x-6 gap-y-2 text-lg leading-relaxed text-fg/75">
                    {s.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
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
          <ContactPanel>
            <h2 className="text-4xl font-semibold tracking-tighter md:text-6xl">Un stage à proposer ?</h2>
            <p className="mb-10 mt-4 max-w-[48ch] text-lg leading-relaxed text-fg/75">{about.nextStep} Je réponds par e-mail ou sur LinkedIn.</p>
          </ContactPanel>
        </section>
      </div>
    </>
  );
}
