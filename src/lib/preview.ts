import { readFile } from "node:fs/promises";
import path from "node:path";
import { createReader } from "@keystatic/core/reader";
import { createGitHubReader } from "@keystatic/core/reader/github";
import { cookies } from "next/headers";
import keystaticConfig from "../../keystatic.config";

/*
 * Звідки превʼю бере чернетки. На живому сайті (GitHub-режим) — прямо з гілки main,
 * тому зміни видно ще до нового деплою; локально — з файлів проєкту.
 * Токен окремо не створюється: це cookie, яку Keystatic ставить після входу.
 */

const BRANCH = "main";
const { storage } = keystaticConfig;
/** `owner/name` у GitHub-режимі, `null` у локальному. */
const repo = storage.kind === "github" && typeof storage.repo === "string" ? storage.repo : null;

export const fromGitHub = repo !== null;

export async function getGitHubToken() {
  return (await cookies()).get("keystatic-gh-access-token")?.value ?? null;
}

const github = (url: string, token: string, accept = "application/vnd.github+json") =>
  fetch(`https://api.github.com/repos/${url}`, {
    headers: { Authorization: `Bearer ${token}`, Accept: accept },
    cache: "no-store",
  });

/** Превʼю вмикаємо лише тим, хто має право писати в репозиторій. */
export async function canEdit(token: string) {
  try {
    const res = await github(repo!, token);
    if (!res.ok) return false;
    const data: { permissions?: { push?: boolean } } = await res.json();
    return data.permissions?.push === true;
  } catch (error) {
    console.error("Preview: cannot reach GitHub", error);
    return false;
  }
}

export function previewReader(token: string | null) {
  return repo
    ? createGitHubReader(keystaticConfig, { repo: repo as `${string}/${string}`, ref: BRANCH, token: token! })
    : createReader(process.cwd(), keystaticConfig);
}

/** Файл із `public/` за адресою на сайті (`/images/work/...`); `null`, якщо його немає. */
export async function readPublicFile(src: string, token: string | null): Promise<Uint8Array<ArrayBuffer> | null> {
  const publicDir = path.join(process.cwd(), "public");
  const file = path.join(publicDir, decodeURIComponent(src));
  if (!file.startsWith(publicDir + path.sep)) return null;
  if (!repo) return new Uint8Array(await readFile(file));

  const relative = path.relative(process.cwd(), file).split(path.sep).map(encodeURIComponent).join("/");
  const res = await github(`${repo}/contents/${relative}?ref=${BRANCH}`, token!, "application/vnd.github.raw+json");
  return res.ok ? new Uint8Array(await res.arrayBuffer()) : null;
}

/** У GitHub-режимі свіжої картинки на сайті ще може не бути, тому віддаємо її через превʼю. */
export function previewSrc(src: string) {
  return repo ? `/api/preview/image?path=${encodeURIComponent(decodeURIComponent(src))}` : src;
}
