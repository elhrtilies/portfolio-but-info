import { about } from "@/data/content";

// Education timeline shared by the home page (compact) and /a-propos/ (with details).
export default function Timeline({ detail = false }: { detail?: boolean }) {
  return (
    <ol className="reveal-stagger border-l border-line">
      {about.education.map((e) => (
        <li key={e.title} className="relative pb-10 pl-8 last:pb-0">
          <span aria-hidden className="absolute -left-[5px] top-1.5 size-[9px] rounded-full bg-accent" />
          <p className="font-mono text-xs text-muted">{e.period}</p>
          <h3 className="mt-1 text-lg font-medium">{e.title}</h3>
          <p className="mt-1 text-sm text-muted">{e.place}</p>
          {detail && <p className="mt-3 max-w-[60ch] leading-relaxed text-fg/80">{e.detail}</p>}
        </li>
      ))}
    </ol>
  );
}
