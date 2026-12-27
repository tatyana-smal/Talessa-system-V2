import Image from "next/image";
import Link from "next/link";
import { path } from "@/i18n/config";
import type { Lang } from "@/i18n/config";
import { blogPage } from "@/i18n/blogStrings";
import type { PostSummary } from "@/lib/blog";
import { PostMeta } from "./PostMeta";

/**
 * Картки записів: одна колонка на телефоні, дві від 768 px, три від 1024 px.
 * Уся картка клікабельна: посилання в назві розтягнуте на неї.
 */
export function PostGrid({ lang, posts, heading: Heading }: { lang: Lang; posts: PostSummary[]; heading: "h2" | "h3" }) {
  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <li key={post.slug} className="min-w-0">
          <article className="relative flex h-full flex-col overflow-hidden rounded-card border border-frame bg-surface has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink hover:shadow-card">
            {post.cover && (
              // обкладинка будь-якої пропорції заповнює кадр 5:4 і обрізається по краях
              <Image
                src={post.cover.src}
                width={post.cover.width}
                height={post.cover.height}
                alt={post.coverAlt}
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="aspect-cover w-full object-cover"
              />
            )}
            <div className="flex flex-col gap-3 p-6 wrap-anywhere" lang="uk">
              <Heading className="font-heading text-lead text-ink">
                <Link href={path(lang, `/blog/${post.slug}`)} className="outline-none after:absolute after:inset-0">
                  {post.title}
                </Link>
              </Heading>
              <PostMeta post={post} tagsLabel={blogPage[lang].tags} />
              {post.summary && <p className="text-body text-ink">{post.summary}</p>}
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
