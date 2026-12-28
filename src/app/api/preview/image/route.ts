import { draftMode } from "next/headers";
import { getGitHubToken, readPublicFile } from "@/lib/preview";

// SVG не віддаємо: він може містити скрипти
const types: Record<string, string> = {
  webp: "image/webp",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  gif: "image/gif",
  avif: "image/avif",
};

/** Картинки запису в превʼю: свіжі з GitHub, ще до деплою. Поза превʼю адреса не існує. */
export async function GET(request: Request) {
  const notFound = new Response("Not Found", { status: 404 });
  // адресу читаємо першою: інакше Next зібрав би відповідь «404» наперед як статичну
  const src = new URL(request.url).searchParams.get("path") ?? "";
  if (!(await draftMode()).isEnabled) return notFound;

  const type = types[src.split(".").pop()?.toLowerCase() ?? ""];
  const token = await getGitHubToken();
  if (!type || !token || !src.startsWith("/images/work/") || src.split("/").includes("..")) return notFound;

  const file = await readPublicFile(src, token);
  if (!file) return notFound;
  return new Response(file, {
    headers: { "Content-Type": type, "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" },
  });
}
