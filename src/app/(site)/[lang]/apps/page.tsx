import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { hasLocale, path } from "@/i18n/config";
import { footer, header, home } from "@/i18n/strings";
import { apps, DevBadge } from "@/sections/Apps";
import { Crumbs } from "@/sections/Crumbs";

export async function generateMetadata({ params }: PageProps<"/[lang]/apps">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return { title: header[lang].apps, description: footer[lang].tagline };
}

/** Сторінка «Застосунки»: ті самі три застосунки, що на головній, картками як у блозі. */
export default async function AppsPage({ params }: PageProps<"/[lang]/apps">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const title = header[lang].apps;
  const t = home[lang];

  return (
    <main className="mx-auto flex w-full max-w-page flex-1 flex-col gap-6 px-4 pt-8 md:px-8 lg:mt-8">
      <Crumbs lang={lang} trail={[{ label: title }]} />
      <h1 className="font-heading text-display text-ink">{title}</h1>
      <ul className="grid grid-cols-1 justify-center gap-12 md:grid-cols-2 lg:grid-cols-3">
        {apps.map((app) => (
          <li key={app.key} className="mx-auto w-full max-w-blog-card min-w-0">
            <article
              className={`relative flex h-full flex-col overflow-hidden rounded-card border border-frame bg-surface ${
                app.href
                  ? "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink hover:shadow-card"
                  : ""
              }`}
            >
              <Image
                src={app.image}
                alt=""
                sizes="(min-width: 448px) 400px, 100vw"
                className="aspect-blog-cover w-full object-cover"
              />
              <div className="flex flex-col gap-3 p-6 wrap-anywhere">
                <h2 className="font-heading text-lead font-semibold text-ink">
                  {app.href ? (
                    <Link href={path(lang, app.href)} className="outline-none after:absolute after:inset-0">
                      {t.apps[app.key]}
                    </Link>
                  ) : (
                    t.apps[app.key]
                  )}
                </h2>
                {/* бірка в тексті стоїть після назви, а видно її в куті фото */}
                <DevBadge lang={lang} sizes="(min-width: 448px) 200px, 50vw" className="pointer-events-none absolute top-4 right-4 h-auto w-1/2 object-contain object-right" />
              </div>
            </article>
          </li>
        ))}
      </ul>
    </main>
  );
}
