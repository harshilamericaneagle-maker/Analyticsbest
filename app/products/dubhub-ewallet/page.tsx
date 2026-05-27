import { ProductDetailLayout } from "@/components/products/ProductDetailLayout";

export default function Page() {
  return (
    <ProductDetailLayout
      title="DubHub E-Wallet"
      subtitle="A simple, easy-to-use wallet for receiving and sending funds with power."
      description="Create virtual cards on the fly for immediate use for web or other wallet platforms. Send and receive funds. Link accounts instantly."
      variant="wallet"
      footerNote="www.dubhubwallet.com"
      isDraft={false}
      steps={[
        {
          title: "Create virtual cards on the fly",
          copy: "Instantly generate virtual cards with custom balance limits for immediate transactions and secure online payments."
        },
        {
          title: "Link accounts with ease",
          copy: "Integrate bank accounts and cards to smoothly move balances between consumer and digital wallet accounts."
        },
        {
          title: "Secure and versatile",
          copy: "Enjoy a secure, intuitive digital wallet designed with gaming ecosystems in mind but engineered for any broader application."
        }
      ]}
      highlights={[
        "Create virtual cards on the fly for web or wallet platforms",
        "Send and receive funds with a clean mobile wallet experience",
        "Link accounts instantly for faster onboarding",
        "Program controls for scale, compliance, and operational confidence"
      ]}
    />
  );
}
