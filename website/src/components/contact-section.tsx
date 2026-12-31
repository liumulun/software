import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function ContactSection() {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-12 md:flex-row md:items-center md:justify-between md:px-6">
        <div>
          <p className="text-sm text-hero-label">联系我们</p>
          <h2 className="mt-2 text-2xl font-semibold md:text-3xl">了解产品与适用井况</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-white/70">
            {siteConfig.legalName}，地址：{siteConfig.address}。可通过联系页提交产品咨询。电话与邮箱仍为展示占位。
          </p>
        </div>
        <Link
          href="/contact/"
          className="inline-flex h-11 items-center justify-center rounded-full border border-white/40 px-6 text-sm text-white transition-colors hover:bg-white/10"
        >
          联系我们
        </Link>
      </div>
    </section>
  );
}
