import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { ProductImage } from "@/components/product-image";
import { Button } from "@/components/ui/button";
import { getProductBySlug, products } from "@/data/products";
import { pageMetadata } from "@/lib/metadata";

type ProductDetailProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return pageMetadata({
      title: "产品未找到",
      description: "未找到对应的产品介绍。",
      path: `/products/${slug}/`,
    });
  }

  return pageMetadata({
    title: product.name,
    description: product.summary,
    path: `/products/${product.slug}/`,
  });
}

export default async function ProductDetailPage({ params }: ProductDetailProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return (
    <>
      <PageHero eyebrow="产品中心" title={product.name} description={product.tagline} />
      <article className="bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
          <p className="max-w-4xl text-base leading-8 text-body">{product.summary}</p>
          <div className="mt-8 space-y-6">
            {product.blocks.map((block, index) => (
              <section key={block.name} className="rounded-lg border border-line bg-white p-5 md:p-7">
                <div className="grid items-center gap-6 md:grid-cols-2">
                  <div className={index % 2 === 1 ? "md:order-2" : undefined}>
                    <ProductImage
                      src={block.image}
                      alt={block.imageAlt}
                      hint={block.imageHint}
                      fit={block.image?.endsWith(".jpg") ? "cover" : "contain"}
                      className="aspect-[16/10] rounded-md"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-primary">{String(index + 1).padStart(2, "0")}</p>
                    <h2 className="mt-2 text-2xl font-semibold text-ink">{block.name}</h2>
                    <p className="mt-3 text-sm leading-7 text-body">{block.summary}</p>
                  </div>
                </div>

                <h3 className="mt-8 text-lg font-semibold text-ink">核心特点</h3>
                <ul className="mt-4 grid gap-3 md:grid-cols-2">
                  {block.features.map((feature) => (
                    <li key={feature.title} className="rounded-md bg-surface p-4">
                      <p className="text-sm font-medium text-ink">{feature.title}</p>
                      <p className="mt-2 text-sm leading-6 text-body">{feature.detail}</p>
                    </li>
                  ))}
                </ul>

                <h3 className="mt-8 text-lg font-semibold text-ink">技术参数</h3>
                <dl className="mt-4 divide-y divide-line overflow-hidden rounded-md border border-line">
                  {block.specs.map((spec) => (
                    <div key={spec.label} className="grid gap-1 px-4 py-3 md:grid-cols-[180px_1fr]">
                      <dt className="text-sm text-subtle">{spec.label}</dt>
                      <dd className="text-sm text-ink">{spec.value}</dd>
                    </div>
                  ))}
                </dl>

                <h3 className="mt-8 text-lg font-semibold text-ink">适用场景</h3>
                <ul className="mt-4 space-y-2 text-sm text-ink">
                  {block.scenes.map((scene) => (
                    <li key={scene} className="flex gap-2">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                      {scene}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="outline">
              <Link href="/products/">返回产品列表</Link>
            </Button>
            <Button asChild>
              <Link href="/contact/">咨询该产品</Link>
            </Button>
          </div>
        </div>
      </article>
    </>
  );
}
