export interface Article {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readingTime: string;
  image: string;
  author: string;
  featured?: boolean;
}

export interface Video {
  id: string;
  title: string;
  duration: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
}

export const initialArticles: Article[] = [
  {
    slug: "sports-betting-payments-frontier",
    category: "Sports Betting",
    title: "Navigating the New Frontier of Sports Betting Payments",
    excerpt: "With legal sports betting expanding rapidly, operators need fast, compliant, and user-friendly payout structures like push-to-card and digital wallets.",
    content: "The rapid expansion of legalized sports betting and online gaming has created a high-stakes race for modern payment innovation. For operators, customer retention is directly tied to the payout experience. Modern sports bettors expect payouts to be instantaneous, frictionless, and secure.\n\nTraditional ACH settlements and physical checks are no longer competitive. Today, leading platforms are integrating Same-Day Payouts, digital e-wallets, and instant push-to-card technologies. By routing funds directly to bank accounts and debit cards within minutes, operators can increase player trust and encourage reinvestment on the platform.\n\nHowever, operating in the gaming sector comes with massive regulatory responsibilities. Anti-Money Laundering (AML) and Know Your Customer (KYC) guardrails must be executed in seconds, matching SSNs, tax IDs, and facial biometrics. Operators who partner with compliance-first payment facilitators like BEST can deploy digital wallets that meet state regulations automatically, leaving developers free to focus on player experience.",
    date: "June 25, 2026",
    readingTime: "5 min read",
    image: "/images/hero-slides/dubhub-wallet.png",
    author: "Luzelena H.",
    featured: true
  },
  {
    slug: "same-day-ach-treasury-backbone",
    category: "Payments",
    title: "Why Same-Day ACH is the Backbone of B2B Settlement",
    excerpt: "Same-Day ACH continues to grow in volume. Discover how integrating real-time bank verification improves treasury operations and settlement speed.",
    content: "While card programs and digital wallets dominate consumer-facing applications, Same-Day ACH remains the bedrock of large-scale business payments. Same-Day ACH volume has reached record heights, serving as a lower-cost alternative to wire transfers and card networks.\n\nIntegrating Same-Day ACH into treasury systems allows businesses to optimize working capital and manage liquidity in real time. Rather than waiting days for payroll, supply chain payments, or merchant settlements to clear, funds move within the same business day. Crucially, combining this with real-time bank account verification (via Plaid or similar services) mitigates administrative return rates and prevents fraud.\n\nFor platforms that manage vendor payroll or B2B payments, having an automated ledger that reconciles ACH transactions is key. BEST offers unified gateways that handle processing, ledger entry, and compliance reporting in a single interface.",
    date: "June 18, 2026",
    readingTime: "4 min read",
    image: "/images/best/about-card.jpeg",
    author: "Lou A."
  },
  {
    slug: "designing-branded-card-program",
    category: "Card Programs",
    title: "Designing a Branded Card Program for Sports & Entertainment",
    excerpt: "How customizable card programs build customer loyalty, enhance brand presence, and generate new interchange revenue streams for modern platforms.",
    content: "Branded card programs are no longer reserved for major airlines and retail giants. Today, any platform can issue virtual or physical cards to reward customers, manage employee benefits, or build closed-loop spend networks.\n\nIn the sports and entertainment sectors, branded cards act as loyalty accelerators. For example, a sports franchise can issue cards that offer exclusive in-stadium discounts, early ticket access, and loyalty points. Because the cards operate on major networks (like Visa or Mastercard), players can spend funds anywhere, creating a persistent connection with the brand.\n\nAdditionally, interchange revenue sharing allows platforms to turn card programs into profit centers. Every swipe generates fee revenue, which can be reinvested into program perks. BEST provides the complete API infrastructure to issue, fund, and manage customized card programs with built-in spending controls and compliance guardrails.",
    date: "June 12, 2026",
    readingTime: "6 min read",
    image: "/images/hero-slides/custom-card-programs.png",
    author: "John W."
  },
  {
    slug: "pci-dss-compliance-checklist",
    category: "Compliance",
    title: "Complying with the Updated PCI DSS 4.0 Requirements",
    excerpt: "A comprehensive checklist for fintech operators to meet the stricter monitoring, logging, and security validation rules in PCI DSS v4.0.",
    content: "The payment industry is undergoing a major transition to PCI DSS v4.0. The updated standard replaces version 3.2.1 and introduces stricter controls to address evolving security threats. Fintech operators must adapt quickly to maintain compliance and avoid costly penalties.\n\nKey updates in PCI DSS 4.0 focus on dynamic security assessments, continuous monitoring, and robust access controls. Multifactor authentication (MFA) is now required for all access to cardholder data environments, and automated log analysis must be implemented to flag suspicious activities instantly. Furthermore, businesses must perform regular penetration testing and vulnerability scans to safeguard data pipelines.\n\nMaintaining these standards manually is a daunting challenge. By integrating hosted payment pages and tokens from compliant gateways, platforms can reduce their compliance scope significantly. BEST is dedicated to keeping its systems fully compliant with PCI DSS v4.0, protecting our partners and their users.",
    date: "June 05, 2026",
    readingTime: "8 min read",
    image: "/images/best/products-card.jpeg",
    author: "Joel K."
  },
  {
    slug: "donation-conversion-trust-flows",
    category: "Company Updates",
    title: "Optimizing Donation Checkout Conversion: A Trusted Flow Approach",
    excerpt: "How donation flow design, micro-accounting ledgers, and payout transparency double donor retention and trust for non-profits.",
    content: "Non-profit organizations face unique payment challenges. Donors are highly sensitive to checkout friction, security concerns, and fee allocations. Optimizing checkout conversion is critical to turning page visits into impactful funding.\n\nTransparent giving is the key to donor trust. Incorporating clear breakdowns of where funds go, micro-accounting ledgers that display real-time payouts, and one-click premium checkout options dramatically improves donor retention. Providing flexible payment options (such as card, ACH, and e-wallets) also caters to donor preferences, particularly for recurring giving programs.\n\nAt BEST, we build custom donation platforms that balance sleek design with powerful accounting tools, giving donors full visibility and non-profits the reporting clarity they need to demonstrate impact.",
    date: "May 28, 2026",
    readingTime: "5 min read",
    image: "/images/hero-slides/donations-platform.png",
    author: "Shreya R."
  },
  {
    slug: "e-wallets-closed-loop-gaming",
    category: "E-Wallets",
    title: "The Rise of E-Wallets in Closed-Loop Gaming Venues",
    excerpt: "Closed-loop digital wallets are transforming the in-venue experience, reducing processing costs, and ensuring age-restricted KYC guardrails.",
    content: "Gaming venues, card rooms, and casinos are increasingly adopting closed-loop digital wallets to streamline cash management and improve customer experience. Closed-loop systems restrict funds usage to a specific venue or network of venues, creating a secure environment for deposits, game plays, and payouts.\n\nFor operators, the benefits are twofold: lower payment processing fees and robust transaction tracking. Because funds remain within the e-wallet environment, external network interchange fees are minimized. Furthermore, digital e-wallets enable operators to verify player age, track anti-money laundering limits, and monitor player health parameters automatically.\n\nImplementing a secure, compliant closed-loop e-wallet requires a stable infrastructure. BEST DubHub E-Wallet offers a white-label template that can be integrated directly into mobile apps, providing players with instant bank linking and operators with real-time analytics.",
    date: "May 20, 2026",
    readingTime: "7 min read",
    image: "/images/hero-slides/pos-reporting-slide.png",
    author: "Luzelena H."
  },
  {
    slug: "best-launches-virtual-card-api",
    category: "Company Updates",
    title: "BEST Unveils New Instant Issue Virtual Card Capabilities",
    excerpt: "Announcing the launch of our instant-issue virtual card API, enabling platforms to issue cards and fund them in real-time.",
    content: "We are thrilled to announce the official launch of our new Instant Issue Virtual Card API. This update allows platforms to issue Mastercard and Visa virtual cards programmatically in seconds, giving users immediate access to funds.\n\nThis feature is designed for gig economy platforms, payroll providers, and corporate expense managers. Rather than waiting days for plastic cards to arrive in the mail, workers can receive virtual cards directly in their digital wallets immediately upon completing a shift. Platforms can also apply spending restrictions, daily limits, and merchant category codes (MCCs) programmatically to prevent misuse.\n\nOur new API is fully documented and includes sandbox testing support. We are excited to see how our clients utilize virtual cards to speed up payout cycles and build interactive financial tools.",
    date: "May 15, 2026",
    readingTime: "3 min read",
    image: "/images/fintech-hero-bg.png",
    author: "harshil.americaneagle@gmail.com"
  },
  {
    slug: "reducing-fraud-3d-secure-2",
    category: "Compliance",
    title: "Reducing Card-Not-Present Fraud with 3D Secure 2.2",
    excerpt: "How the latest 3DS protocols balance frictionless user checkout experiences with state-of-the-art fraud liability shifts.",
    content: "Card-Not-Present (CNP) fraud remains a primary concern for e-commerce platforms. 3D Secure (3DS) has long been the standard protocol to authenticate cardholders, but early versions introduced significant checkout friction.\n\nWith the release of 3DS 2.2, merchants can authenticate transactions in the background using data sharing, avoiding friction for low-risk purchases. This 'frictionless flow' uses device biometrics, IP validation, and purchase history data to verify the cardholder silently. When a transaction is deemed high-risk, a quick challenge (like a fingerprint scan or SMS code) is triggered.\n\nMost importantly, successful 3DS authentication shifts fraud liability from the merchant to the card issuer. Integrating 3DS 2.2 into checkout platforms is a powerful way to reduce chargebacks. BEST integrates advanced 3DS authentication into all hosted checkout solutions to secure transactions.",
    date: "May 08, 2026",
    readingTime: "5 min read",
    image: "/images/best/contact-card.jpeg",
    author: "Joel K."
  }
];

