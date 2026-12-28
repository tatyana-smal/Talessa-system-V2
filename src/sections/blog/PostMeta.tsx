import { blogPage, postTypes } from "@/i18n/blogStrings";
import type { Lang } from "@/i18n/config";
import type { PostSummary } from "@/lib/blog";

/** Вид, рік і теги запису: однакові на картці й на сторінці запису. */
export function PostMeta({ lang, post }: { lang: Lang; post: PostSummary }) {
  const facts = [postTypes[lang][post.type], post.year].filter(Boolean).join(" · ");
  return (
    <>
      {/* назва виду йде мовою інтерфейсу, а не мовою тексту запису */}
      <p lang={lang} className="text-caption text-ink-muted">
        {facts}
      </p>
      {post.tags.length > 0 && (
        <ul aria-label={blogPage[lang].tags} className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <li key={tag} className="rounded-control border border-ink-muted px-3 text-caption text-ink">
              {tag}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
