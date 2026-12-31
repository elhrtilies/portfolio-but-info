import { DownloadSimple, EnvelopeSimple, GithubLogo, LinkedinLogo } from "@phosphor-icons/react/ssr";
import { profile } from "@/data/content";
import CopyEmail from "./CopyEmail";
import { Button } from "./ui";

// E-mail and contact links, shared by the end of the home page and /contact/. Sits on a colored band.
export default function ContactPanel() {
  return (
    <>
      <CopyEmail email={profile.email} />
      <div className="mt-9 flex flex-wrap gap-3">
        <Button href={`mailto:${profile.email}`} external tone="sun" icon={<EnvelopeSimple size={20} aria-hidden />}>Écrire un e-mail</Button>
        <Button href={profile.linkedin} external icon={<LinkedinLogo size={20} aria-hidden />}>LinkedIn</Button>
        <Button href={profile.github} external icon={<GithubLogo size={20} aria-hidden />}>GitHub</Button>
        <Button href={profile.cv} external icon={<DownloadSimple size={20} aria-hidden />}>CV</Button>
      </div>
    </>
  );
}
