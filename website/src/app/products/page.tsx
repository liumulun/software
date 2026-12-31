import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/page-hero";
import { ProductCatalog } from "@/components/product-catalog";
import { ProductCatalogLoader } from "@/components/product-catalog-loader";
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
        title="产品中心"
        description="介绍摘自产品宣传页，覆盖压裂滑套、分层注水、注采联动、试井测调仪器与电子压力计。"
      />
      <section className="bg-surface">
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
          <Suspense fallback={<ProductCatalog />}>
            <ProductCatalogLoader />
          </Suspense>
        </div>
      </section>
    </>
  );
}
