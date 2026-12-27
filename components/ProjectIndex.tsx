"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react";
import { domains, projects } from "@/data/content";

const rest = projects.slice(4);

// Editorial index of the other projects; on desktop a preview of the hovered/focused row shows on the right.
export default function ProjectIndex() {
  const [active, setActive] = useState<number | null>(null);
  const img = active === null ? undefined : rest[active].images[0];

  return (
    <div className="relative mt-10 lg:grid lg:grid-cols-[1fr_22rem] lg:gap-12" onMouseLeave={() => setActive(null)}>
      <ol className="reveal-stagger border-t border-line">
        {rest.map((p, i) => (
          <li key={p.slug} className="border-b border-line" style={{ "--c": domains[p.domain].color } as React.CSSProperties}>
            <Link href={`/projets/${p.slug}/`} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onBlur={() => setActive(null)}
              className="group grid grid-cols-[2rem_1fr_auto] items-baseline gap-x-4 py-5 transition-transform duration-200 ease-snappy hover:translate-x-2 md:grid-cols-[2.5rem_1fr_12rem_auto]">
              <span className="font-mono text-xs text-muted">{String(i + 5).padStart(2, "0")}</span>
              <span>
                <span className="text-lg font-medium tracking-tight transition-colors group-hover:text-[var(--c)]">{p.title}</span>
                <span className="mt-1 block text-sm text-muted md:hidden">{p.meta}</span>
              </span>
              <span className="hidden text-sm text-muted md:block">{domains[p.domain].label}</span>
              <ArrowUpRight size={16} className="text-muted transition-transform duration-200 ease-snappy group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" aria-hidden />
            </Link>
          </li>
        ))}
      </ol>
      <div aria-hidden className="hidden lg:block">
        <div className={`sticky top-28 aspect-[4/3] overflow-hidden rounded-2xl bg-surface ring-1 ring-white/10 transition duration-200 ease-snappy ${img ? "scale-100 opacity-100" : "scale-[0.97] opacity-0"}`}>
          {img && <Image key={img.src} src={img.src} alt={img.alt} fill sizes="22rem" className="object-cover object-top" />}
        </div>
      </div>
    </div>
  );
}
