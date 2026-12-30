import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { ProductImage } from "@/components/product-image";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "产品服务",
  description: `${siteConfig.legalName}提供无级全通径压裂智能滑套、智能分层注水双系列产品、智能注采联动整体解决方案、油田试井测调仪器系列与系列高精度电子压力计。`,
  path: "/products/",
});

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="产品服务"
        title="油田井下工具、测调仪器与注采方案"
        description="以下介绍摘自产品宣传页，覆盖压裂滑套、分层注水、注采联动、试井测调仪器与电子压力计。"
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
                <ProductImage
                  src={product.image}
                  alt={product.imageAlt}
                  hint={product.imageHint}
                  className="aspect-[16/10]"
                />
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-primary">{product.tagline}</p>
              <h2 className="mt-2 text-2xl font-semibold text-ink">{product.name}</h2>
              <p className="mt-3 text-sm leading-7 text-body">{product.summary}</p>
              <ul className="mt-4 space-y-2 text-sm text-ink">
                {product.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-5">
                <Button asChild variant="outline">
                  <Link href={`/products/${product.slug}/`}>查看产品介绍</Link>
                </Button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}
