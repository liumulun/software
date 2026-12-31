import Image from "next/image";
import Link from "next/link";
import { navItems, siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-[#082825] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-3 md:px-6">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/images/brand/logo-mark.png" alt="" width={48} height={48} className="size-12 shrink-0" />
            <div>
              <p className="text-lg font-semibold">{siteConfig.wordmark}</p>
              <p className="mt-1 text-sm text-white/60">{siteConfig.legalName}</p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/70">{siteConfig.description}</p>
        </div>
        <div>
          <p className="text-sm font-medium text-white/90">站点导航</p>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/privacy/" className="transition-colors hover:text-white">
                隐私政策
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium text-white/90">联系方式</p>
          <ul className="mt-4 space-y-2 text-sm leading-6 text-white/70">
            <li>地址：{siteConfig.address}</li>
            <li>
              电话：
              <a href={siteConfig.phoneHref} className="hover:text-white">
                {siteConfig.phone}
              </a>
              <span className="ml-1 text-xs text-white/45">（占位）</span>
            </li>
            <li>
              邮箱：{siteConfig.email}
              <span className="ml-1 text-xs text-white/45">（占位）</span>
            </li>
            <li>
              时间：{siteConfig.hours}
              <span className="ml-1 text-xs text-white/45">（占位）</span>
            </li>
            <li>网站：{siteConfig.domain}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 text-xs text-white/50 md:flex-row md:items-center md:justify-between md:px-6">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}
          </p>
          <Link href="/privacy/" className="hover:text-white">
            隐私政策
          </Link>
        </div>
      </div>
    </footer>
  );
}
