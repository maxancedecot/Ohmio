import Link from "next/link";

export type Crumb = { name: string; href?: string };

// Fil d'Ariane visible. Le balisage schema.org correspondant est dans le JSON-LD de chaque page (breadcrumbJsonLd).
export function Crumbs({ items, label }: { items: Crumb[]; label: string }) {
  return (
    <nav className="crumbs wrap" aria-label={label}>
      <ol>
        {items.map((c, i) => (
          <li key={c.name}>
            {c.href && i < items.length - 1 ? <Link href={c.href}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
