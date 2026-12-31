import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { ProductImage } from "@/components/product-image";
import { products } from "@/data/products";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "关于我们",
  description: `${siteConfig.legalName}的产品包括压裂智能滑套、智能分层注水、注采联动方案、试井测调仪器与电子压力计。`,
  path: "/about/",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="关于我们"
        title={siteConfig.legalName}
        description={`${siteConfig.legalName}，地址：${siteConfig.address}。成立时间与人员介绍未在现有资料中给出。`}
      />
      <section className="bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:px-6">
          <div>
            <p className="text-xs tracking-[0.16em] text-primary">ABOUT US</p>
            <h2 className="mt-2 text-2xl font-semibold text-ink">宣传页中的产品范围</h2>
            <span className="mt-3 block h-0.5 w-10 bg-primary" />
            <div className="mt-5 space-y-4 text-sm leading-7 text-body">
              <p>
                {siteConfig.legalName}的五份产品宣传页分别介绍无级全通径压裂智能滑套、智能分层注水双系列产品、智能注采联动整体解决方案、油田试井测调仪器系列和系列高精度电子压力计。
              </p>
              <p>
                智能注采联动整体解决方案宣传页写明，该方案已在长庆、华北、新疆、延长等国内多个油田现场应用验证。系列高精度电子压力计宣传页写明，产品已在国内各大油田及海上油田广泛应用。
              </p>
            </div>
          </div>
          {/* Source: https://commons.wikimedia.org/wiki/File:BHP-Shenzi_deepwater_offshore_production_platform_(51115227966).jpg */}
          <ProductImage
            src="/images/products/offshore-platform.jpg"
            alt="海上石油平台"
            hint="海上石油平台现场照片"
            fit="cover"
            className="aspect-[4/3] rounded-lg"
          />
        </div>
      </section>
      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-14 md:px-6">
          <h2 className="text-2xl font-semibold text-ink">宣传页对应的五类产品</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <Link key={product.slug} href={`/products/${product.slug}/`} className="rounded-lg border border-line bg-white p-5 hover:border-primary/40">
                <h3 className="font-semibold text-ink">{product.name}</h3>
                <p className="mt-2 text-sm leading-6 text-body">{product.tagline}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
