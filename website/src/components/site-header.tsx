"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SiteSearch } from "@/components/site-search";
import { Button } from "@/components/ui/button";
import { navItems, siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

function normalizePath(path: string) {
  if (path.length > 1 && path.endsWith("/")) return path.slice(0, -1);
  return path || "/";
}

export function SiteHeader() {
  const pathname = usePathname();
  const current = normalizePath(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-white transition-shadow duration-200",
        scrolled || open ? "border-line shadow-[0_8px_24px_rgba(13,60,56,0.08)]" : "border-transparent",
      )}
    >
      <div className="mx-auto flex min-h-[76px] max-w-7xl items-center justify-between gap-4 px-4 py-2 md:px-6">
        <Link href="/" className="flex min-w-0 items-center gap-3" aria-label={`${siteConfig.legalName} 首页`}>
          <Image
            src="/images/brand/logo-mark.png"
            alt=""
            width={44}
            height={44}
            className="size-11 shrink-0"
            priority
          />
          <span className="min-w-0">
            <span className="block text-base font-semibold leading-none text-ink">{siteConfig.wordmark}</span>
            <span className="mt-1 block text-xs leading-4 text-body">{siteConfig.legalName}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="主导航">
          {navItems.map((item) => {
            const href = normalizePath(item.href);
            const active = href === "/" ? current === "/" : current === href || current.startsWith(`${href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative px-3 py-2 text-sm transition-colors duration-200",
                  active ? "font-medium text-primary" : "text-ink hover:text-primary",
                )}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
                {active ? <span className="absolute inset-x-3 -bottom-1 h-0.5 bg-primary" /> : null}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <SiteSearch />
          <Button asChild>
            <Link href="/contact/">联系我们</Link>
          </Button>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "关闭菜单" : "打开菜单"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>

      {open ? (
        <nav id="mobile-nav" className="border-t border-line bg-white px-4 py-3 lg:hidden" aria-label="移动端导航">
          <div className="relative mb-3">
            <SiteSearch compact />
          </div>
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const href = normalizePath(item.href);
              const active = href === "/" ? current === "/" : current === href || current.startsWith(`${href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-md px-3 py-2.5 text-sm",
                    active ? "bg-accent font-medium text-primary" : "text-ink",
                  )}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
