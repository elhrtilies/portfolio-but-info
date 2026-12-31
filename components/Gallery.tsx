"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { MagnifyingGlassPlus, X } from "@phosphor-icons/react";
import { core, shell } from "./ui";

type Img = { src: string; alt: string; caption?: string; w?: number; h?: number };

// Click a screenshot to view it full size in a native <dialog> (Esc and backdrop click close it).
// Open/close fade is pure CSS (.gallery-dialog in globals.css); the image stays mounted so it fades out too.
export default function Gallery({ images }: { images: Img[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Img | null>(null);
  const show = (img: Img) => { setOpen(img); dialog.current?.showModal(); };

  return (
    <>
      <div className={`grid items-start gap-5 ${images.length > 1 ? "md:grid-cols-2" : ""}`}>
        {images.map((img, i) => (
          <div key={img.src} className={`${shell} ${i === 0 && images.length > 2 ? "md:col-span-2" : ""}`}>
            <figure className={core}>
              <button type="button" onClick={() => show(img)} className="group relative block w-full overflow-hidden text-left">
                <Image src={img.src} alt={img.alt} width={img.w ?? 1920} height={img.h ?? 1080} priority={i === 0} unoptimized={img.src.endsWith(".svg")}
                  className="h-auto w-full transition-transform duration-300 ease-snappy group-hover:scale-[1.02]" sizes="(min-width: 1024px) 800px, 100vw" />
                <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-bg/90 px-2.5 py-1 text-xs opacity-0 ring-1 ring-white/10 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <MagnifyingGlassPlus size={14} aria-hidden /> Agrandir
                </span>
              </button>
              {img.caption && <figcaption className="border-t border-line px-4 py-3 text-sm leading-relaxed text-muted">{img.caption}</figcaption>}
            </figure>
          </div>
        ))}
      </div>
      <dialog ref={dialog} aria-label={open?.alt} onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className="gallery-dialog m-auto max-h-[92dvh] max-w-[95vw] overflow-auto rounded-2xl border border-line bg-bg p-0 text-fg">
        {open && (
          <figure>
            <Image src={open.src} alt={open.alt} width={open.w ?? 1920} height={open.h ?? 1080} className="mx-auto h-auto max-h-[85dvh] w-auto" />
            <figcaption className="flex items-center justify-between gap-4 px-4 py-3 text-sm text-muted">
              <span>{open.caption ?? open.alt}</span>
              <button type="button" onClick={() => dialog.current?.close()} className="grid size-9 shrink-0 place-items-center rounded-full bg-white/5 ring-1 ring-white/10 transition-transform duration-150 ease-snappy hover:text-fg active:scale-[0.94]" aria-label="Fermer">
                <X size={18} />
              </button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
