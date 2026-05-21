import { ProductDetailLayout } from "@/components/products/ProductDetailLayout";

export default function Page() {
  return (
    <ProductDetailLayout
      title="Customizable Card Programs"
      subtitle="Card Programs with Flexibility"
      description="Configurable card ecosystems for branded programs, loyalty, benefits, incentives, and controlled financial experiences."
      variant="cards"
      steps={[
        { title: "Discuss your concept", copy: "We go to work to bring your card program to life." },
        { title: "Compliance Proof it.", copy: "Meet the team with decades in experience." },
        { title: "Make it yours.", copy: "Package it up for the bank and take it live." }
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
