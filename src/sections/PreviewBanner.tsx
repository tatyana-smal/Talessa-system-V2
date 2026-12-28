import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { buttonClasses } from "@/components/Button";
import { previewBanner } from "@/i18n/blogStrings";
import { path } from "@/i18n/config";
import type { Lang } from "@/i18n/config";

/** Плашка режиму превʼю з кнопкою виходу. Відвідувачі її не бачать. */
export async function PreviewBanner({ lang }: { lang: Lang }) {
  if (!(await draftMode()).isEnabled) return null;
  const t = previewBanner[lang];

  async function exitPreview() {
    "use server";
    (await draftMode()).disable();
    redirect(path(lang, "/blog"));
  }

  return (
    <aside className="fixed inset-x-0 bottom-0 z-50 flex flex-wrap items-center justify-center gap-4 border-t border-line bg-surface px-4 py-3">
      <p className="text-body text-ink">{t.text}</p>
      <form action={exitPreview}>
        <button type="submit" className={buttonClasses("secondary", "md")}>
          {t.exit}
        </button>
      </form>
    </aside>
  );
}
