import type { Faq as FaqItem } from "@/content/service-content";

// Questions fréquentes, ouvertes au clic. Le texte reste dans le HTML : Google le lit même replié.
export function Faq({ title, items }: { title: string; items: FaqItem[] }) {
  if (!items.length) return null;
  return (
    <div className="faq">
      <h2 className="h-m">{title}</h2>
      {items.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}
