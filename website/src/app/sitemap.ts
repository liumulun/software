import type { MetadataRoute } from "next";
import { newsArticles } from "@/data/news";
import { products } from "@/data/products";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about/", "/products/", "/news/", "/contact/", "/privacy/"];
  const pages = paths.map((path) => ({
    url: new URL(path, siteConfig.url).toString(),
    lastModified: new Date("2026-12-14"),
  }));
  const news = newsArticles.map((article) => ({
    url: new URL(`/news/${article.slug}/`, siteConfig.url).toString(),
    lastModified: new Date(article.date),
  }));
  const productPages = products.map((product) => ({
    url: new URL(`/products/${product.slug}/`, siteConfig.url).toString(),
    lastModified: new Date("2026-12-30"),
  }));
  return [...pages, ...news, ...productPages];
}
