import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { OG_IMAGE } from "@/config";
import { hasLocale, path } from "@/i18n/config";
import { blogPage } from "@/i18n/blogStrings";
import { notFoundPage } from "@/i18n/notFoundStrings";
import { getPost, getPosts } from "@/lib/blog";
import { fit } from "@/sections/blog/fit";
import { PostBody } from "@/sections/blog/PostBody";
import { PostGrid } from "@/sections/blog/PostGrid";
import { PostMeta } from "@/sections/blog/PostMeta";
import { Crumbs } from "@/sections/Crumbs";

// Опубліковані записи готуються заздалегідь, а невідому адресу (зокрема чернетку) сервер перевіряє
// до відповіді, щоб віддати справжній статус 404. Тому миттєву оболонку для цієї сторінки не вимагаємо
export const instant = false;

export async function generateStaticParams() {
  const posts = await getPosts();
  // Cache Components не приймає порожній список: без жодного запису віддаємо адресу-заглушку, вона дає 404
  return posts.length > 0 ? posts.map(({ slug }) => ({ slug })) : [{ slug: "__none__" }];
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const post = hasLocale(lang) ? await getPost(slug) : null;
  if (!post) return hasLocale(lang) ? { title: notFoundPage[lang].crumb } : {};
  const { title, summary: description, ogImage } = post;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      siteName: "Talessa",
      images: [ogImage ? { url: ogImage.src, width: ogImage.width, height: ogImage.height } : OG_IMAGE],
    },
  };
}

export default async function PostPage({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const post = await getPost(slug);
  if (!post) notFound();
  const t = blogPage[lang];
  // наступні за порядком записи, по колу
  const posts = await getPosts();
  const index = posts.findIndex((item) => item.slug === slug);
  const others = [...posts.slice(index + 1), ...posts.slice(0, Math.max(index, 0))].slice(0, 3);

  return (
    <main className="mx-auto flex w-full max-w-page flex-1 flex-col px-4 pt-8 md:px-8 lg:mt-8">
      <article className="mx-auto flex w-full max-w-3xl flex-col gap-6">
        <Crumbs lang={lang} trail={[{ label: t.title, href: path(lang, "/blog") }, { label: post.title }]} />
        <header className="flex flex-col gap-4 wrap-anywhere" lang="uk">
          <h1 className="font-heading text-heading text-ink md:text-display">{post.title}</h1>
          <PostMeta post={post} tagsLabel={t.tags} />
        </header>
        {post.cover && (
          <Image
            src={post.cover.src}
            width={post.cover.width}
            height={post.cover.height}
            alt={post.coverAlt}
            sizes="(min-width: 800px) 768px, 100vw"
            preload
            className="mx-auto h-auto w-full rounded-card"
            style={fit(post.cover)}
          />
        )}
        <div lang="uk">
          <PostBody tree={post.body} />
        </div>
      </article>
      {others.length > 0 && (
        <section aria-labelledby="other-posts" className="mt-section flex flex-col gap-6">
          <h2 id="other-posts" className="font-heading text-heading text-ink">
            {t.others}
          </h2>
          <PostGrid lang={lang} posts={others} heading="h3" />
        </section>
      )}
    </main>
  );
}
