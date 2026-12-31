"use client";

// Exposes the mouse position to its children as --mx / --my (-1 to 1, 0 = center or mouse away).
// The movement itself is CSS (.drift in globals.css), switched off on touch screens and for reduced motion.
export default function PointerArea({ className, children }: { className?: string; children: React.ReactNode }) {
  const set = (el: HTMLElement, x: number, y: number) => {
    el.style.setProperty("--mx", x.toFixed(3));
    el.style.setProperty("--my", y.toFixed(3));
  };
  return (
    <div className={className} onPointerLeave={(e) => set(e.currentTarget, 0, 0)}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        set(e.currentTarget, ((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
      }}>
      {children}
    </div>
  );
}
