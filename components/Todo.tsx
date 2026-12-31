// Visible placeholder so missing content is never silently invented.
export default function Todo({ children }: { children: React.ReactNode }) {
  return (
    <p className="border-2 border-dashed border-terracotta px-5 py-4 leading-relaxed">
      <span className="mr-2 font-semibold text-terracotta">À compléter :</span>{children}
    </p>
  );
}
