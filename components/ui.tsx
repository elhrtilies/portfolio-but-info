import Link from "next/link";
import { ArrowUpRight } from "@phosphor-icons/react/ssr";

// Double bezel: a thin outer tray holding the content core, with concentric radii.
export const shell = "rounded-[1.75rem] bg-white/[0.03] p-1.5 ring-1 ring-white/10";
export const core = "rounded-[calc(1.75rem-0.375rem)] bg-surface shadow-[inset_0_1px_0_rgb(255_255_255/0.06)]";

// Numbered like the home page stack (01, 02...). Number uses var(--c) on project pages, the green accent elsewhere.
export function NumberedSection({ n, title, children, reveal = true }: { n: number; title: string; children: React.ReactNode; reveal?: boolean }) {
  return (
    <section className={`${reveal ? "reveal " : ""}grid gap-3 md:grid-cols-[3.5rem_1fr]`}>
      <p className="font-mono text-xs text-[var(--c,var(--color-accent))] md:pt-2.5">{String(n).padStart(2, "0")}</p>
      <div>
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>
        <div className="mt-5">{children}</div>
      </div>
    </section>
  );
}

// Same ruled list as the home page stack columns.
export function RuledList({ items }: { items: string[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line leading-relaxed text-fg/85">
      {items.map((i) => <li key={i} className="py-3">{i}</li>)}
    </ul>
  );
}

type SectionHeaderProps = { title: string; eyebrow?: string; intro?: string; size?: "lg" | "md"; className?: string };

// One heading pattern for every section: optional mono eyebrow, the title, an optional short intro.
export function SectionHeader({ title, eyebrow, intro, size = "lg", className = "" }: SectionHeaderProps) {
  return (
    <header className={`reveal ${className}`}>
      {eyebrow && <p className="mb-4 font-mono text-xs text-accent">{eyebrow}</p>}
      <h2 className={size === "lg" ? "max-w-[20ch] text-4xl font-semibold tracking-tighter md:text-5xl" : "text-2xl font-semibold tracking-tight md:text-3xl"}>{title}</h2>
      {intro && <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-muted">{intro}</p>}
    </header>
  );
}

// primary = green accent; domain = the current project's color (var(--c)), only used on project pages.
type PillProps = { href: string; children: React.ReactNode; primary?: boolean; domain?: boolean; external?: boolean; icon?: React.ReactNode };

// Pill button whose trailing icon sits in its own circle and nudges diagonally on hover.
export function Pill({ href, children, primary, domain, external, icon }: PillProps) {
  const cls = `group inline-flex items-center gap-3 whitespace-nowrap rounded-full py-1.5 pl-5 pr-1.5 text-sm font-medium transition-transform duration-150 ease-snappy active:scale-[0.97] ${
    primary ? "bg-accent text-bg" : domain ? "bg-[var(--c)] text-bg" : "bg-white/5 text-fg ring-1 ring-white/10 hover:bg-white/10"}`;
  const inner = (
    <>
      {children}
      <span className={`grid size-8 place-items-center rounded-full transition-transform duration-200 ease-snappy group-hover:-translate-y-px group-hover:translate-x-0.5 group-hover:scale-105 ${primary || domain ? "bg-bg/15" : "bg-white/10"}`}>
        {icon ?? <ArrowUpRight size={16} />}
      </span>
    </>
  );
  return external
    ? <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
    : <Link href={href} className={cls}>{inner}</Link>;
}
