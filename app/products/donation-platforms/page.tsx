import { ProductDetailLayout } from "@/components/products/ProductDetailLayout";

export default function Page() {
  return (
    <ProductDetailLayout
      title="Donation Platforms"
      description="Digital giving journeys built for trust, conversion, transparent reporting, and donor confidence."
      variant="donations"
      highlights={[
        "High-conversion donation flows and giving pages",
        "Donor trust signals and transparent reporting",
        "Recurring and campaign-based giving models",
        "Settlement and reconciliation visibility"
      ]}
    />
  );
}
