import { profile } from "@/data/content";
import { container } from "./ui";

// Contact paths repeated at the end of every page, so no page is a dead end.
export default function Footer() {
  const links = [
    { href: profile.cv, label: "CV" },
    { href: profile.linkedin, label: "LinkedIn" },
    { href: profile.github, label: "GitHub" },
  ];
  const link = "inline-block py-1 underline-offset-4 hover:underline";
  return (
    <footer className="bg-fg text-bg">
      <div className={`flex flex-col gap-5 py-10 md:flex-row md:items-center md:justify-between ${container}`}>
        <p>© {new Date().getFullYear()} {profile.name}. Décors générés avec Gemini, captures réelles des projets.</p>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <li><a href={`mailto:${profile.email}`} className={link}>{profile.email}</a></li>
          {links.map((l) => <li key={l.label}><a href={l.href} target="_blank" rel="noopener noreferrer" className={link}>{l.label}</a></li>)}
          <li><a href="#contenu" className={link}>Retour en haut</a></li>
        </ul>
      </div>
    </footer>
  );
}
