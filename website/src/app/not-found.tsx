import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "页面未找到",
  description: "您访问的页面不存在，或已被移动。可返回川泰能源首页继续浏览。",
  path: "/404/",
});

export default function NotFound() {
  return (
    <section className="bg-surface">
      <div className="mx-auto flex max-w-3xl flex-col items-start px-4 py-24 md:px-6">
        <p className="text-sm font-medium text-primary">404</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink">页面未找到</h1>
        <p className="mt-4 text-base leading-7 text-body">您访问的地址不存在，或内容已经调整。可以返回首页，或从导航进入其他页面。</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild>
            <Link href="/">返回首页</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/contact/">联系我们</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
