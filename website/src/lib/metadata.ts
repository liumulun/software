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
          url: "/images/brand/og.png",
          width: 1200,
          height: 630,
          alt: `${siteConfig.legalName}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: ["/images/brand/og.png"],
    },
  };
}
