import { ProductDetailLayout } from "@/components/products/ProductDetailLayout";

export default function Page() {
  return (
    <ProductDetailLayout
      title="Custom Donation Platforms"
      subtitle="Donations with Impact."
      description="Digital giving journeys built for trust, conversion, transparent reporting, and donor confidence — with PayMyDonation-ready experiences."
      variant="donations"
      highlights={[
        "High-conversion donation flows and giving pages",
        "Donor trust signals and transparent reporting",
        "Recurring and campaign-based giving models",
        "Settlement and reconciliation visibility for nonprofits and churches"
      ]}
    />
  );
}
