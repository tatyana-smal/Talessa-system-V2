import type { Metadata } from "next";
import Image from "next/image";
import { draftMode } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { OG_IMAGE } from "@/config";
import { hasLocale, path } from "@/i18n/config";
import type { Lang } from "@/i18n/config";
import { blogPage } from "@/i18n/blogStrings";
import { notFoundPage } from "@/i18n/notFoundStrings";
import { getPost, getPosts, getPreviewPost, getSlugs } from "@/lib/blog";
import { fromGitHub, getGitHubToken } from "@/lib/preview";
import { fit } from "@/sections/blog/fit";
import { PostBody } from "@/sections/blog/PostBody";
import { PostGrid } from "@/sections/blog/PostGrid";
import { PostMeta } from "@/sections/blog/PostMeta";
import { Crumbs } from "@/sections/Crumbs";

// Опубліковані записи готуються заздалегідь, а невідому адресу (зокрема чернетку) сервер перевіряє
// до відповіді, щоб віддати справжній статус 404. Тому миттєву оболонку для цієї сторінки не вимагаємо
export const instant = false;

export async function generateStaticParams() {
  const slugs = await getSlugs();
  // Cache Components не приймає порожній список: без жодного запису віддаємо адресу-заглушку, вона дає 404
  return slugs.length > 0 ? slugs.map((slug) => ({ slug })) : [{ slug: "__none__" }];
}

/** У режимі превʼю — запис із чернетками, інакше лише видимий. */
async function loadPost(slug: string, lang: Lang) {
  if (!(await draftMode()).isEnabled) return getPost(slug, lang);
  const token = fromGitHub ? await getGitHubToken() : null;
  // Вхід в адмінку минув: показуємо те саме, що бачить відвідувач
  if (fromGitHub && !token) return getPost(slug, lang);
  return getPreviewPost(slug, lang, token);
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const post = hasLocale(lang) ? await loadPost(slug, lang) : null;
  if (post === "elsewhere") return {};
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
  const post = await loadPost(slug, lang);
  // запис є лише іншими мовами: перемикач мови веде до списку цієї мови
  if (post === "elsewhere") redirect(path(lang, "/blog"));
  if (!post) notFound();
  const t = blogPage[lang];
  // наступні за порядком записи, по колу
  const posts = await getPosts(lang);
  const index = posts.findIndex((item) => item.slug === slug);
  const others = [...posts.slice(index + 1), ...posts.slice(0, Math.max(index, 0))].slice(0, 3);

  return (
    <main className="mx-auto flex w-full max-w-page flex-1 flex-col px-4 pt-8 md:px-8 lg:mt-8 lg:max-w-none lg:px-article">
      <article className="mx-auto flex w-full max-w-3xl flex-col gap-6 lg:max-w-none">
        <Crumbs lang={lang} trail={[{ label: t.title, href: path(lang, "/blog") }, { label: post.title }]} />
        <header className="flex flex-col gap-4 wrap-anywhere" lang={post.textLang}>
          <h1 className="font-heading text-heading text-ink md:text-display">{post.title}</h1>
          <PostMeta lang={lang} post={post} />
        </header>
        {post.cover && (
          <Image
            src={post.cover.src}
            width={post.cover.width}
            height={post.cover.height}
            alt={post.coverAlt}
            sizes="100vw"
            preload
            unoptimized={post.cover.src.startsWith("/api/preview/")}
            className="mx-auto h-auto w-full rounded-card"
            style={fit(post.cover)}
          />
        )}
        <div lang={post.bodyLang}>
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