export const initialVideos: Video[] = [
  {
    id: "vid-1",
    title: "BEST Custom Card Platform Demonstration",
    duration: "4:15",
    description: "A walkthrough of our custom card issuance API, displaying real-time funding and spending control configuration.",
    thumbnail: "/images/hero-slides/custom-card-programs.png",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: "vid-2",
    title: "DubHub E-Wallet Customer Experience Tour",
    duration: "3:40",
    description: "See how players link accounts, request virtual cards, and receive same-day push payouts in their mobile wallets.",
    thumbnail: "/images/hero-slides/dubhub-wallet.png",
    videoUrl: "https://www.youtube.com/embed/9XASFA2Q9L0"
  },
  {
    id: "vid-3",
    title: "Building Compliant Gaming Payment Networks",
    duration: "8:50",
    description: "CTO Joel Kosloski discusses CAMS-designed compliance guardrails, KYC matching, and database verification.",
    thumbnail: "/images/hero-slides/pos-reporting-slide.png",
    videoUrl: "https://www.youtube.com/embed/2g811Eo7K8U"
  }
];

export const complianceSpotlight = [
  {
    title: "PCI DSS Level 1 Security",
    description: "All transactions are processed through tokenized, certified PCI-compliant systems, reducing partner audit burdens."
  },
  {
    title: "AML & KYC Guardrails",
    description: "Real-time identity verification checks SSNs, tax IDs, and watchlist databases in seconds to prevent money laundering."
  },
  {
    title: "Fraud Prevention & 3DS 2.2",
    description: "Device fingerprinting and 3D Secure authentication protocols shift transaction liability and stop unauthorized card usage."
  },
  {
    title: "Regulatory Licensing & Auditing",
    description: "Automated SAR and CTR logging ensures direct compliance reporting for regulated environments."
  }
];

export const solutionsRotation = [
  {
    title: "Instant Issue Card Programs",
    description: "Launch customizable virtual and physical card programs with API-configured daily limits and category controls.",
    link: "/products?tab=cards"
  },
  {
    title: "Same-Day Payout Gateway",
    description: "Route treasury and merchant payouts to bank accounts on the same day with direct ACH and push-to-card pipelines.",
    link: "/products?tab=wallet"
  },
  {
    title: "Micro-Ledger POS Integrations",
    description: "Connect physical and digital points of sale with real-time ledger gateways and transaction logging.",
    link: "/products?tab=reporting"
  }
];
