import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ImagePlaceholder } from "@/components/image-placeholder";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getNewsBySlug, newsArticles } from "@/data/news";
import { pageMetadata } from "@/lib/metadata";

type NewsDetailProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return newsArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: NewsDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getNewsBySlug(slug);
  if (!article) {
    return pageMetadata({
      title: "新闻未找到",
      description: "未找到对应的新闻内容。",
      path: `/news/${slug}/`,
    });
  }

  return pageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/news/${article.slug}/`,
  });
}

export default async function NewsDetailPage({ params }: NewsDetailProps) {
  const { slug } = await params;
  const article = getNewsBySlug(slug);
  if (!article) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-14 md:px-6 md:py-16">
      <div className="flex items-center gap-2 text-xs text-subtle">
        <Badge>{article.category}</Badge>
        <time dateTime={article.date}>{article.date}</time>
      </div>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-ink">{article.title}</h1>
      <p className="mt-4 text-base leading-7 text-body">{article.excerpt}</p>
      <div className="mt-8 overflow-hidden rounded-lg border border-line">
        {/* 新闻详情封面占位：替换为该文章正式配图。 */}
        <ImagePlaceholder label={article.imageHint} className="aspect-[16/8]" />
      </div>
      <div className="mt-8 space-y-4 text-base leading-8 text-body">
        {article.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <div className="mt-10">
        <Button asChild variant="outline">
          <Link href="/news/">返回新闻列表</Link>
        </Button>
      </div>
    </article>
  );
}
