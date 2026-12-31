"use client";
import { useState } from "react";
import Link from "next/link";
import { projects } from "@/data/content";
import ImageSwap from "./ImageSwap";
import PointerArea from "./PointerArea";

const featured = projects.slice(0, 4).filter((p) => p.images.length > 0);
const images = featured.map((p) => p.images[0]);

// The four main projects: pointing at or pressing a name changes the screenshot, which opens the case study.
export default function HeroProjects() {
  const [active, setActive] = useState(0);
  const p = featured[active];
  return (
    <div>
      <ul aria-label="Choisir le projet affiché" className="mb-3 flex flex-wrap gap-x-6">
        {featured.map((f, i) => (
          <li key={f.slug}>
            <button type="button" aria-pressed={i === active} onClick={() => setActive(i)} onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              className={`min-h-11 cursor-pointer border-b-4 font-semibold transition-colors duration-200 ${i === active ? "border-ochre" : "border-transparent hover:border-bg/50"}`}>{f.title}</button>
          </li>
        ))}
      </ul>
      <PointerArea>
        <Link href={`/projets/${p.slug}/`} aria-label={`Étude de cas : ${p.title}`} className="relative block aspect-[16/10] overflow-hidden">
          <span className="drift absolute inset-0"><ImageSwap images={images} active={active} sizes="(min-width: 1024px) 50vw, 100vw" priority /></span>
        </Link>
      </PointerArea>
    </div>
  );
}
