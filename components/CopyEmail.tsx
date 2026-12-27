"use client";
import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "@phosphor-icons/react";

// Both icons share one grid cell and cross-fade (opacity + scale), so the swap reads as one state change.
const icon = "col-start-1 row-start-1 transition-[opacity,transform] duration-200 ease-snappy motion-reduce:transition-opacity";

export default function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "ok" | "error">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("ok");
    } catch {
      setState("error"); // clipboard blocked (http, permissions): the mailto link below still works
    }
    clearTimeout(timer.current); // repeated clicks restart the 2 s window instead of stacking timers
    timer.current = setTimeout(() => setState("idle"), 2000);
  }

  const ok = state === "ok";
  return (
    <div>
      <button type="button" onClick={copy} className="group flex max-w-full items-center gap-3 text-left font-display text-2xl font-medium tracking-tight break-all transition-transform duration-150 ease-snappy active:scale-[0.99] sm:text-4xl md:text-5xl">
        {email}
        <span aria-hidden className="grid shrink-0">
          <Copy size={28} className={`${icon} text-muted group-hover:text-fg ${ok ? "scale-50 opacity-0" : "scale-100 opacity-100"}`} />
          <Check size={28} className={`${icon} text-accent ${ok ? "scale-100 opacity-100" : "scale-50 opacity-0"}`} />
        </span>
      </button>
      <p className="mt-3 text-sm text-muted" aria-live="polite">
        {ok ? "Adresse copiée." : state === "error" ? "Copie impossible, utilise le lien ci-dessous." : "Cliquer pour copier l'adresse."}
      </p>
    </div>
  );
}
