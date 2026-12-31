import type { Metadata } from "next";
import { Car, DownloadSimple, GithubLogo, LinkedinLogo, MapPin, Translate } from "@phosphor-icons/react/ssr";
import { about, profile } from "@/data/content";
import Timeline from "@/components/Timeline";
import Todo from "@/components/Todo";
import { Backdrop, Button, RuledList, Section, container } from "@/components/ui";

export const metadata: Metadata = { title: "À propos", description: about.bio[0] };

const factIcons = { pin: MapPin, language: Translate, car: Car };

export default function About() {
  return (
    <>
      <header className="relative isolate overflow-hidden bg-ochre">
        <Backdrop src="/decors/fond-apropos.webp" tint="bg-linear-to-r from-ochre/60 via-ochre/70 via-60% to-ochre/10" priority />
        <div className={`py-14 md:py-20 ${container}`}>
          <h1 className="text-5xl leading-none md:text-6xl">À propos</h1>
          <div className="mt-7 max-w-[60ch] space-y-4 text-lg leading-relaxed">
            {about.bio.map((p) => <p key={p}>{p}</p>)}
          </div>
        </div>
      </header>

      <div className={`grid gap-14 py-16 md:py-24 lg:grid-cols-[1fr_19rem] lg:gap-20 ${container}`}>
        <div className="grid min-w-0 gap-20">
          <Section title="Parcours">
            <Timeline detail />
            <p className="mt-6 max-w-[62ch]">{about.languages}</p>
          </Section>

          <Section title="Projet professionnel">
            <div className="space-y-5">
              <p className="max-w-[48ch] font-display text-xl font-semibold leading-snug text-accent md:text-2xl">{about.vision}</p>
              {about.afterBut ? <p className="max-w-[60ch] text-lg leading-relaxed">{about.afterBut}</p> : <Todo>projet professionnel après le BUT</Todo>}
              <p className="max-w-[60ch] text-lg leading-relaxed">{about.nextStep}</p>
            </div>
          </Section>

          <Section title="Engagements et centres d'intérêt">
            <RuledList items={about.interests} />
          </Section>
        </div>

        {/* Identity and links stay in view while the sections scroll on large screens. */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <p className="font-display text-2xl font-bold tracking-tight">{profile.name}</p>
          <p className="mt-1">{profile.title}</p>
          <ul className="mt-5 space-y-2 text-muted">
            {profile.facts.map((f) => {
              const Icon = factIcons[f.icon];
              return <li key={f.text} className="flex items-center gap-2.5"><Icon size={18} aria-hidden /> {f.text}</li>;
            })}
          </ul>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href={profile.cv} external tone="sea" icon={<DownloadSimple size={20} aria-hidden />}>Télécharger mon CV</Button>
            <Button href={profile.linkedin} external icon={<LinkedinLogo size={20} aria-hidden />}>LinkedIn</Button>
            <Button href={profile.github} external icon={<GithubLogo size={20} aria-hidden />}>GitHub</Button>
          </div>
        </aside>
      </div>
    </>
  );
}
