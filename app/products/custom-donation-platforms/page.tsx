import { ProductDetailLayout } from "@/components/products/ProductDetailLayout";

// NOTE: Keep this section/page easy to edit. Bob said more video ideas are coming in the future.
export default function Page() {
  return (
    <ProductDetailLayout
      title="Custom Donation Platforms"
      subtitle="Donations with Impact."
      description="Digital giving journeys built for trust, conversion, transparent reporting, and donor confidence — with PayMyDonation-ready experiences."
      variant="donations"
      steps={[
        {
          title: "Giving at the speed of light",
          copy: "Your payment to your house of worship or not-for-profit is processed quickly and securely."
        },
        {
          title: "Includes the power of communication",
          copy: "Not only can one make a donation, they can communicate via our powerful instant SMS service whether it be for prayer or to blast out a message to the membership."
        },
        {
          title: "Complete Reporting",
          copy: "Online dashboards featuring custom donation categories, brand logos, comprehensive reconciliation, and automated tax receipt generation."
        }
      ]}
      highlights={[
        "High-conversion donation flows and giving pages",
        "Donor trust signals and transparent reporting",
        "Recurring and campaign-based giving models",
        "Settlement and reconciliation visibility for nonprofits and churches"
      ]}
    />
  );
}
