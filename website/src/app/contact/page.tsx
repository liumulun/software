import type { Metadata } from "next";
import { AmapEmbed } from "@/components/amap-embed";
import { ContactForm } from "@/components/contact-form";
import { PageHero } from "@/components/page-hero";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "联系我们",
  description: `联系${siteConfig.name}，提交产线方案需求，或通过电话与地址信息与我们沟通。`,
  path: "/contact/",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="联系我们"
        title="说明现场情况，我们据此回复"
        description="可通过表单提交需求，也可以直接致电。电话、地址与地图位置为展示占位，上线前请替换。"
      />
      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-[0.9fr_1.1fr] md:px-6">
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>联系方式</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm leading-6 text-body">
              <p>
                电话：
                <a href={siteConfig.phoneHref} className="font-medium text-primary">
                  {siteConfig.phone}
                </a>
              </p>
              <p>邮箱：{siteConfig.email}</p>
              <p>地址：{siteConfig.address}</p>
              <p>时间：{siteConfig.hours}</p>
            </CardContent>
          </Card>
          <AmapEmbed />
        </div>
        <Card>
          <CardHeader>
            <CardTitle>提交需求</CardTitle>
          </CardHeader>
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>
      </section>
    </>
  );
}
