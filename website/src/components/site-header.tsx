"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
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
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-[background-color,box-shadow,border-color] duration-200",
        solid
          ? "border-b border-line bg-white/95 shadow-[0_1px_8px_rgba(29,33,41,0.06)] backdrop-blur"
          : "border-b border-transparent bg-white/80",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:h-[72px] md:px-6">
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${siteConfig.name} 首页`}>
          {/* Logo 占位：替换为正式标识时，将下方色块改为 next/image，例如 src="/images/logo.svg"。 */}
          <span className="flex size-8 items-center justify-center rounded-md bg-primary text-sm font-semibold text-white">
            川
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-base font-semibold text-ink">{siteConfig.name}</span>
            <span className="mt-1 hidden max-w-[220px] truncate text-[11px] tracking-wide text-subtle sm:block">
              {siteConfig.legalName}
            </span>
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
                  "rounded-md px-3 py-2 text-sm transition-colors duration-200",
                  active ? "font-medium text-primary" : "text-body hover:text-ink",
                )}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <Button asChild>
            <Link href="/contact/">获取方案</Link>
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
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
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
            <Button asChild className="mt-2" onClick={() => setOpen(false)}>
              <Link href="/contact/">获取方案</Link>
            </Button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
