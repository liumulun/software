import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about/", "/products/", "/news/", "/contact/", "/privacy/"];
  const pages = paths.map((path) => ({
    url: new URL(path, siteConfig.url).toString(),
    lastModified: new Date("2026-12-31"),
  }));
  const productPages = products.map((product) => ({
    url: new URL(`/products/${product.slug}/`, siteConfig.url).toString(),
    lastModified: new Date("2026-12-31"),
  }));
  return [...pages, ...productPages];
}
