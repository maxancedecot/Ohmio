import type { Rule } from "@/content/service-content";

// Rappels réglementaires, chacun avec sa source officielle. Affichés seulement s'il y en a.
export function Rules({ title, items, checkedLabel, checkedAt, binding, sourceLabel, lang }: {
  title: string; items: Rule[]; checkedLabel: string; checkedAt: string; binding: string; sourceLabel: string; lang: "fr" | "nl";
}) {
  if (!items.length) return null;
  const date = new Date(`${checkedAt}T12:00:00Z`).toLocaleDateString(lang === "fr" ? "fr-BE" : "nl-BE", { day: "numeric", month: "long", year: "numeric" });
  return (
    <div className="rules">
      <h2 className="h-m">{title}</h2>
      <ul>
        {items.map((r) => (
          <li key={r.text}>
            <p>{r.text}</p>
            <a className="rules__src" href={r.source.url} target="_blank" rel="noopener noreferrer">{sourceLabel} : {r.source.label}</a>
          </li>
        ))}
      </ul>
      <p className="rules__note">{checkedLabel} {date}. {binding}</p>
    </div>
  );
}
