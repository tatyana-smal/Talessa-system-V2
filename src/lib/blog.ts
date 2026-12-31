import { readFile } from "node:fs/promises";
import path from "node:path";
import { cache } from "react";
import Markdoc from "@markdoc/markdoc";
import type { RenderableTreeNode } from "@markdoc/markdoc";
import { createReader } from "@keystatic/core/reader";
import { cacheLife } from "next/cache";
import sharp from "sharp";
import keystaticConfig from "../../keystatic.config";
import { previewReader, previewSrc, readPublicFile } from "./preview";

/*
 * Записи блогу з Keystatic для сайту. Назовні виходять лише видимі записи:
 * `published` і `scheduled` з датою не пізніше сьогодні. Чернетки відсіюються тут,
 * тому їх не бачить ні список, ні generateStaticParams, ні пряма адреса.
 * Виняток один: `getPreviewPost` для режиму превʼю.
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
}

type Entry = Awaited<ReturnType<typeof reader.collections.blog.all>>[number]["entry"];

/** Сьогоднішня дата `РРРР-ММ-ДД` за київським часом. */
const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Kyiv" }).format(new Date());

function isVisible({ status }: Entry) {
  if (status.status === "published") return true;
  return status.status === "scheduled" && status.date !== null && status.date <= today();
}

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

async function summarize(slug: string, entry: Entry, source = deployed): Promise<PostSummary> {
  return {
    slug,
    title: entry.title,
    type: entry.type,
    // рік проєкту з адмінки, а якщо поле порожнє, то рік дати публікації
    year: entry.year ? String(entry.year) : (entry.status.date?.slice(0, 4) ?? ""),
    category: entry.category.trim(),
    tags: entry.tags.map((tag) => tag.trim()).filter(Boolean),
    summary: entry.summary,
    cover: await picture(entry.cover, source),
    coverAlt: entry.coverAlt,
  };
}

async function visibleEntries() {
  const all = await reader.collections.blog.all();
  return all
    .filter(({ entry }) => isVisible(entry))
    .sort((a, b) => (a.entry.order ?? Infinity) - (b.entry.order ?? Infinity) || a.slug.localeCompare(b.slug));
}

/** Текст запису з розмірами картинок, доданими з файлів. */
async function body(entry: Entry, source: Source): Promise<RenderableTreeNode> {
  const { node } = typeof entry.content === "function" ? await entry.content() : entry.content;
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

async function fullPost(slug: string, entry: Entry, source = deployed): Promise<Post> {
  return {
    ...(await summarize(slug, entry, source)),
    seoTitle: entry.seoTitle,
    metaDescription: entry.metaDescription,
    ogImage: await picture(entry.ogImage, source),
    body: await body(entry, source),
  };
}

// У розробці правки з адмінки видно після оновлення сторінки; на сайті список перечитується щогодини,
// тому запланований запис з'являється без нової публікації
const life = process.env.NODE_ENV === "development" ? { revalidate: 1, expire: 300 } : { revalidate: 3600, expire: 86400 };

export async function getPosts(): Promise<PostSummary[]> {
  "use cache";
  cacheLife(life);
  const entries = await visibleEntries();
  return Promise.all(entries.map(({ slug, entry }) => summarize(slug, entry)));
}

export async function getPost(slug: string): Promise<Post | null> {
  "use cache";
  cacheLife(life);
  const found = (await visibleEntries()).find((post) => post.slug === slug);
  return found ? fullPost(slug, found.entry) : null;
}

/** Запис із будь-яким статусом, свіжий і без кешу. Викликати лише в режимі превʼю. */
export const getPreviewPost = cache(async (slug: string, token: string | null): Promise<Post | null> => {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  const entry = await previewReader(token).collections.blog.read(slug);
  if (!entry) return null;
  return fullPost(slug, entry as Entry, { read: (src) => readPublicFile(src, token), url: previewSrc });
});
