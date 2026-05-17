import { ProductDetailLayout } from "@/components/products/ProductDetailLayout";

export default function Page() {
  return (
    <ProductDetailLayout
      title="Digital Wallets"
      description="Wallet-ready stored value, disbursement, engagement, and payment interaction models."
      variant="wallet"
      highlights={[
        "Stored value and wallet balance management",
        "Disbursement and payout interaction models",
        "Engagement-ready wallet user experiences",
        "Program controls for scale and compliance"
      ]}
    />
  );
}
