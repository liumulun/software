import type { Metadata } from "next";
import Link from "next/link";
import { Activity, Gauge, Radio, Workflow } from "lucide-react";
import { ContactSection } from "@/components/contact-section";
import { HomeHero } from "@/components/home-hero";
import { ProductImage } from "@/components/product-image";
import { advantages } from "@/data/advantages";
import { products } from "@/data/products";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: siteConfig.name,
  description: siteConfig.description,
  path: "/",
});

const advantageIcons = [Activity, Radio, Gauge, Workflow];

export default function HomePage() {
  const featured = products.slice(0, 3);

  return (
    <>
      <HomeHero />

      <section className="border-b border-line bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-2 lg:grid-cols-4 md:px-6">
          {advantages.map((item, index) => {
            const Icon = advantageIcons[index] ?? Activity;
            return (
              <div key={item.title} className="flex gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-accent text-primary">
                  <Icon className="size-5" />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-ink">{item.title}</h2>
                  <p className="mt-1 text-sm leading-6 text-body">{item.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-14 lg:grid-cols-3 md:px-6">
          <article className="rounded-lg bg-white p-6">
            <p className="text-xs tracking-[0.16em] text-primary">ABOUT US</p>
            <h2 className="mt-2 text-2xl font-semibold text-ink">关于我们</h2>
            <span className="mt-3 block h-0.5 w-10 bg-primary" />
            <p className="mt-4 text-sm leading-7 text-body">
              {siteConfig.legalName}的产品宣传页介绍无级全通径压裂智能滑套、智能分层注水双系列产品、智能注采联动整体解决方案、油田试井测调仪器系列和系列高精度电子压力计。
            </p>
            <div className="mt-5 overflow-hidden rounded-md">
              {/* Source: https://commons.wikimedia.org/wiki/File:BHP-Shenzi_deepwater_offshore_production_platform_(51115227966).jpg */}
              <ProductImage
                src="/images/products/offshore-platform.jpg"
                alt="海上石油平台"
                hint="海上石油平台现场照片"
                fit="cover"
                className="aspect-[16/10]"
              />
            </div>
            <Link href="/about/" className="mt-5 inline-flex text-sm font-medium text-primary hover:underline">
              了解更多
            </Link>
          </article>

          <article className="rounded-lg bg-white p-6">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-xs tracking-[0.16em] text-primary">PRODUCTS</p>
                <h2 className="mt-2 text-2xl font-semibold text-ink">产品中心</h2>
              </div>
              <Link href="/products/" className="text-sm text-primary hover:underline">
                查看更多
              </Link>
            </div>
            <span className="mt-3 block h-0.5 w-10 bg-primary" />
            <div className="mt-5 space-y-3">
              {featured.map((product) => (
                <Link key={product.slug} href={`/products/${product.slug}/`} className="flex items-center gap-3 rounded-md border border-line p-2 hover:border-primary/40">
                  <ProductImage
                    src={product.image}
                    alt={product.imageAlt}
                    hint={product.imageHint}
                    className="h-16 w-24 shrink-0 rounded"
                  />
                  <span className="text-sm leading-5 text-ink">{product.name}</span>
                </Link>
              ))}
            </div>
          </article>

          <article className="rounded-lg bg-white p-6">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-xs tracking-[0.16em] text-primary">NEWS</p>
                <h2 className="mt-2 text-2xl font-semibold text-ink">新闻资讯</h2>
              </div>
              <Link href="/news/" className="text-sm text-primary hover:underline">
                查看更多
              </Link>
            </div>
            <span className="mt-3 block h-0.5 w-10 bg-primary" />
            <div className="mt-8 rounded-md border border-dashed border-line bg-surface px-4 py-10 text-center">
              <p className="text-base font-medium text-ink">资讯筹备中</p>
              <p className="mt-2 text-sm leading-6 text-body">宣传页未提供新闻稿，确认后的资讯发布前不展示未经核实的标题。</p>
            </div>
          </article>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 md:px-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs tracking-[0.16em] text-primary">PRODUCTS</p>
              <h2 className="mt-2 text-2xl font-semibold text-ink">五类产品与方案</h2>
            </div>
            <Link href="/products/" className="text-sm text-primary hover:underline">
              全部产品
            </Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}/`}
                className="overflow-hidden rounded-lg border border-line bg-white transition-colors hover:border-primary/40"
              >
                <ProductImage
                  src={product.image}
                  alt={product.imageAlt}
                  hint={product.imageHint}
                  fit={product.slug === "injection-production" ? "cover" : "contain"}
                  className="aspect-[16/9]"
                />
                <div className="p-4">
                  <h3 className="text-base font-semibold text-ink">{product.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-body">{product.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
