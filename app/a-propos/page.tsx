import type { Metadata } from "next";
import { Car, DownloadSimple, GithubLogo, LinkedinLogo, MapPin, Translate } from "@phosphor-icons/react/ssr";
import { about, profile } from "@/data/content";
import Timeline from "@/components/Timeline";
import Todo from "@/components/Todo";
import { NumberedSection, Pill, RuledList, core, shell } from "@/components/ui";

export const metadata: Metadata = { title: "À propos", description: about.bio[0] };

const factIcons = { pin: MapPin, language: Translate, car: Car };

export default function About() {
  return (
    <div className="relative">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[32rem] bg-[radial-gradient(44rem_22rem_at_15%_0%,rgb(74_222_128/0.08),transparent)]" />
      <div className="relative mx-auto grid max-w-6xl gap-16 px-4 pb-24 pt-28 sm:px-6 md:pt-36 lg:grid-cols-[19rem_1fr] lg:gap-20">
        {/* Identity and links stay in view while the sections scroll on large screens. */}
        <header className="lg:sticky lg:top-28 lg:self-start">
          <p className="font-mono text-xs text-accent">À propos</p>
          <h1 className="mt-4 text-5xl font-semibold leading-[0.95] tracking-tighter md:text-6xl lg:text-5xl">{profile.name}</h1>
          <p className="mt-5 font-display text-xl text-fg/90">{profile.title}</p>
          <ul className="mt-6 space-y-2 text-sm text-muted">
            {profile.facts.map((f) => {
              const Icon = factIcons[f.icon];
              return <li key={f.text} className="flex items-center gap-2"><Icon size={16} className="text-fg/60" aria-hidden /> {f.text}</li>;
            })}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Pill href={profile.cv} external primary icon={<DownloadSimple size={16} />}>Télécharger mon CV</Pill>
            <Pill href={profile.linkedin} external icon={<LinkedinLogo size={16} />}>LinkedIn</Pill>
            <Pill href={profile.github} external icon={<GithubLogo size={16} />}>GitHub</Pill>
          </div>
        </header>

        <div className="grid min-w-0 gap-20">
          <NumberedSection n={1} title="Qui je suis" reveal={false}>
            <div className="max-w-[62ch] space-y-4 text-lg leading-relaxed text-fg/85">
              {about.bio.map((p) => <p key={p}>{p}</p>)}
            </div>
          </NumberedSection>

          <NumberedSection n={2} title="Parcours">
            <Timeline detail />
            <p className="mt-10 max-w-[62ch] text-fg/80">{about.languages}</p>
          </NumberedSection>

          <NumberedSection n={3} title="Ma vision pour la suite">
            <div className={shell}>
              <div className={`space-y-5 p-6 md:p-8 ${core}`}>
                <p className="max-w-[52ch] font-display text-xl leading-snug text-fg md:text-2xl">{about.vision}</p>
                {about.afterBut ? <p className="max-w-[60ch] text-lg leading-relaxed text-fg/85">{about.afterBut}</p> : <Todo>projet professionnel après le BUT</Todo>}
                <p className="border-t border-line pt-5 text-fg/80">{about.nextStep}</p>
              </div>
            </div>
          </NumberedSection>

          <NumberedSection n={4} title="En dehors du code">
            <RuledList items={about.interests} />
          </NumberedSection>
        </div>
      </div>
    </div>
  );
}
