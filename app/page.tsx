import { ArrowDown, ArrowRight, Car, DownloadSimple, MapPin, Translate } from "@phosphor-icons/react/ssr";
import { about, profile, skills } from "@/data/content";
import CaseStudies from "@/components/CaseStudies";
import ContactPanel from "@/components/ContactPanel";
import HeroProjects from "@/components/HeroProjects";
import ProjectIndex from "@/components/ProjectIndex";
import Timeline from "@/components/Timeline";
import { Backdrop, Button, container } from "@/components/ui";

const factIcons = { pin: MapPin, language: Translate, car: Car };
const h2 = "text-3xl leading-tight md:text-[2.75rem]";

export default function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-accent text-bg">
        <Backdrop src="/decors/fond-accueil.webp" tint="bg-linear-to-r from-accent/35 to-accent/75" priority />
        <div className={`py-14 md:py-20 ${container}`}>
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div>
              <h1 className="text-5xl leading-none md:text-6xl xl:text-7xl">{profile.name}</h1>
              <p className="mt-5 font-display text-xl font-semibold leading-snug md:text-2xl">{profile.title}</p>
              <p className="mt-4 max-w-[44ch] text-lg leading-relaxed">{profile.heroText}</p>
              <p className="mt-4 max-w-[44ch] text-lg font-semibold leading-relaxed text-[#f3c76f]">{profile.availability}.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="#projets" tone="sun" icon={<ArrowDown size={20} aria-hidden />}>Voir les projets</Button>
                <Button href={profile.cv} external icon={<DownloadSimple size={20} aria-hidden />}>Télécharger le CV</Button>
              </div>
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
                {profile.facts.map((f) => {
                  const Icon = factIcons[f.icon];
                  return <li key={f.text} className="flex items-center gap-2"><Icon size={18} aria-hidden /> {f.text}</li>;
                })}
              </ul>
            </div>
            <HeroProjects />
          </div>
        </div>
      </section>

      <section id="projets" className={`scroll-mt-16 pt-20 md:pt-28 ${container}`}>
        <h2 className={h2}>Projets principaux</h2>
        <CaseStudies />
      </section>

      <section className={`py-24 md:py-32 ${container}`}>
        <h2 className="text-2xl md:text-3xl">Autres réalisations</h2>
        <ProjectIndex />
      </section>

      <section id="stack" className="scroll-mt-16 border-y border-line bg-surface">
        <div className={`py-20 md:py-28 ${container}`}>
          <h2 className={h2}>Compétences techniques</h2>
          <dl className="mt-12 border-t border-line">
            {skills.map((s) => (
              <div key={s.group} className="grid gap-3 border-b border-line py-6 md:grid-cols-[1fr_2fr] md:gap-10">
                <dt className="font-display text-xl font-semibold tracking-tight">{s.group}</dt>
                <dd>
                  <ul className="flex flex-wrap gap-x-6 gap-y-1.5 text-lg leading-relaxed">
                    {s.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="parcours" className={`scroll-mt-16 py-20 md:py-28 ${container}`}>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <h2 className={h2}>Parcours</h2>
            <p className="mt-7 max-w-[56ch] text-lg leading-relaxed">{profile.manifesto}</p>
            <div className="mt-8"><Button href="/a-propos/" tone="sea" icon={<ArrowRight size={20} aria-hidden />}>En savoir plus sur moi</Button></div>
          </div>
          <div><Timeline /></div>
        </div>
      </section>

      <section id="contact" className="relative isolate scroll-mt-16 overflow-hidden bg-terracotta text-bg">
        <Backdrop src="/decors/fond-contact.webp" tint="bg-[#7d2a17]/70" />
        <div className={`py-20 md:py-28 ${container}`}>
          <h2 className={h2}>Me contacter</h2>
          <p className="mb-12 mt-5 max-w-[48ch] text-lg leading-relaxed">{about.nextStep} Vous pouvez m&apos;écrire par e-mail ou sur LinkedIn.</p>
          <ContactPanel />
        </div>
      </section>
    </>
  );
}
