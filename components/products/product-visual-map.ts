import type { ProductSceneVariant } from "@/types/product-scene";

export type PanelVisual = "cards" | "donations" | "wallet" | "reporting";

export function sceneToPanelVisual(scene: ProductSceneVariant): PanelVisual {
  switch (scene) {
    case "cards":
    case "hero":
    case "ecosystem":
      return "cards";
    case "wallet":
      return "wallet";
    case "donations":
      return "donations";
    case "pos":
    case "security":
      return "reporting";
    default:
      return "cards";
  }
}
