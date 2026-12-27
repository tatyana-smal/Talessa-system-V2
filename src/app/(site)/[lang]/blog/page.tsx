import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { blogPage } from "@/i18n/blogStrings";
import { getPosts } from "@/lib/blog";
import { PostGrid } from "@/sections/blog/PostGrid";
import { Crumbs } from "@/sections/Crumbs";

export async function generateMetadata({ params }: PageProps<"/[lang]/blog">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = blogPage[lang];
  return { title: t.title, description: t.description };
}

export default async function BlogPage({ params }: PageProps<"/[lang]/blog">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = blogPage[lang];
  const posts = await getPosts();

  return (
    <main className="mx-auto flex w-full max-w-page flex-1 flex-col gap-6 px-4 pt-8 md:px-8 lg:mt-8">
      <Crumbs lang={lang} trail={[{ label: t.title }]} />
      <h1 className="font-heading text-display text-ink">{t.title}</h1>
      {posts.length > 0 ? (
        <PostGrid lang={lang} posts={posts} heading="h2" />
      ) : (
        <p className="text-body text-ink-muted">{t.empty}</p>
      )}
    </main>
  );
}
