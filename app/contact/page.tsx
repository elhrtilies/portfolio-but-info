import type { Metadata } from "next";
import { MapPin } from "@phosphor-icons/react/ssr";
import ContactPanel from "@/components/ContactPanel";
import { Backdrop, container } from "@/components/ui";
import { profile } from "@/data/content";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contacter ${profile.name} par e-mail ou via ses réseaux professionnels.`,
};

export default function ContactPage() {
  return (
    <div className="relative isolate flex min-h-[calc(100dvh-4rem)] items-center overflow-hidden bg-terracotta text-bg">
      <Backdrop src="/decors/fond-contact.webp" tint="bg-[#7d2a17]/70" priority />
      <div className={`w-full py-16 md:py-24 ${container}`}>
        <h1 className="text-5xl leading-none md:text-6xl">Me contacter</h1>
        <p className="mb-14 mt-7 max-w-[58ch] text-lg leading-relaxed">
          Pour une offre de stage ou une question sur mes projets, vous pouvez m&apos;écrire par e-mail ou sur LinkedIn.
        </p>
        <ContactPanel />
        <p className="mt-10 flex items-start gap-2.5">
          <MapPin size={20} className="mt-0.5 shrink-0" aria-hidden />
          Montpellier, Sète et alentours. {profile.availability}.
        </p>
      </div>
    </div>
  );
}
