"use client";

import { Canvas } from "@react-three/fiber";
import type { ProductSceneVariant } from "@/types/product-scene";
import { ProductSceneContent } from "./ProductScenes";

export function ProductSceneCanvas({ variant }: { variant: ProductSceneVariant }) {
  return (
    <Canvas
      className="!h-full !w-full"
      camera={{ position: [0, 0.2, 5], fov: 44 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      dpr={[1, 1.5]}
      style={{ background: "transparent" }}
    >
      <ProductSceneContent variant={variant} />
    </Canvas>
  );
}
