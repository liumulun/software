import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 静态导出：构建产物输出到 out/，可部署到任意静态托管。
  output: "export",
  // 静态托管通常以目录形式访问页面，例如 /about/index.html。
  trailingSlash: true,
  images: {
    // 静态导出无法使用默认图片优化服务，替换正式图片后仍保持此设置。
    unoptimized: true,
  },
  // Cache Components 与 Partial Prefetching 目前不支持静态导出。
  cacheComponents: false,
  partialPrefetching: false,
};

export default nextConfig;
