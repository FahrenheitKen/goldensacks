import Link from "next/link";
import { absoluteUrl } from "@/lib/site";

export type Crumb = { name: string; href?: string };

/**
 * Visible breadcrumb trail plus the matching BreadcrumbList JSON-LD.
 * The final item is treated as the current page.
 */
export default function Breadcrumbs({
  items,
  className = "",
}: {
  items: Crumb[];
  className?: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      ...(item.href ? { item: absoluteUrl(item.href) } : {}),
    })),
  };

  return (
    <>
      <nav aria-label="Breadcrumb" className={`text-sm ${className}`}>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-ink/55">
          {items.map((item, i) => {
            const last = i === items.length - 1;
            return (
              <li key={`${item.name}-${i}`} className="flex items-center gap-2">
                {item.href && !last ? (
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-gold"
                  >
                    {item.name}
                  </Link>
                ) : (
                  <span
                    className={last ? "font-medium text-ink/80" : undefined}
                    aria-current={last ? "page" : undefined}
                  >
                    {item.name}
                  </span>
                )}
                {!last && <span aria-hidden className="text-ink/30">/</span>}
              </li>
            );
          })}
        </ol>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
