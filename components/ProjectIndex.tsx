"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react";
import { domains, projects } from "@/data/content";

const rest = projects.slice(4);

// Index of the other projects. Desktop: a preview follows the last hovered/focused row. Mobile: a thumbnail per row.
export default function ProjectIndex() {
  const [active, setActive] = useState(0);

  return (
    <div className="mt-10 lg:grid lg:grid-cols-[1fr_27rem] lg:gap-16">
      <ol className="reveal-stagger border-t border-line">
        {rest.map((p, i) => (
          <li key={p.slug} className="border-b border-line" style={{ "--c": domains[p.domain].color } as React.CSSProperties}>
            <Link href={`/projets/${p.slug}/`} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}
              className="group grid grid-cols-[5rem_1fr_auto] items-center gap-x-4 py-4 lg:grid-cols-[1fr_auto] lg:py-5">
              <span className="relative block aspect-[4/3] overflow-hidden rounded-lg bg-surface lg:hidden">
                {p.images[0] && <Image src={p.images[0].src} alt="" fill sizes="80px" className="object-cover object-top" />}
              </span>
              <span>
                <span className={`block text-lg font-medium leading-snug tracking-tight transition-colors duration-200 group-hover:text-[var(--c)] ${i === active ? "lg:text-[var(--c)]" : ""}`}>{p.title}</span>
                <span className="mt-1 block text-sm text-muted">{domains[p.domain].label} · {p.meta}</span>
              </span>
              <ArrowUpRight size={16} className="text-muted transition duration-200 ease-snappy group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" aria-hidden />
            </Link>
          </li>
        ))}
      </ol>
      <div aria-hidden className="hidden lg:block">
        <div className="sticky top-28">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-surface">
            {rest.map((p, i) => p.images[0] && (
              <Image key={p.slug} src={p.images[0].src} alt="" fill sizes="27rem"
                className={`object-cover object-top transition-opacity duration-300 ${i === active ? "opacity-100" : "opacity-0"}`} />
            ))}
          </div>
          <p className="mt-4 text-fg/80">{rest[active].summary}</p>
        </div>
      </div>
    </div>
  );
}
