"use client";
import { useState } from "react";
import Image from "next/image";

type Props = { images: { src: string; alt: string }[]; active: number; sizes: string; priority?: boolean };

// Stacked images filling their parent: the active one wipes in from the bottom over the previous one.
export default function ImageSwap({ images, active, sizes, priority }: Props) {
  const [shown, setShown] = useState({ current: active, previous: active });
  if (shown.current !== active) setShown({ current: active, previous: shown.current });

  return images.map((img, i) => {
    const current = i === shown.current;
    return (
      <Image key={img.src} src={img.src} alt={current ? img.alt : ""} fill sizes={sizes} priority={priority && i === 0}
        className={`object-cover object-left-top ${current ? `z-20 ${shown.previous === i ? "" : "wipe"}` : i === shown.previous ? "z-10" : "invisible"}`} />
    );
  });
}
