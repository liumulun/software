"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProductImage } from "@/components/product-image";
import { products } from "@/data/products";
import { cn } from "@/lib/utils";

const slides = products.map((product) => ({
  slug: product.slug,
  name: product.name,
  tagline: product.tagline,
  image: product.image,
  imageAlt: product.imageAlt || product.name,
  imageHint: product.imageHint,
}));

export function HomeHero() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, []);

  function go(next: number) {
    setIndex((next + slides.length) % slides.length);
  }

  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_18%,rgba(64,196,168,0.34),transparent_38%)]" />
      <div className="relative mx-auto grid min-h-[520px] max-w-7xl items-center gap-8 px-4 py-12 md:min-h-[560px] md:grid-cols-[1.05fr_0.95fr] md:px-6">
        <div>
          <p className="text-sm tracking-wide text-hero-label">陕西川泰能源科技开发有限公司</p>
          <h1 className="mt-4 text-3xl font-semibold leading-tight md:text-5xl">{slide.name}</h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-white/80 md:text-lg">{slide.tagline}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={`/products/${slide.slug}/`}
              className="inline-flex h-11 items-center rounded-full bg-primary px-5 text-sm font-medium text-white transition-colors hover:bg-primary-hover"
            >
              了解更多
            </Link>
            <Link
              href="/products/"
              className="inline-flex h-11 items-center rounded-full border border-white/30 px-5 text-sm text-white transition-colors hover:bg-white/10"
            >
              产品中心
            </Link>
          </div>
          <div className="mt-10 flex items-center gap-3">
            <button
              type="button"
              className="flex size-9 items-center justify-center rounded-full border border-white/30 text-white hover:bg-white/10"
              aria-label="上一张"
              onClick={() => go(index - 1)}
            >
              <ChevronLeft className="size-4" />
            </button>
            <div className="flex items-center gap-2" aria-label="主视觉切换">
              {slides.map((item, slideIndex) => (
                <button
                  key={item.slug}
                  type="button"
                  aria-label={`查看${item.name}`}
                  aria-current={slideIndex === index ? "true" : undefined}
                  className={cn(
                    "h-2 rounded-full transition-all",
                    slideIndex === index ? "w-6 bg-white" : "w-2 bg-white/40",
                  )}
                  onClick={() => setIndex(slideIndex)}
                />
              ))}
            </div>
            <button
              type="button"
              className="flex size-9 items-center justify-center rounded-full border border-white/30 text-white hover:bg-white/10"
              aria-label="下一张"
              onClick={() => go(index + 1)}
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
        <div className="overflow-hidden rounded-lg border border-white/10 bg-white">
          <ProductImage
            src={slide.image}
            alt={slide.imageAlt}
            hint={slide.imageHint}
            fit={slide.image?.endsWith(".jpg") ? "cover" : "contain"}
            className="aspect-[16/10] min-h-56"
          />
        </div>
      </div>
    </section>
  );
}
