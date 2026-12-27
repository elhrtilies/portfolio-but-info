"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "@phosphor-icons/react";
import { profile } from "@/data/content";

const links = [
  { href: "/#projets", label: "Projets" },
  { href: "/#stack", label: "Stack" },
  { href: "/a-propos/", label: "À propos" },
  { href: "/contact/", label: "Contact" },
];

// Only real pages can be "current"; the hash links point into the home page.
const isCurrent = (href: string, path: string) => !href.includes("#") && path === href;

// Floating pill on desktop; on mobile a burger that morphs into an X and opens a full-screen menu.
export default function Nav() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    // While the menu covers the page, the page behind it is neither scrollable nor focusable.
    const behind = [document.getElementById("contenu"), document.querySelector("body > footer")];
    document.body.style.overflow = "hidden";
    behind.forEach((el) => el?.setAttribute("inert", ""));
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      behind.forEach((el) => el?.removeAttribute("inert"));
      removeEventListener("keydown", onKey);
    };
  }, [open]);

  const reveal = (i: number) => ({
    className: `transition duration-500 ease-snappy motion-reduce:translate-y-0 ${open ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`,
    style: { transitionDelay: open ? `${80 + i * 50}ms` : "0ms" },
  });

  return (
    <header className="fixed inset-x-0 top-4 z-40 px-4">
      <nav aria-label="Navigation principale"
        className="relative z-10 mx-auto flex h-14 max-w-full items-center gap-1 rounded-full border border-white/10 bg-surface/85 py-1.5 pl-5 pr-1.5 shadow-[inset_0_1px_0_rgb(255_255_255/0.06)] backdrop-blur-md md:w-max">
        <Link href="/" className="mr-3 whitespace-nowrap font-display text-sm font-semibold tracking-tight">Iliès El Harouat</Link>
        <ul className="hidden items-center md:flex">
          {links.map((l) => {
            const current = isCurrent(l.href, path);
            return (
              <li key={l.href}>
                <Link href={l.href} aria-current={current ? "page" : undefined}
                  className={`rounded-full px-3.5 py-2 text-sm transition-colors duration-200 hover:text-fg ${current ? "bg-white/[0.06] text-fg" : "text-muted"}`}>{l.label}</Link>
              </li>
            );
          })}
        </ul>
        <a href={profile.cv} target="_blank" rel="noopener"
          className="ml-auto hidden rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg transition-transform duration-150 ease-snappy active:scale-[0.97] md:ml-2 md:block">CV</a>
        <button ref={toggle} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          className="relative ml-auto grid size-11 place-items-center rounded-full bg-white/5 transition-transform duration-150 ease-snappy active:scale-[0.94] md:hidden">
          <span className={`absolute h-px w-4 bg-fg transition-transform duration-300 ease-snappy ${open ? "rotate-45" : "-translate-y-1"}`} />
          <span className={`absolute h-px w-4 bg-fg transition-transform duration-300 ease-snappy ${open ? "-rotate-45" : "translate-y-1"}`} />
        </button>
      </nav>

      <div id="menu-mobile" inert={!open}
        className={`fixed inset-0 flex flex-col bg-bg px-8 pb-10 pt-32 transition-opacity duration-300 md:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}>
        <ul className="flex flex-1 flex-col justify-center gap-1">
          {links.map((l, i) => {
            const current = isCurrent(l.href, path);
            return (
              <li key={l.href} {...reveal(i)}>
                <Link href={l.href} onClick={() => setOpen(false)} aria-current={current ? "page" : undefined}
                  className="flex items-baseline gap-4 py-2 font-display text-4xl font-semibold tracking-tight">
                  <span className="font-mono text-xs font-normal text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span className={current ? "text-accent" : ""}>{l.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div {...reveal(links.length)}>
          <div className="border-t border-line pt-6">
            <a href={`mailto:${profile.email}`} className="block break-all text-lg text-fg">{profile.email}</a>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              {[{ href: profile.cv, label: "CV" }, { href: profile.linkedin, label: "LinkedIn" }, { href: profile.github, label: "GitHub" }].map((l) => (
                <li key={l.label}>
                  <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 py-1 transition-colors hover:text-fg">
                    {l.label} <ArrowUpRight size={14} aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
}
