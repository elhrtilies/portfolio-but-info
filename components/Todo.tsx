// Visible placeholder so missing content is never silently invented.
export default function Todo({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-2xl border border-dashed border-fg/20 px-5 py-4 text-sm leading-relaxed text-muted">
      <span className="mr-2 font-mono text-xs text-fg/70">À compléter :</span>{children}
    </p>
  );
}
