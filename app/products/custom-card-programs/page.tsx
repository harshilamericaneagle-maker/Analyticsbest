import { ProductDetailLayout } from "@/components/products/ProductDetailLayout";

export default function Page() {
  return (
    <ProductDetailLayout
      title="Custom Card Programs"
      description="Configurable card ecosystems for branded programs, loyalty, benefits, incentives, and controlled financial experiences."
      variant="cards"
      highlights={[
        "Branded card program strategy and launch planning",
        "Loyalty, benefits, and incentive card models",
        "Issuer and processor integration pathways",
        "Program reporting and operational visibility"
      ]}
    />
  );
}
