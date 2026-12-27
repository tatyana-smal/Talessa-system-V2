import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Адмінка замінює картинку під тією самою назвою, тому стиснуту копію не тримаємо годинами
  images: { minimumCacheTTL: 60 },
  // Сторінки блогу перечитують записи й картинки з диска вже на сервері (Vercel)
  outputFileTracingIncludes: { "/**": ["./content/**/*", "./public/images/work/**/*"] },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
