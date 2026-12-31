import type { Metadata } from "next";
import { AmapEmbed } from "@/components/amap-embed";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "联系我们",
  description: `联系${siteConfig.legalName}，提交产品咨询。`,
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="联系我们"
        title="提交产品咨询"
        description="可通过表单说明关注的产品与井况。电话、地址与地图位置为展示占位，宣传页未提供正式联系方式。"
      />
      <section className="bg-surface">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-12 md:grid-cols-[0.9fr_1.1fr] md:px-6">
          <div className="space-y-4">
            <div className="rounded-lg border border-line bg-white p-6">
              <h2 className="text-lg font-semibold text-ink">联系方式</h2>
              <p className="mt-2 text-xs text-subtle">以下信息为展示占位，上线前请替换为正式资料。</p>
              <div className="mt-4 space-y-3 text-sm leading-6 text-body">
                <p>
                  电话：
                  <a href={siteConfig.phoneHref} className="font-medium text-primary">
                    {siteConfig.phone}
                  </a>
                </p>
                <p>邮箱：{siteConfig.email}</p>
                <p>地址：{siteConfig.address}</p>
                <p>时间：{siteConfig.hours}</p>
              </div>
            </div>
            <AmapEmbed />
          </div>
          <div className="rounded-lg border border-line bg-white p-6">
            <h2 className="text-lg font-semibold text-ink">提交需求</h2>
            <div className="mt-5">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
