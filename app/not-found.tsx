import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "@phosphor-icons/react/ssr";
import { Button } from "@/components/ui";

export const metadata: Metadata = { title: "Page introuvable" };

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70dvh] max-w-3xl flex-col justify-center px-4 pb-16 pt-16 sm:px-6">
      <p className="font-semibold text-terracotta">Erreur 404</p>
      <h1 className="mt-3 text-6xl font-extrabold leading-[0.92] md:text-7xl">Cette page n&apos;existe pas.</h1>
      <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-muted">Le lien est peut-être ancien ou mal recopié. Les projets et la présentation sont accessibles depuis l&apos;accueil.</p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button href="/" tone="sea" icon={<ArrowLeft size={20} aria-hidden />}>Retour à l&apos;accueil</Button>
        <Button href="/#projets" icon={<ArrowRight size={20} aria-hidden />}>Voir les projets</Button>
      </div>
    </div>
  );
}
