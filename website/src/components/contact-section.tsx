import Link from "next/link";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export function ContactSection() {
  return (
    <section className="bg-[#0f1c2e]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-16 md:flex-row md:items-center md:justify-between md:px-6 md:py-20">
        <div className="max-w-xl">
          <p className="text-sm font-medium text-[#8eb4ff]">联系我们</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white md:text-3xl">
            需要了解产品与适用井况，欢迎直接沟通
          </h2>
          <p className="mt-3 text-sm leading-7 text-white/70">
            可说明关注的产品、井况或测试需求。电话 {siteConfig.phone}，
            {siteConfig.hours}。电话为展示占位，宣传页未提供联系方式。
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg">
            <Link href="/contact/">提交需求</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-white/20 bg-transparent text-white hover:bg-white/10">
            <a href={siteConfig.phoneHref}>拨打电话</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
