import { ProductDetailLayout } from "@/components/products/ProductDetailLayout";

export default function Page() {
  return (
    <ProductDetailLayout
      title="DubHub E-Wallet"
      subtitle="A simple easy to use wallet for receiving & Sending funds with power"
      description="Create virtual cards on the fly for immediate use for web or other wallet applications. Send and receive funds. Link accounts instantly."
      variant="wallet"
      footerNote="www.dubhubwallet.com"
      steps={[
        {
          title: "Create virtual cards on the fly",
          copy: "Instantly generate virtual cards with custom balance limits for immediate transactions and secure online payments."
        },
        {
          title: "Link accounts with ease to transfer within consumer accounts",
          copy: "Integrate bank accounts and cards to smoothly move balances between consumer and digital wallet accounts."
        },
        {
          title: "Secure, Easy to use, and gaming oriented but with any application in mind",
          copy: "Enjoy a secure, intuitive digital wallet designed with gaming ecosystems in mind but engineered for any broader application."
        }
      ]}
      highlights={[
        "Create virtual cards on the fly for web or wallet applications",
        "Send and receive funds with a clean mobile wallet experience",
        "Link accounts instantly for faster onboarding",
        "Program controls for scale, compliance, and operational confidence"
      ]}
    />
  );
}
