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
  description: "新闻栏目说明。产品宣传页未提供新闻稿。",
  path: "/news/",
});

export default function NewsPage() {
  const articles = [...newsArticles].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <>
      <PageHero eyebrow="新闻动态" title="新闻内容待更新" description="宣传页未包含新闻稿。正式新闻确认前，本栏目只保留说明。" />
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
