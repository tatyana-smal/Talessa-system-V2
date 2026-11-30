import { Breadcrumbs } from "@/components/Breadcrumbs";
import type { BreadcrumbItem } from "@/components/Breadcrumbs";
import { header } from "@/i18n/strings";
import { path } from "@/i18n/config";
import type { Lang } from "@/i18n/config";

/** Крихти сторінки сайту: «Головна» додається сама, `trail` — усе, що після неї. */
export function Crumbs({ lang, trail, className }: { lang: Lang; trail: BreadcrumbItem[]; className?: string }) {
  const t = header[lang];
  return (
    <Breadcrumbs
      label={t.breadcrumbs}
      items={[{ label: t.home, href: path(lang) }, ...trail]}
      className={className}
    />
  );
}
