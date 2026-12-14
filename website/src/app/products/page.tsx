import type { Metadata } from "next";
import Link from "next/link";
import { ImagePlaceholder } from "@/components/image-placeholder";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { products, services } from "@/data/products";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "产品服务",
  description: "传泰智能提供产线智控、工业视觉质检、设备预测性维护、工厂数据平台，以及调研、部署与运维服务。",
  path: "/products/",
});

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="产品服务"
        title="面向产线的软件与交付服务"
        description="产品按现场对象划分。客户可以从单一能力开始，也可以在同一项目中组合部署。"
      />
      <section className="mx-auto max-w-6xl space-y-8 px-4 py-16 md:px-6">
        {products.map((product, index) => (
          <article
            key={product.slug}
            id={product.slug}
            className="grid scroll-mt-24 items-center gap-6 rounded-lg border border-line p-4 md:grid-cols-2 md:p-6"
          >
            <div className={index % 2 === 1 ? "md:order-2" : undefined}>
              <div className="overflow-hidden rounded-md border border-line">
                {/* 产品详情图片占位：替换为该产品的界面或应用现场照片。 */}
                <ImagePlaceholder label={product.imageHint} className="aspect-[16/10]" />
              </div>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-ink">{product.name}</h2>
              <p className="mt-3 text-sm leading-7 text-body">{product.summary}</p>
              <ul className="mt-4 space-y-2 text-sm text-ink">
                {product.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <SectionHeading eyebrow="服务方式" title="从调研到运维" />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {services.map((item) => (
              <Card key={item.title}>
                <CardHeader>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
          <div className="mt-8">
            <Button asChild>
              <Link href="/contact/">咨询适用方案</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
