"use client";

import { useSearchParams } from "next/navigation";
import { ProductCatalog } from "@/components/product-catalog";

export function ProductCatalogLoader() {
  const searchParams = useSearchParams();
  return <ProductCatalog initialQuery={searchParams.get("q") || ""} />;
}
