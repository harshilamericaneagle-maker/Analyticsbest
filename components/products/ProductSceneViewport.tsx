"use client";

import dynamic from "next/dynamic";
import type { ProductSceneVariant } from "@/types/product-scene";

const ProductSceneCanvas = dynamic(
  () => import("./scenes/ProductSceneCanvas").then((mod) => mod.ProductSceneCanvas),
  {
    ssr: false,
    loading: () => <div className="h-full w-full animate-pulse bg-violet/10" />
  }
);

export function ProductSceneViewport({ variant, className = "" }: { variant: ProductSceneVariant; className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[2rem] border border-violet/14 bg-gradient-to-b from-soft-light via-soft to-soft-light shadow-[0_20px_60px_rgba(124,58,237,0.16)] ${className}`}
    >
      <div className="absolute inset-0 min-h-[280px] sm:min-h-[320px]">
        <ProductSceneCanvas variant={variant} />
      </div>
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(220,211,239,0.88)_100%)]"
        aria-hidden
      />
    </div>
  );
}
