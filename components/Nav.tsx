"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "@phosphor-icons/react";
import { profile } from "@/data/content";
import { container } from "./ui";

const links = [
  { href: "/#projets", label: "Projets" },
  { href: "/#stack", label: "Compétences" },
  { href: "/a-propos/", label: "À propos" },
  { href: "/contact/", label: "Contact" },
];

// Only real pages can be "current"; the hash links point into the home page.
const isCurrent = (href: string, path: string) => !href.includes("#") && path === href;

// Plain bar on desktop; on mobile a burger that turns into an X and opens a full-screen menu.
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

  return (
    <header className="sticky top-0 z-40 bg-bg">
      <nav aria-label="Navigation principale" className={`relative z-10 flex h-16 items-center gap-8 ${container}`}>
        <Link href="/" className="mr-auto whitespace-nowrap py-2 font-display text-xl font-bold tracking-tight">Iliès El Harouat</Link>
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => {
            const current = isCurrent(l.href, path);
            return (
              <li key={l.href}>
                <Link href={l.href} aria-current={current ? "page" : undefined}
                  className={`py-2 font-medium decoration-2 underline-offset-8 hover:underline ${current ? "underline" : ""}`}>{l.label}</Link>
              </li>
            );
          })}
        </ul>
        <a href={profile.cv} target="_blank" rel="noopener" className="hidden bg-accent px-5 py-2.5 font-semibold text-bg transition-colors duration-150 hover:bg-fg md:block">CV</a>
        <button ref={toggle} type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          className="relative -mr-2 grid size-11 place-items-center md:hidden">
          <span className={`absolute h-0.5 w-6 bg-current transition-transform duration-200 ease-snappy motion-reduce:transition-none ${open ? "rotate-45" : "-translate-y-1"}`} />
          <span className={`absolute h-0.5 w-6 bg-current transition-transform duration-200 ease-snappy motion-reduce:transition-none ${open ? "-rotate-45" : "translate-y-1"}`} />
        </button>
      </nav>

      <div id="menu-mobile" inert={!open}
        className={`fixed inset-x-0 bottom-0 top-16 flex flex-col overflow-y-auto bg-accent px-4 pb-8 pt-6 text-bg transition-opacity duration-200 sm:px-6 md:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}>
        <ul className="flex-1">
          {links.map((l) => {
            const current = isCurrent(l.href, path);
            return (
              <li key={l.href} className="border-b border-bg/30">
                <Link href={l.href} onClick={() => setOpen(false)} aria-current={current ? "page" : undefined}
                  className={`block py-4 font-display text-4xl font-bold tracking-tight decoration-ochre decoration-4 underline-offset-8 ${current ? "underline" : ""}`}>{l.label}</Link>
              </li>
            );
          })}
        </ul>
        <a href={`mailto:${profile.email}`} className="mt-8 block break-all py-1 text-lg">{profile.email}</a>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          {[{ href: profile.cv, label: "CV" }, { href: profile.linkedin, label: "LinkedIn" }, { href: profile.github, label: "GitHub" }].map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 py-2">
                {l.label} <ArrowUpRight size={14} aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
