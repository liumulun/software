"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ProductImage } from "@/components/product-image";
import { products } from "@/data/products";

export function ProductCatalog({ initialQuery = "" }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);

  const visible = useMemo(() => {
    const keyword = query.trim();
    if (!keyword) return products;
    return products.filter((product) =>
      [product.name, product.tagline, product.summary, ...product.points].some((text) => text.includes(keyword)),
    );
  }, [query]);

  return (
    <div>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-body">共 {visible.length} 项</p>
        <label className="sr-only" htmlFor="product-filter">
          筛选产品
        </label>
        <input
          id="product-filter"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="按产品名称或宣传页关键词筛选"
          className="h-10 w-full rounded-md border border-line bg-white px-3 text-sm sm:max-w-xs"
        />
      </div>

      {visible.length === 0 ? (
        <p className="mt-8 rounded-lg border border-dashed border-line bg-white px-4 py-10 text-center text-sm text-body">
          没有找到与“{query}”匹配的产品。
        </p>
      ) : (
        <div className="mt-6 grid items-start gap-5 md:grid-cols-2">
          {visible.map((product, index) => (
            <article key={product.slug} className="overflow-hidden rounded-lg border border-line bg-white">
              <ProductImage
                src={product.image}
                alt={product.imageAlt}
                hint={product.imageHint}
                fit={product.slug === "injection-production" ? "cover" : "contain"}
                className="aspect-[16/8]"
              />
              <div className="p-5">
                <p className="text-sm font-medium text-primary">{String(index + 1).padStart(2, "0")}</p>
                <h2 className="mt-2 text-xl font-semibold text-ink">{product.name}</h2>
                <p className="mt-2 text-sm leading-6 text-body">{product.tagline}</p>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-body">{product.summary}</p>
                <Link href={`/products/${product.slug}/`} className="mt-4 inline-flex text-sm font-medium text-primary hover:underline">
                  查看产品介绍
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
