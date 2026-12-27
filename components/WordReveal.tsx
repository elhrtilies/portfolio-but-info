type Props = { text: string; as?: "h1" | "p"; className?: string; start?: number };

// Word-by-word reveal, triggered by the shared RevealObserver. Words are server-rendered, so text stays readable without JS.
export default function WordReveal({ text, as: Tag = "p", className = "", start = 0 }: Props) {
  return (
    <Tag className={`word-reveal ${className}`}>
      <span className="sr-only">{text}</span>
      {text.split(" ").map((w, i) => (
        <span key={i} aria-hidden className="word-reveal__word" style={{ "--word-index": start + i } as React.CSSProperties}>
          {w}{" "}
        </span>
      ))}
    </Tag>
  );
}
