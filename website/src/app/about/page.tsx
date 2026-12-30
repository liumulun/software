import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ProductImage } from "@/components/product-image";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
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
        description="宣传页载明的公司名称为陕西川泰能源科技开发有限公司。公司地址、成立时间与人员介绍未在宣传页中给出。"
      />
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:px-6">
        <div>
          <SectionHeading eyebrow="公司与产品" title="宣传页中的产品范围" />
          <div className="mt-5 space-y-4 text-sm leading-7 text-body">
            <p>
              {siteConfig.legalName}的五份产品宣传页分别介绍无级全通径压裂智能滑套、智能分层注水双系列产品、智能注采联动整体解决方案、油田试井测调仪器系列和系列高精度电子压力计。
            </p>
            <p>
              智能注采联动整体解决方案宣传页写明，该方案已在长庆、华北、新疆、延长等国内多个油田现场应用验证。系列高精度电子压力计宣传页写明，产品已在国内各大油田及海上油田广泛应用。
            </p>
          </div>
        </div>
        <div className="overflow-hidden rounded-lg border border-line">
          <ProductImage
            src="/images/products/injection-production.jpg"
            alt="智能注采联动整体解决方案示意图"
            hint="智能注采联动整体解决方案示意图"
            className="aspect-[4/3]"
          />
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <SectionHeading eyebrow="产品" title="宣传页对应的五类产品" />
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {products.map((product) => (
              <Card key={product.slug}>
                <CardHeader>
                  <CardTitle>{product.name}</CardTitle>
                  <CardDescription>{product.tagline}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
