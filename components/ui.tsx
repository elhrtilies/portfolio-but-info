import Image from "next/image";
import Link from "next/link";
import { domains, type Domain } from "@/data/content";

// --c: domain color readable as text on paper. --band / --on: solid background and the text color that goes on it.
export const domainVars = (d: Domain) =>
  ({ "--c": domains[d].color, "--band": domains[d].band, "--on": domains[d].on }) as React.CSSProperties;

export const container = "mx-auto max-w-7xl px-4 sm:px-6";
export const frame = "border border-line bg-surface";

// Photo behind a colored header. The parent needs "relative isolate"; tint is the color layer that keeps the text readable.
export function Backdrop({ src, tint, priority }: { src: string; tint: string; priority?: boolean }) {
  return (
    <div aria-hidden className="absolute inset-0 -z-10">
      <Image src={src} alt="" fill sizes="100vw" priority={priority} className="object-cover object-left" />
      <div className={`absolute inset-0 ${tint}`} />
    </div>
  );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-2xl md:text-3xl">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export function RuledList({ items }: { items: string[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line leading-relaxed">
      {items.map((i) => <li key={i} className="py-3">{i}</li>)}
    </ul>
  );
}

// sea = main action on paper, sun = main action on a colored band, none = outline in the surrounding text color.
type ButtonProps = { href: string; children: React.ReactNode; tone?: "sea" | "sun"; external?: boolean; icon?: React.ReactNode };

export function Button({ href, children, tone, external, icon }: ButtonProps) {
  const cls = `inline-flex min-h-12 items-center gap-2.5 whitespace-nowrap border-2 px-5 font-semibold transition-colors duration-150 ${
    tone === "sea" ? "border-accent bg-accent text-bg hover:border-fg hover:bg-fg"
    : tone === "sun" ? "border-ochre bg-ochre text-fg hover:border-bg hover:bg-bg"
    : "border-current hover:bg-current/15"}`;
  return external
    ? <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{children}{icon}</a>
    : <Link href={href} className={cls}>{children}{icon}</Link>;
}
