import type { Metadata } from "next";
import Link from "next/link";
import { ContactSection } from "@/components/contact-section";
import { ProductImage } from "@/components/product-image";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { advantages } from "@/data/advantages";
import { cases } from "@/data/cases";
import { getLatestNews } from "@/data/news";
import { products } from "@/data/products";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: siteConfig.name,
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  const latestNews = getLatestNews(3);

  return (
    <>
      <section className="border-b border-line bg-[linear-gradient(180deg,#f7f9fc_0%,#ffffff_100%)]">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:px-6 md:py-24">
          <div>
            <p className="text-sm font-medium text-primary">{siteConfig.legalName}</p>
            <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-ink md:text-5xl">
              油田压裂、分层注水与井下测试产品
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-body">
              {siteConfig.description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/products/">查看产品服务</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/contact/">预约沟通</Link>
              </Button>
            </div>
          </div>
          <div className="overflow-hidden rounded-lg border border-line">
            {/* 首页主视觉使用注采联动宣传页示意图。替换时覆盖 public/images/products/injection-production.jpg。 */}
            <ProductImage
              src="/images/products/injection-production.jpg"
              alt="智能注采联动整体解决方案示意图"
              hint="智能注采联动整体解决方案示意图"
              className="aspect-[4/3] min-h-64"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
        <SectionHeading
          eyebrow="核心优势"
          title="宣传页中的产品能力"
          description="以下表述摘自压裂滑套、分层注水与注采联动宣传页。"
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {advantages.map((item, index) => (
            <Card key={item.title} className="transition-colors duration-200 hover:border-primary/30">
              <CardHeader>
                <p className="text-sm font-medium text-primary">0{index + 1}</p>
                <CardTitle className="mt-2">{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="产品服务"
              title="五类油田产品与方案"
              description="产品介绍来自对应宣传页，可分别查看参数、特点与适用场景。"
            />
            <Button asChild variant="outline">
              <Link href="/products/">全部产品</Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {products.map((product) => (
              <Card key={product.slug} className="overflow-hidden">
                <div className="border-b border-line">
                  <ProductImage
                    src={product.image}
                    alt={product.imageAlt}
                    hint={product.imageHint}
                    className="aspect-[16/7] min-h-36"
                  />
                </div>
                <CardHeader>
                  <CardTitle>{product.name}</CardTitle>
                  <CardDescription>{product.tagline}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href={`/products/${product.slug}/`} className="text-sm font-medium text-primary hover:underline">
                    了解详情
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
        <SectionHeading
          eyebrow="现场应用"
          title="宣传页记载的应用效果"
          description="以下内容摘自智能注采联动整体解决方案宣传页。"
        />
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {cases.map((item) => (
            <Card key={item.title} className="overflow-hidden">
              <div className="border-b border-line">
                <ProductImage
                  src={item.image}
                  alt={item.imageAlt}
                  hint={item.imageHint}
                  className="aspect-[16/10] min-h-36"
                />
              </div>
              <CardHeader>
                <Badge variant="outline" className="w-fit">
                  {item.industry}
                </Badge>
                <CardTitle className="mt-2">{item.title}</CardTitle>
                <CardDescription>{item.summary}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-ink">{item.result}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6 md:py-20">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="新闻动态" title="最新新闻" description="宣传页未提供新闻稿，正式稿件确认后再更新本栏目。" />
            <Button asChild variant="outline">
              <Link href="/news/">全部新闻</Link>
            </Button>
          </div>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {latestNews.map((item) => (
              <Card key={item.slug}>
                <CardHeader>
                  <div className="flex items-center gap-2 text-xs text-subtle">
                    <Badge>{item.category}</Badge>
                    <time dateTime={item.date}>{item.date}</time>
                  </div>
                  <CardTitle className="mt-2 text-base leading-6">
                    <Link href={`/news/${item.slug}/`} className="hover:text-primary">
                      {item.title}
                    </Link>
                  </CardTitle>
                  <CardDescription>{item.excerpt}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
