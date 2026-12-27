import { ArrowUp, ArrowUpRight } from "@phosphor-icons/react/ssr";
import { profile } from "@/data/content";

// Contact paths repeated at the end of every page, so no page is a dead end.
export default function Footer() {
  const links = [
    { href: profile.cv, label: "CV" },
    { href: profile.linkedin, label: "LinkedIn" },
    { href: profile.github, label: "GitHub" },
  ];
  return (
    <footer className="mx-auto max-w-7xl px-4 pb-10 sm:px-6">
      <div className="flex flex-col gap-6 border-t border-line pt-8 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <li><a href={`mailto:${profile.email}`} className="py-1 transition-colors hover:text-fg">{profile.email}</a></li>
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 py-1 transition-colors hover:text-fg">
                {l.label}
                <ArrowUpRight size={14} aria-hidden className="transition-transform duration-200 ease-snappy group-hover:-translate-y-px group-hover:translate-x-0.5" />
              </a>
            </li>
          ))}
          <li>
            <a href="#contenu" className="group inline-flex items-center gap-1 py-1 transition-colors hover:text-fg">
              Retour en haut
              <ArrowUp size={14} aria-hidden className="transition-transform duration-200 ease-snappy group-hover:-translate-y-0.5" />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
