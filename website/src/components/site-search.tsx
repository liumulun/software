"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

export function SiteSearch({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = query.trim();
    router.push(value ? `/products/?q=${encodeURIComponent(value)}` : "/products/");
  }

  return (
    <form onSubmit={onSubmit} className={compact ? "relative w-full" : "relative hidden lg:block"} role="search">
      <label className="sr-only" htmlFor={compact ? "site-search-mobile" : "site-search"}>
        搜索产品
      </label>
      <input
        id={compact ? "site-search-mobile" : "site-search"}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="请输入关键词"
        className="h-9 w-full rounded-full border border-line bg-surface py-1 pl-3 pr-9 text-sm text-ink placeholder:text-subtle focus-visible:border-primary focus-visible:outline-none xl:w-44"
      />
      <button
        type="submit"
        className="absolute right-1 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-subtle hover:text-primary"
        aria-label="搜索"
      >
        <Search className="size-4" />
      </button>
    </form>
  );
}
