import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";

// У GitHub-режимі поза розробкою makeRouteHandler без цих змінних кидає помилку вже під час збірки
const ready =
  process.env.NODE_ENV === "development" ||
  Boolean(
    process.env.KEYSTATIC_GITHUB_CLIENT_ID &&
      process.env.KEYSTATIC_GITHUB_CLIENT_SECRET &&
      process.env.KEYSTATIC_SECRET,
  );

const notConfigured = async () =>
  new Response("Keystatic is not configured: the KEYSTATIC environment variables are missing.", {
    status: 503,
  });

export const { GET, POST } = ready
  ? makeRouteHandler({ config })
  : { GET: notConfigured, POST: notConfigured };
