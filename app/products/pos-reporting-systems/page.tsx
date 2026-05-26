import { ProductDetailLayout } from "@/components/products/ProductDetailLayout";

// NOTE: This slide/page is marked internally as a PLACEHOLDER.
// Do not creatively rewrite this slide yet. Bob said: "Slide #4 not my wording on any of it including the top."
export default function Page() {
  return (
    <ProductDetailLayout
      title="POS & Reporting Systems"
      subtitle="Copy pending Bob confirmation."
      description="Copy pending Bob confirmation."
      variant="reporting"
      steps={[
        {
          title: "Details Pending",
          copy: "Copy pending Bob confirmation."
        },
        {
          title: "Details Pending",
          copy: "Copy pending Bob confirmation."
        },
        {
          title: "Details Pending",
          copy: "Copy pending Bob confirmation."
        }
      ]}
      highlights={[
        "Copy pending Bob confirmation."
      ]}
    />
  );
}
