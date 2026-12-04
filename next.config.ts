import type { NextConfig } from "next";

// GitHub Pages(https://minsungchu.github.io/homepage-david/)용 정적 export.
// 정적 export는 cacheComponents·이미지 최적화를 지원하지 않는다.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: "/homepage-david",
  images: { unoptimized: true },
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
