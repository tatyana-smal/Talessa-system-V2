import { readFile } from "node:fs/promises";
import path from "node:path";
import { cache } from "react";
import Markdoc from "@markdoc/markdoc";
import type { RenderableTreeNode } from "@markdoc/markdoc";
import { createReader } from "@keystatic/core/reader";
import { cacheLife } from "next/cache";
import sharp from "sharp";
import keystaticConfig from "../../keystatic.config";
import { defaultLang, locales } from "@/i18n/config";
import type { Lang } from "@/i18n/config";
import { previewReader, previewSrc, readPublicFile } from "./preview";

/*
 * Записи блогу з Keystatic для сайту. Назовні виходять лише видимі записи:
 * `published` і `scheduled` з датою не пізніше сьогодні. Чернетки відсіюються тут,
 * тому їх не бачить ні список, ні generateStaticParams, ні пряма адреса.
 * Виняток один: `getPreviewPost` для режиму превʼю.
 * Мови: поля запису українські, переклади лежать у `en` і `ru`; порожнє поле перекладу
 * замінюється українським.
 */

const reader = createReader(process.cwd(), keystaticConfig);

/** Картинка з `public/` і її справжні розміри з самого файлу. */
export interface Picture {
  src: string;
  width: number;
  height: number;
}

export interface PostSummary {
  slug: string;
  /** Мова назви запису: українська, якщо перекладу немає. */
  textLang: Lang;
  title: string;
  type: Entry["type"];
  year: string;
  /** Тема запису (поле Category в адмінці); порожній рядок, якщо не задана. */
  category: string;
  tags: string[];
  summary: string;
  cover: Picture | null;
  coverAlt: string;
}

export interface Post extends PostSummary {
  seoTitle: string;
  metaDescription: string;
  ogImage: Picture | null;
  /** Текст запису: дерево Markdoc у вигляді звичайних об'єктів (щоб його можна було кешувати). */
  body: RenderableTreeNode;
  bodyLang: Lang;
}

type Entry = Awaited<ReturnType<typeof reader.collections.blog.all>>[number]["entry"];

/** Сьогоднішня дата `РРРР-ММ-ДД` за київським часом. */
const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Kyiv" }).format(new Date());

function isVisible({ status }: Entry) {
  if (status.status === "published") return true;
  return status.status === "scheduled" && status.date !== null && status.date <= today();
}

/** Чи показувати запис у цій версії сайту. */
const shownIn = (entry: Entry, lang: Lang) => entry.languages[lang];

/** Звідки брати байти картинки і яку адресу віддати сторінці. */
interface Source {
  read: (src: string) => Promise<Uint8Array | null>;
  url: (src: string) => string;
}

const deployed: Source = {
  async read(src) {
    const publicDir = path.join(process.cwd(), "public");
    const file = path.join(publicDir, decodeURIComponent(src));
    if (!file.startsWith(publicDir + path.sep)) return null;
    // Читаємо в пам'ять: за шляхом sharp тримає файл відкритим, і на Windows адмінка не може його замінити
    return readFile(file);
  },
  url: (src) => src,
};

/** `null`, якщо файлу немає або це не картинка: сторінка тоді показує запис без неї. */
async function picture(src: string | null, source: Source): Promise<Picture | null> {
  if (!src?.startsWith("/")) return null;
  try {
    const bytes = await source.read(src);
    if (!bytes) return null;
    const { width, height, orientation } = await sharp(bytes).metadata();
    if (!width || !height) return null;
    const url = source.url(src);
    // EXIF-орієнтації 5–8 повертають картинку на бік
    return orientation && orientation >= 5 ? { src: url, width: height, height: width } : { src: url, width, height };
  } catch (error) {
    console.error(`Blog: cannot read image ${src}`, error);
    return null;
  }
}

const cleanTags = (tags: readonly string[]) => tags.map((tag) => tag.trim()).filter(Boolean);

async function summarize(slug: string, entry: Entry, lang: Lang, source = deployed): Promise<PostSummary> {
  const translated = lang === "uk" ? null : entry[lang];
  const tags = cleanTags(translated?.tags ?? []);
  return {
    slug,
    textLang: translated?.title.trim() ? lang : "uk",
    title: translated?.title.trim() || entry.title,
    type: entry.type,
    // рік проєкту з адмінки, а якщо поле порожнє, то рік дати публікації
    year: entry.year ? String(entry.year) : (entry.status.date?.slice(0, 4) ?? ""),
    category: translated?.category.trim() || entry.category.trim(),
    tags: tags.length > 0 ? tags : cleanTags(entry.tags),
    summary: translated?.summary.trim() || entry.summary,
    cover: await picture(entry.cover, source),
    coverAlt: translated?.coverAlt.trim() || entry.coverAlt,
  };
}

