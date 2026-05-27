import { ProductDetailLayout } from "@/components/products/ProductDetailLayout";

// NOTE: This slide/page is marked internally as a PLACEHOLDER because Bob still needs to work on this slide.
export default function Page() {
  return (
    <ProductDetailLayout
      title="Custom Card Programs"
      subtitle="Card Programs with Flexibility"
      description="Configurable card ecosystems for branded programs, loyalty, benefits, incentives, and controlled financial experiences."
      variant="cards"
      isDraft={true}
      draftTitle="Slide 4 Wording Pending Bob Confirmation"
      draftMessage="Bob indicated none of the wording on this slide/page is his. This section is kept as a draft placeholder."
      steps={[
        {
          title: "Discuss your concept [Wording Pending Confirmation]",
          copy: "We go to work to bring your card program to life. (Draft placeholder subject to client modification)"
        },
        {
          title: "Compliance Proof it. [Wording Pending Confirmation]",
          copy: "Meet the team with decades in experience. (Draft placeholder subject to client modification)"
        },
        {
          title: "Make it yours. [Wording Pending Confirmation]",
          copy: "Package it up for the bank and take it live. (Draft placeholder subject to client modification)"
        }
      ]}
      highlights={[
        "Branded card program strategy and launch planning [Draft]",
        "Loyalty, benefits, and incentive card models [Draft]",
        "Issuer and processor integration pathways [Draft]",
        "Program reporting and operational visibility [Draft]"
      ]}
    />
  );
}
