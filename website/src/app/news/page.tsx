import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "新闻动态",
  description: "新闻资讯筹备中。产品宣传页未提供新闻稿。",
  path: "/news/",
});

export default function NewsPage() {
  return (
    <>
      <PageHero eyebrow="新闻动态" title="新闻资讯" description="宣传页未包含新闻稿。正式资讯确认前，本栏目保持筹备状态。" />
      <section className="bg-surface">
        <div className="mx-auto max-w-3xl px-4 py-16 md:px-6">
          <div className="rounded-lg border border-dashed border-line bg-white px-6 py-16 text-center">
            <h2 className="text-2xl font-semibold text-ink">资讯筹备中</h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-body">
              当前没有可发布的新闻稿。确认后的资讯发布前，本页不展示未经核实的标题或日期。
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
