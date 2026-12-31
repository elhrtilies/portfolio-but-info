import { about } from "@/data/content";

// Education shared by the home page (compact) and /a-propos/ (with details).
export default function Timeline({ detail = false }: { detail?: boolean }) {
  return (
    <ol className="divide-y divide-line border-y border-line">
      {about.education.map((e) => (
        <li key={e.title} className="grid gap-x-8 gap-y-1 py-6 sm:grid-cols-[8rem_1fr]">
          <p className="font-semibold tabular-nums text-terracotta">{e.period}</p>
          <div>
            <h3 className="text-xl">{e.title}</h3>
            <p className="mt-1 text-muted">{e.place}</p>
            {detail && <p className="mt-3 max-w-[60ch] leading-relaxed">{e.detail}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
