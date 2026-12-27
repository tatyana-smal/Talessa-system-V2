import type { PostSummary } from "@/lib/blog";

/** Роль, рік і теги запису: однакові на картці й на сторінці запису. */
export function PostMeta({ post, tagsLabel }: { post: PostSummary; tagsLabel: string }) {
  const facts = [post.role, post.year].filter(Boolean).join(" · ");
  return (
    <>
      {facts && <p className="text-caption text-ink-muted">{facts}</p>}
      {post.tags.length > 0 && (
        <ul aria-label={tagsLabel} className="flex flex-wrap gap-2">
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
