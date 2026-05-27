import { ProductDetailLayout } from "@/components/products/ProductDetailLayout";

export default function Page() {
  return (
    <ProductDetailLayout
      title="DubHub E-Wallet"
      subtitle="A simple easy to use wallet for receiving & Sending funds with power"
      description="Create virtual cards on the fly for immediate use for web or other wallet platforms. Send and receive funds. Link accounts instantly."
      variant="wallet"
      footerNote="www.dubhubwallet.com"
      isDraft={true}
      draftTitle="Slide 5 Bottom Copy Pending Bob Confirmation"
      draftMessage="The top of this e-wallet section is approved. The bottom steps and highlights remain in draft status awaiting Bob's confirmation."
      steps={[
        {
          title: "Create virtual cards on the fly [Wording Pending Confirmation]",
          copy: "Instantly generate virtual cards with custom balance limits for immediate transactions and secure online payments. (Draft placeholder subject to client modification)"
        },
        {
          title: "Link accounts with ease to transfer within consumer accounts [Wording Pending Confirmation]",
          copy: "Integrate bank accounts and cards to smoothly move balances between consumer and digital wallet accounts. (Draft placeholder subject to client modification)"
        },
        {
          title: "Secure, Easy to use, and gaming oriented but with any application in mind [Wording Pending Confirmation]",
          copy: "Enjoy a secure, intuitive digital wallet designed with gaming ecosystems in mind but engineered for any broader application. (Draft placeholder subject to client modification)"
        }
      ]}
      highlights={[
        "Create virtual cards on the fly for web or wallet platforms [Draft]",
        "Send and receive funds with a clean mobile wallet experience [Draft]",
        "Link accounts instantly for faster onboarding [Draft]",
        "Program controls for scale, compliance, and operational confidence [Draft]"
      ]}
    />
  );
}
