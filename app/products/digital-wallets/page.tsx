import { ProductDetailLayout } from "@/components/products/ProductDetailLayout";

export default function Page() {
  return (
    <ProductDetailLayout
      title="DubHub E-Wallet"
      subtitle="A minimalist wallet with power"
      description="Create virtual cards on the fly for immediate use for web or other wallet applications. Send and receive funds. Link accounts instantly."
      variant="wallet"
      footerNote="www.dubhubwallet.com"
      highlights={[
        "Create virtual cards on the fly for web or wallet applications",
        "Send and receive funds with a clean mobile wallet experience",
        "Link accounts instantly for faster onboarding",
        "Program controls for scale, compliance, and operational confidence"
      ]}
    />
  );
}
