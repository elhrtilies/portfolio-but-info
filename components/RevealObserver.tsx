"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// The site's only IntersectionObserver: adds .is-visible to .reveal / .reveal-stagger / .word-reveal once, at ~15% visible.
// Re-scans on route change. Word reveals wait for web fonts so words do not re-wrap mid-animation.
export default function RevealObserver() {
  const path = usePathname();
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(
      ".reveal:not(.is-visible), .reveal-stagger:not(.is-visible), .word-reveal:not(.is-visible)",
    );
    els.forEach((el) => {
      if (el.classList.contains("reveal-stagger"))
        [...el.children].forEach((c, i) => (c as HTMLElement).style.setProperty("--i", String(Math.min(i, 8))));
    });
    if (!("IntersectionObserver" in window)) return els.forEach((el) => el.classList.add("is-visible"));
    let live = true;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } }),
      { threshold: 0.15, rootMargin: "0px 0px -10% 0px" },
    );
    els.forEach((el) => {
      if (el.classList.contains("word-reveal")) document.fonts.ready.then(() => live && io.observe(el));
      else io.observe(el);
    });
    return () => { live = false; io.disconnect(); };
  }, [path]);
  return null;
}
