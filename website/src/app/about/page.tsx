import type { Metadata } from "next";
import { ImagePlaceholder } from "@/components/image-placeholder";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "关于我们",
  description: `${siteConfig.name}专注制造现场的工业智能与数字化交付，介绍公司定位、工作方式与服务范围。`,
  path: "/about/",
});

const values = [
  { title: "以现场为准", description: "方案是否可用，以工位操作、节拍和既有设备条件为判断依据。" },
  { title: "范围清晰", description: "每个阶段写明接入对象、交付物与验收方式，避免范围在实施中无序扩大。" },
  { title: "记录可核对", description: "关键工艺、检测与变更保留记录，方便客户内部复核。" },
];

const milestones = [
  { year: "起步", text: "围绕产线数据采集与工位可视化开展交付。" },
  { year: "扩展", text: "将视觉质检与设备维护纳入同一套现场服务。" },
  { year: "当前", text: "以工厂数据平台连接已上线的产线能力，支持分阶段推广。" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="关于我们"
        title={`${siteConfig.name}，服务制造现场`}
        description={`${siteConfig.legalName}面向离散制造企业，提供工业软件与现场交付。我们关注系统能否在现有产线上稳定使用。`}
      />
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:px-6">
        <div>
          <SectionHeading eyebrow="公司简介" title="把数字化能力放回生产过程" />
          <div className="mt-5 space-y-4 text-sm leading-7 text-body">
            <p>
              传泰智能（Chuantai）的工作对象是车间里的产线、工位、设备和批次。我们帮助客户把已经发生的过程数据整理成可查看、可追溯的记录，并用于当班管理和质量复盘。
            </p>
            <p>
              项目通常从一条产线或一类检测任务开始。确认接口、网络与操作方式后，再决定是否扩展到相邻工序。页面中的公司介绍为展示文案，正式发布前请替换为经确认的企业资料。
            </p>
          </div>
        </div>
        <div className="overflow-hidden rounded-lg border border-line">
          {/* 关于我们配图占位：替换为办公或团队现场照片。 */}
          <ImagePlaceholder label="关于我们：团队或办公现场" className="aspect-[4/3]" />
        </div>
      </section>

      <section className="bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <SectionHeading eyebrow="工作方式" title="三项基本原则" />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {values.map((item) => (
              <Card key={item.title}>
                <CardHeader>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <SectionHeading eyebrow="发展说明" title="业务演进" description="以下节点用于说明业务范围，正式时间线请按公司资料更新。" />
        <ol className="mt-8 space-y-4">
          {milestones.map((item) => (
            <li key={item.year} className="grid gap-2 rounded-lg border border-line p-5 md:grid-cols-[120px_1fr]">
              <span className="text-sm font-medium text-primary">{item.year}</span>
              <span className="text-sm leading-6 text-body">{item.text}</span>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
