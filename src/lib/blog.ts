import { readFile } from "node:fs/promises";
import path from "node:path";
import Markdoc from "@markdoc/markdoc";
import type { RenderableTreeNode } from "@markdoc/markdoc";
import { createReader } from "@keystatic/core/reader";
import { cacheLife } from "next/cache";
import sharp from "sharp";
import keystaticConfig from "../../keystatic.config";

/*
 * Записи блогу з Keystatic для сайту. Назовні виходять лише видимі записи:
 * `published` і `scheduled` з датою не пізніше сьогодні. Чернетки відсіюються тут,
 * тому їх не бачить ні список, ні generateStaticParams, ні пряма адреса.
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

/** `null`, якщо файлу немає або це не картинка: сторінка тоді показує запис без неї. */
async function picture(src: string | null): Promise<Picture | null> {
  if (!src?.startsWith("/")) return null;
  const publicDir = path.join(process.cwd(), "public");
  try {
    const file = path.join(publicDir, decodeURIComponent(src));
    if (!file.startsWith(publicDir + path.sep)) return null;
    // Читаємо в пам'ять: за шляхом sharp тримає файл відкритим, і на Windows адмінка не може його замінити
    const { width, height, orientation } = await sharp(await readFile(file)).metadata();
    if (!width || !height) return null;
    // EXIF-орієнтації 5–8 повертають картинку на бік
    return orientation && orientation >= 5 ? { src, width: height, height: width } : { src, width, height };
  } catch (error) {
    console.error(`Blog: cannot read image ${src}`, error);
    return null;
  }
}

async function summarize(slug: string, entry: Entry): Promise<PostSummary> {
  return {
    slug,
    title: entry.title,
    type: entry.type,
    // рік проєкту з адмінки, а якщо поле порожнє, то рік дати публікації
    year: entry.year ? String(entry.year) : (entry.status.date?.slice(0, 4) ?? ""),
    tags: entry.tags.map((tag) => tag.trim()).filter(Boolean),
    summary: entry.summary,
    cover: await picture(entry.cover),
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
async function body(entry: Entry): Promise<RenderableTreeNode> {
  const { node } = typeof entry.content === "function" ? await entry.content() : entry.content;
  for (const child of node.walk()) {
    if (child.type !== "image") continue;
    const size = await picture(child.attributes.src);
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
  if (!found) return null;
  const { entry } = found;
  return {
    ...(await summarize(slug, entry)),
    seoTitle: entry.seoTitle,
    metaDescription: entry.metaDescription,
    ogImage: await picture(entry.ogImage),
    body: await body(entry),
  };
}
