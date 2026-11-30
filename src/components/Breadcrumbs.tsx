import Link from "next/link";

export interface BreadcrumbItem {
  /** Назва сторінки чи розділу. */
  label: string;
  /** Куди веде пункт. Для останнього пункту (поточної сторінки) не потрібно. */
  href?: string;
}

export interface BreadcrumbsProps {
  /** Шлях від головної до поточної сторінки; останній пункт вважається поточним. */
  items: BreadcrumbItem[];
  /** Підпис навігації для екранних читачів («Шлях по сайту»). */
  label: string;
  /** Додаткові класи для місця на сторінці (відступи, позиція). */
  className?: string;
}

/**
 * «Хлібні крихти»: показують, де відвідувач зараз, і ведуть на рівень вище.
 * Попередні пункти — підкреслені посилання, поточна сторінка — звичайний текст з `aria-current="page"`.
 */
export function Breadcrumbs({ items, label, className = "" }: BreadcrumbsProps) {
  return (
    <nav aria-label={label} className={`font-body text-body ${className}`.trim()}>
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => {
          const current = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {index > 0 && (
                <span aria-hidden="true" className="text-ink-muted">
                  ›
                </span>
              )}
              {current || !item.href ? (
                <span aria-current={current ? "page" : undefined} className={current ? "text-ink" : "text-ink-muted"}>
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="text-ink-muted underline underline-offset-4 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