async function visibleEntries() {
  const all = await reader.collections.blog.all();
  return all
    .filter(({ entry }) => isVisible(entry))
    .sort((a, b) => (a.entry.order ?? Infinity) - (b.entry.order ?? Infinity) || a.slug.localeCompare(b.slug));
}

type Content = Entry["content"] | Entry["en"]["content"];

const parse = async (content: Content) => (typeof content === "function" ? await content() : content).node;

/** Текст мовою сторінки, а якщо його немає, то український. */
async function localized(entry: Entry, lang: Lang) {
  if (lang !== "uk") {
    const node = await parse(entry[lang].content);
    if (node.children.length > 0) return { node, bodyLang: lang };
  }
  return { node: await parse(entry.content), bodyLang: "uk" as const };
}

/** Текст запису з розмірами картинок, доданими з файлів. */
async function body(node: Awaited<ReturnType<typeof parse>>, source: Source): Promise<RenderableTreeNode> {
  for (const child of node.walk()) {
    if (child.type !== "image") continue;
    const size = await picture(child.attributes.src, source);
    if (size) child.attributes.src = size.src;
    child.attributes.width = size?.width;
    child.attributes.height = size?.height;
  }
  const tree = Markdoc.transform(node, {
    nodes: {
      image: {
        ...Markdoc.nodes.image,
        attributes: { ...Markdoc.nodes.image.attributes, width: { type: Number }, height: { type: Number } },
      },
    },
  });
  return JSON.parse(JSON.stringify(tree));
}

async function fullPost(slug: string, entry: Entry, lang: Lang, source = deployed): Promise<Post> {
  const { node, bodyLang } = await localized(entry, lang);
  return {
    ...(await summarize(slug, entry, lang, source)),
    seoTitle: entry.seoTitle,
    metaDescription: entry.metaDescription,
    ogImage: await picture(entry.ogImage, source),
    body: await body(node, source),
    bodyLang,
  };
}

// У розробці правки з адмінки видно після оновлення сторінки; на сайті список перечитується щогодини,
// тому запланований запис з'являється без нової публікації
const life = process.env.NODE_ENV === "development" ? { revalidate: 1, expire: 300 } : { revalidate: 3600, expire: 86400 };

/** Адреси всіх видимих записів, будь-якою мовою. */
export async function getSlugs(): Promise<string[]> {
  "use cache";
  cacheLife(life);
  return (await visibleEntries()).map(({ slug }) => slug);
}

export async function getPosts(lang: Lang): Promise<PostSummary[]> {
  "use cache";
  cacheLife(life);
  const entries = (await visibleEntries()).filter(({ entry }) => shownIn(entry, lang));
  return Promise.all(entries.map(({ slug, entry }) => summarize(slug, entry, lang)));
}

/** `"elsewhere"`: запис є, але не в цій мовній версії. */
export async function getPost(slug: string, lang: Lang): Promise<Post | "elsewhere" | null> {
  "use cache";
  cacheLife(life);
  const found = (await visibleEntries()).find((post) => post.slug === slug);
  if (!found) return null;
  return shownIn(found.entry, lang) ? fullPost(slug, found.entry, lang) : "elsewhere";
}

async function previewEntry(slug: string, token: string | null) {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  return (await previewReader(token).collections.blog.read(slug)) as Entry | null;
}

/** Перша мова, у якій показується запис: з неї починається превʼю. */
export async function getPreviewLang(slug: string, token: string | null): Promise<Lang> {
  const entry = await previewEntry(slug, token);
  return (entry && locales.find((lang) => shownIn(entry, lang))) || defaultLang;
}

/** Запис із будь-яким статусом, свіжий і без кешу. Викликати лише в режимі превʼю. */
export const getPreviewPost = cache(
  async (slug: string, lang: Lang, token: string | null): Promise<Post | "elsewhere" | null> => {
    const entry = await previewEntry(slug, token);
    if (!entry) return null;
    if (!shownIn(entry, lang)) return "elsewhere";
    return fullPost(slug, entry, lang, { read: (src) => readPublicFile(src, token), url: previewSrc });
  },
);
