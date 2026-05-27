import { ProductDetailLayout } from "@/components/products/ProductDetailLayout";

// NOTE: This slide/page is marked internally as a PLACEHOLDER because Bob still needs to work on this slide.
export default function Page() {
  return (
    <ProductDetailLayout
      title="Custom Card Programs"
      subtitle="Card Programs with Flexibility"
      description="Configurable card ecosystems for branded programs, loyalty, benefits, incentives, and controlled financial experiences."
      variant="cards"
      isDraft={false}
      steps={[
        {
          title: "Discuss your concept",
          copy: "We collaborate with your team to map out and bring your physical or virtual custom card program to life."
        },
        {
          title: "Verify and compliance-proof",
          copy: "Our experienced compliance experts guide your program through the regulatory, banking, and processor rules."
        },
        {
          title: "Launch and scale",
          copy: "Package your program for bank approval, connect with core networks, and launch with comprehensive reporting."
        }
      ]}
      highlights={[
        "Branded card program strategy and launch planning",
        "Loyalty, benefits, and incentive card models",
        "Issuer and processor integration pathways",
        "Program reporting and operational visibility"
      ]}
    />
  );
}
