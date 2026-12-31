import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
};

/** 为各页面生成 title、description 与 Open Graph 信息。 */
export function pageMetadata({ title, description, path }: PageMetaInput): Metadata {
  const url = new URL(path, siteConfig.url).toString();
  const fullTitle = title === siteConfig.name ? `${siteConfig.name} | ${siteConfig.tagline}` : `${title} | ${siteConfig.name}`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.legalName,
      locale: "zh_CN",
      type: "website",
      images: [
        {
          // 替换分享图：将 public/og-placeholder.svg 换成 1200×630 的正式图片，并同步修改此处路径。
          url: "/og-placeholder.svg",
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} 分享图占位`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/og-placeholder.svg"],
    },
  };
}
