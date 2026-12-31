import { ArrowDown, ArrowRight } from "@phosphor-icons/react/ssr";
import type { Project } from "@/data/content";

type Props = { flow: NonNullable<Project["flow"]>; compact?: boolean };

// Small architecture diagram: ordered steps joined by arrows in the domain color (var(--c)).
// compact = one line for the home page; otherwise boxes, vertical on mobile, horizontal from md.
export default function Flow({ flow, compact }: Props) {
  if (compact)
    return (
      <ol aria-label="Architecture" className="flex flex-wrap items-center gap-x-2 gap-y-1 font-medium leading-relaxed">
        {flow.steps.map((s, i) => (
          <li key={s} className="flex items-center gap-2">
            {i > 0 && <ArrowRight size={14} weight="bold" aria-hidden className="text-[var(--c)]" />}
            {s}
          </li>
        ))}
      </ol>
    );

  return (
    <div>
      <ol aria-label="Architecture" className="flex flex-col items-start gap-2 md:flex-row md:flex-wrap md:items-center">
        {flow.steps.map((s, i) => (
          <li key={s} className="flex flex-col items-start gap-2 md:flex-row md:items-center">
            {i > 0 && (
              <>
                <ArrowDown size={18} weight="bold" aria-hidden className="ml-4 text-[var(--c)] md:hidden" />
                <ArrowRight size={18} weight="bold" aria-hidden className="hidden text-[var(--c)] md:block" />
              </>
            )}
            <span className="border-2 border-[var(--c)] bg-surface px-3 py-2 font-medium">{s}</span>
          </li>
        ))}
      </ol>
      {flow.note && <p className="mt-4 leading-relaxed text-muted">{flow.note}</p>}
    </div>
  );
}
