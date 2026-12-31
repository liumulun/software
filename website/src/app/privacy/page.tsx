import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { pageMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "隐私政策",
  description: `${siteConfig.legalName}官网隐私政策，说明联系表单等信息的收集、使用与保存方式。`,
  path: "/privacy/",
});

const sections = [
  {
    title: "适用范围",
    body: `本政策适用于${siteConfig.legalName}官方网站。通过本网站提交的信息，仅用于回复咨询、评估需求与后续服务沟通。`,
  },
  {
    title: "我们收集的信息",
    body: "当您使用联系表单时，我们会收集您主动填写的姓名、公司名称、联系电话、电子邮箱、需求类型与需求说明。浏览页面时，静态托管服务可能记录访问日志，例如访问时间、页面地址与浏览器类型。",
  },
  {
    title: "信息的使用",
    body: "联系信息用于确认需求、安排回复，以及在您同意的范围内提供产品或服务说明。我们不会将表单信息用于与本次咨询无关的用途。",
  },
  {
    title: "第三方处理",
    body: "表单提交可能发送至配置的第三方表单服务。该服务仅作为接收与转交渠道。地图区域在替换为高德地图嵌入后，将由高德地图按其自身规则处理地图加载所必需的信息。",
  },
  {
    title: "保存与安全",
    body: "我们在完成咨询处理所需的期限内保存相关信息，并采取合理措施限制无关访问。具体保存期限以实际业务处理需要为准。",
  },
  {
    title: "您的权利",
    body: `如需查询、更正或删除已提交的联系信息，请通过页面所示占位邮箱或电话提出。我们将在核实身份后处理。正式联系方式确认前，请以届时公布的渠道为准。`,
  },
  {
    title: "政策更新",
    body: "本政策如有更新，将在本页面发布。继续使用联系表单，即表示您了解更新后的说明。本页内容为网站上线前的基础文本，正式发布前请按实际数据处理方式修订。",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="隐私政策" title="个人信息处理说明" description="更新日期：2026-12-31" />
      <section className="bg-surface">
        <div className="mx-auto max-w-3xl space-y-6 px-4 py-12 md:px-6">
          {sections.map((section) => (
            <div key={section.title} className="rounded-lg border border-line bg-white p-5">
              <h2 className="text-lg font-semibold text-ink">{section.title}</h2>
              <p className="mt-2 text-sm leading-7 text-body">{section.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
