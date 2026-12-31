import type { Metadata } from "next";
import { MapPin } from "@phosphor-icons/react/ssr";
import ContactPanel from "@/components/ContactPanel";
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

        <div className="mt-14"><ContactPanel /></div>
        <p className="mt-6 flex items-start gap-3 text-muted">
          <MapPin size={18} className="mt-1 shrink-0 text-accent" aria-hidden />
          Montpellier, Sète et alentours. {profile.availability}.
        </p>
      </div>
    </div>
  );
}
