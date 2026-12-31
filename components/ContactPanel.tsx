import { DownloadSimple, EnvelopeSimple, GithubLogo, LinkedinLogo } from "@phosphor-icons/react/ssr";
import { profile } from "@/data/content";
import CopyEmail from "./CopyEmail";
import { Pill } from "./ui";

// E-mail and contact links, shared by the end of the home page and /contact/. children = optional heading.
export default function ContactPanel({ children }: { children?: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-[color-mix(in_oklab,var(--color-accent)_12%,var(--color-surface))] px-6 py-12 md:px-14 md:py-20">
      {children}
      <CopyEmail email={profile.email} />
      <div className="mt-10 flex flex-wrap gap-3">
        <Pill href={`mailto:${profile.email}`} external primary icon={<EnvelopeSimple size={16} />}>Écrire un e-mail</Pill>
        <Pill href={profile.linkedin} external icon={<LinkedinLogo size={16} />}>LinkedIn</Pill>
        <Pill href={profile.github} external icon={<GithubLogo size={16} />}>GitHub</Pill>
        <Pill href={profile.cv} external icon={<DownloadSimple size={16} />}>CV</Pill>
      </div>
    </div>
  );
}
