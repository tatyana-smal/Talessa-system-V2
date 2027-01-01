import Image from "next/image";
import Link from "next/link";
import { path } from "@/i18n/config";
import type { Lang } from "@/i18n/config";
import type { PostSummary } from "@/lib/blog";
import { PostMeta } from "./PostMeta";

/**
 * Картки записів: одна колонка на телефоні, дві від 768 px, три від 1024 px,
 * не ширші за 400 px, по центру, з проміжком 48 px.
 * Уся картка клікабельна: посилання в назві розтягнуте на неї.
 */
export function PostGrid({ lang, posts, heading: Heading }: { lang: Lang; posts: PostSummary[]; heading: "h2" | "h3" }) {
  return (
    <ul className="grid grid-cols-1 justify-center gap-12 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <li key={post.slug} className="mx-auto w-full max-w-blog-card min-w-0">
          <article className="relative flex h-full flex-col overflow-hidden lg:min-h-blog-card-height rounded-card border border-frame bg-surface has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink hover:shadow-card">
            {post.cover && (
              // обкладинка будь-якої пропорції заповнює кадр 20:17 і обрізається по краях
              <Image
                src={post.cover.src}
                width={post.cover.width}
                height={post.cover.height}
                alt={post.coverAlt}
                sizes="(min-width: 448px) 400px, 100vw"
                className="aspect-blog-cover w-full object-cover"
              />
            )}
            <div className="flex flex-col gap-3 p-6 wrap-anywhere" lang={post.textLang}>
              <Heading className="font-heading text-lead font-semibold text-ink">
                <Link href={path(lang, `/blog/${post.slug}`)} className="outline-none after:absolute after:inset-0">
                  {post.title}
                </Link>
              </Heading>
              <PostMeta lang={lang} post={post} />
              {post.summary && <p className="text-body text-ink">{post.summary}</p>}
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
