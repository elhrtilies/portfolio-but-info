import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react/ssr";
import { Pill } from "@/components/ui";

export const metadata: Metadata = { title: "Page introuvable" };

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70dvh] max-w-3xl flex-col justify-center px-4 pb-16 pt-32 sm:px-6">
      <p className="font-mono text-xs text-accent">Erreur 404</p>
      <h1 className="mt-4 text-5xl font-semibold leading-[0.95] tracking-tighter md:text-6xl">Cette page n&apos;existe pas.</h1>
      <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-muted">Le lien est peut-être ancien ou mal recopié. Les projets et la présentation sont accessibles depuis l&apos;accueil.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Pill href="/" primary icon={<ArrowLeft size={16} />}>Retour à l&apos;accueil</Pill>
        <Pill href="/#projets" icon={<ArrowRight size={16} />}>Voir les projets</Pill>
      </div>
    </div>
  );
}
