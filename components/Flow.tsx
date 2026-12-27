import { ArrowDown, ArrowRight } from "@phosphor-icons/react/ssr";
import type { Project } from "@/data/content";

type Props = { flow: NonNullable<Project["flow"]>; compact?: boolean };

// Small architecture diagram: ordered steps joined by arrows in the domain color (var(--c)).
// compact = one mono line for the home cards; otherwise chips, vertical on mobile, horizontal from md.
export default function Flow({ flow, compact }: Props) {
  if (compact)
    return (
      <ol aria-label="Architecture" className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs leading-relaxed text-fg/85">
        {flow.steps.map((s, i) => (
          <li key={s} className="flex items-center gap-2">
            {i > 0 && <ArrowRight size={12} aria-hidden className="text-[var(--c)]" />}
            {s}
          </li>
        ))}
      </ol>
    );

  return (
    <div>
      <ol aria-label="Architecture" className="reveal-stagger flex flex-col items-start gap-1.5 md:flex-row md:flex-wrap md:items-center md:gap-2">
        {flow.steps.map((s, i) => (
          <li key={s} className="flex flex-col items-start gap-1.5 md:flex-row md:items-center md:gap-2">
            {i > 0 && (
              <>
                <ArrowDown size={14} aria-hidden className="ml-4 text-[var(--c)] md:hidden" />
                <ArrowRight size={14} aria-hidden className="hidden text-[var(--c)] md:block" />
              </>
            )}
            <span className="rounded-full bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-fg/90 ring-1 ring-[var(--c)]/30">{s}</span>
          </li>
        ))}
      </ol>
      {flow.note && <p className="mt-4 text-sm leading-relaxed text-muted">{flow.note}</p>}
    </div>
  );
}
