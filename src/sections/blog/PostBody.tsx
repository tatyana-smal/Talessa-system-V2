import { createElement, Fragment } from "react";
import type { ReactNode } from "react";
import Image from "next/image";
import type { RenderableTreeNode, Tag } from "@markdoc/markdoc";
import { fit } from "./fit";

/** Оформлення елементів тексту запису токенами дизайн-системи. Нові теги без класу виводяться як є. */
const classes: Record<string, string> = {
  p: "text-body text-ink",
  h2: "mt-4 font-heading text-heading text-ink",
  h3: "mt-2 font-heading text-lead text-ink",
  h4: "font-heading text-title text-ink",
  h5: "font-heading text-title text-ink",
  h6: "font-heading text-title text-ink",
  ul: "flex list-disc flex-col gap-2 pl-6 text-body text-ink",
  ol: "flex list-decimal flex-col gap-2 pl-6 text-body text-ink",
  blockquote: "flex flex-col gap-3 border-l-4 border-line pl-4 italic",
  hr: "border-line",
  table: "block w-full overflow-x-auto text-body",
  th: "border border-line p-2 text-left",
  td: "border border-line p-2",
  pre: "overflow-x-auto rounded-control bg-surface p-4 text-caption",
  a: "text-ink underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
};

function render(node: RenderableTreeNode, key: number): ReactNode {
  if (node === null || typeof node !== "object") return node;
  if (Array.isArray(node)) return node.map(render);
  if (!("name" in node)) return null;
  const { name, attributes, children } = node as Tag;
  const content = children.map(render);

  if (name === "article") return <Fragment key={key}>{content}</Fragment>;

  if (name === "img") {
    const { src, alt = "", title, width, height } = attributes;
    // без розмірів (файл не знайдено чи картинка з чужої адреси) next/image не годиться
    if (!width || !height) {
      // eslint-disable-next-line @next/next/no-img-element
      return <img key={key} src={src} alt={alt} title={title} className="mx-auto my-4 h-auto max-w-full" />;
    }
    // ширша за колонку стискається, вузька лишається свого розміру, висока не виходить за екран
    return (
      <Image
        key={key}
        src={src}
        width={width}
        height={height}
        alt={alt}
        title={title}
        sizes="(min-width: 800px) 768px, 100vw"
        // оптимізатор картинок не передає cookie, тому превʼю віддає їх напряму
        unoptimized={String(src).startsWith("/api/preview/")}
        className="mx-auto my-4 h-auto w-full rounded-control"
        style={fit({ width, height })}
      />
    );
  }

  // h1 на сторінці один: назва запису
  const element = name === "h1" ? "h2" : name;
  const props: Record<string, unknown> = { key, className: classes[element] };
  if (element === "a") Object.assign(props, { href: attributes.href, title: attributes.title });
  if (element === "ol") props.start = attributes.start;
  if (element === "th" || element === "td") {
    Object.assign(props, { colSpan: attributes.colspan, rowSpan: attributes.rowspan });
  }
  return createElement(element, props, content.length ? content : undefined);
}

/** Текст і картинки запису в тому порядку, як в адмінці. */
export function PostBody({ tree }: { tree: RenderableTreeNode }) {
  return <div className="flex flex-col gap-4 wrap-anywhere">{render(tree, 0)}</div>;
}
