import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { path } from "@/i18n/config";
import { getPreviewLang } from "@/lib/blog";
import { canEdit, fromGitHub, getGitHubToken } from "@/lib/preview";

/** Посилання «Preview» з адмінки: вмикає режим превʼю (Draft Mode) і відкриває запис. */
export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug") ?? "";
  if (!/^[a-z0-9-]+$/.test(slug)) return new Response("Bad slug", { status: 400 });

  // Локальний режим працює лише на своєму комп'ютері, там входу немає
  const token = fromGitHub ? await getGitHubToken() : null;
  if (fromGitHub) {
    if (!token || !(await canEdit(token))) {
      return new Response("Щоб побачити превʼю, увійдіть в адмінку /keystatic і відкрийте посилання ще раз.", {
        status: 401,
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      });
    }
  }

  (await draftMode()).enable();
  redirect(path(await getPreviewLang(slug, token), `/blog/${slug}`));
}
