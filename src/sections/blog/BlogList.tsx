"use client";

import { useState } from "react";
import { FormField } from "@/components/FormField";
import { blogPage } from "@/i18n/blogStrings";
import type { Lang } from "@/i18n/config";
import type { PostSummary } from "@/lib/blog";
import { PostGrid } from "./PostGrid";

/**
 * Список записів із фільтром за категорією. Варіанти списку беруться з самих записів,
 * тому нова категорія з адмінки з'являється у фільтрі сама.
 */
export function BlogList({ lang, posts }: { lang: Lang; posts: PostSummary[] }) {
  const t = blogPage[lang];
  const [category, setCategory] = useState("");
  const categories = [...new Set(posts.map((post) => post.category).filter(Boolean))].sort((a, b) =>
    a.localeCompare(b, "uk"),
  );
  // вибрана категорія могла зникнути після оновлення записів: тоді знову показуємо всі
  const selected = categories.includes(category) ? category : "";

  return (
    <>
      {categories.length > 0 && (
        <div className="w-full max-w-blog-card">
          <FormField
            label={t.filter}
            value={selected}
            onChange={(event) => setCategory(event.target.value)}
            options={[{ value: "", label: t.allCategories }, ...categories.map((name) => ({ value: name, label: name }))]}
          />
        </div>
      )}
      <PostGrid lang={lang} posts={selected ? posts.filter((post) => post.category === selected) : posts} heading="h2" />
    </>
  );
}
