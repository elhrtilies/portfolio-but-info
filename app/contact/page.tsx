import type { Metadata } from "next";
import { DownloadSimple, EnvelopeSimple, GithubLogo, LinkedinLogo, MapPin } from "@phosphor-icons/react/ssr";
import CopyEmail from "@/components/CopyEmail";
import { Pill, NumberedSection, core, shell } from "@/components/ui";
import { profile } from "@/data/content";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contacter ${profile.name} par e-mail ou via ses réseaux professionnels.`,
};

export default function ContactPage() {
  return (
    <div className="relative">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[32rem] bg-[radial-gradient(44rem_22rem_at_15%_0%,rgb(74_222_128/0.08),transparent)]" />
      <div className="relative mx-auto max-w-6xl px-4 pb-24 pt-28 sm:px-6 md:pt-36">
        <header className="max-w-3xl">
          <p className="font-mono text-xs text-accent">Contact</p>
          <h1 className="mt-4 text-5xl font-semibold leading-[0.95] tracking-tighter md:text-7xl">Parlons de votre projet.</h1>
          <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-muted">
            Vous souhaitez échanger au sujet de mon parcours, de mes réalisations ou d'une opportunité de stage ? Vous pouvez me joindre par e-mail ou retrouver mon activité sur mes réseaux professionnels.
          </p>
        </header>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <NumberedSection n={1} title="M'écrire">
            <div className={shell}>
              <div className={`p-6 md:p-8 ${core}`}>
                <CopyEmail email={profile.email} />
                <div className="mt-8 flex flex-wrap gap-3">
                  <Pill href={`mailto:${profile.email}`} external primary icon={<EnvelopeSimple size={16} />}>Envoyer un e-mail</Pill>
                  <Pill href={profile.cv} external icon={<DownloadSimple size={16} />}>Télécharger mon CV</Pill>
                </div>
              </div>
            </div>
          </NumberedSection>

          <NumberedSection n={2} title="Réseaux professionnels">
            <div className="flex flex-col items-start gap-3">
              <Pill href={profile.linkedin} external icon={<LinkedinLogo size={16} />}>Mon profil LinkedIn</Pill>
              <Pill href={profile.github} external icon={<GithubLogo size={16} />}>Mon profil GitHub</Pill>
            </div>
            <div className={`mt-8 p-5 text-sm text-muted ${shell}`}>
              <div className={`flex items-start gap-3 p-4 ${core}`}>
                <MapPin size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden />
                <p>Montpellier, Sète et alentours<br />Disponible pour un stage de 8 à 12 semaines dès avril 2027.</p>
              </div>
            </div>
          </NumberedSection>
        </div>
      </div>
    </div>
  );
}
