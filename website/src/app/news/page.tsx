import type { Metadata } from "next";
import Link from "next/link";
import { ImagePlaceholder } from "@/components/image-placeholder";
import { PageHero } from "@/components/page-hero";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { newsArticles } from "@/data/news";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "新闻动态",
  description: "传泰智能的产品更新、服务安排与现场实践说明。",
  path: "/news/",
});

export default function NewsPage() {
  const articles = [...newsArticles].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <>
      <PageHero eyebrow="新闻动态" title="产品与服务更新" description="以下内容用于展示新闻列表与详情结构，发布前请替换为正式稿件。" />
      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-16 md:px-6">
        {articles.map((article) => (
          <Card key={article.slug} className="overflow-hidden md:grid md:grid-cols-[240px_1fr]">
            <div className="border-b border-line md:border-b-0 md:border-r">
              {/* 新闻列表封面占位：替换为该文章配图。 */}
              <ImagePlaceholder label={article.imageHint} className="h-full min-h-40" />
            </div>
            <CardHeader>
              <div className="flex items-center gap-2 text-xs text-subtle">
                <Badge>{article.category}</Badge>
                <time dateTime={article.date}>{article.date}</time>
              </div>
              <CardTitle className="mt-1">
                <Link href={`/news/${article.slug}/`} className="hover:text-primary">
                  {article.title}
                </Link>
              </CardTitle>
              <CardDescription>{article.excerpt}</CardDescription>
              <Link href={`/news/${article.slug}/`} className="mt-2 text-sm font-medium text-primary hover:underline">
                阅读全文
              </Link>
            </CardHeader>
          </Card>
        ))}
      </section>
    </>
  );
}
