import { AlertTriangle, ShieldCheck, Cpu, Lock, Sparkles, CreditCard, Puzzle, BarChart3, HeartHandshake, WalletCards, Waypoints, Zap, Building2, Landmark, LayoutDashboard, Network } from "lucide-react";

export type ProblemSolution = {
  problemId: string;
  problemTitle: string;
  problemDesc: string;
  solutionTitle: string;
  solutionDesc: string;
};

export type ProductPillar = {
  productId: string;
  productTitle: string;
  challenges: ProblemSolution[];
};

export const productProblemsSolutions: ProductPillar[] = [
  {
    productId: "custom-cards",
    productTitle: "Custom Card Programs",
    challenges: [
      {
        problemId: "card-p1",
        problemTitle: "Complex Bank Sponsorship",
        problemDesc: "Finding and launching with a sponsor bank typically takes 12-18 months of intensive compliance vetting, legal negotiations, and capital reserves.",
        solutionTitle: "Pre-Integrated Sponsorship",
        solutionDesc: "BEST provides pre-wired sponsor bank relationships and program manager pipelines, shrinking compliance cycles and launching your card program in weeks."
      },
      {
        problemId: "card-p2",
        problemTitle: "Brittle Processor APIs",
        problemDesc: "Legacy issuer processors run on ancient networks, forcing developers to build middleware for complex SOAP/XML APIs, leading to regular transaction drops.",
        solutionTitle: "Developer-First REST Core",
        solutionDesc: "Modern, unified REST APIs and real-time webhooks designed specifically to create, activate, and fund virtual or physical card programs programmatically."
      },
      {
        problemId: "card-p3",
        problemTitle: "Runaway Authorization Risk",
        problemDesc: "Cards used for incorrect merchant types or unauthorized cash-outs lead to high fraud rates, chargebacks, and corporate budget leakage.",
        solutionTitle: "Real-Time MCC Controls",
        solutionDesc: "Dynamic authorization filters using merchant category code databases to automatically block or approve card transactions at the network level."
      },
      {
        problemId: "card-p4",
        problemTitle: "Siloed Physical Fulfillment",
        problemDesc: "Dealing with multiple printing vendors, packaging designs, custom card embossing, and mail carrier schedules slows physical rollouts.",
        solutionTitle: "Zero-Inventory Drop-Shipping",
        solutionDesc: "Issue virtual cards instantly to user wallets, while physical cards are printed and drop-shipped on-demand directly to cardholders via unified webhooks."
      }
    ]
  },
  {
    productId: "donations",
    productTitle: "Custom Donation Platforms",
    challenges: [
      {
        problemId: "don-p1",
        problemTitle: "Multi-Channel Fragmentation",
        problemDesc: "Givers donate via website widgets, text messages, in-person checks, and mobile apps, forcing financial teams to manually reconcile disparate systems.",
        solutionTitle: "Streamlined Instant Payments",
        solutionDesc: "Enable donors to contribute instantly through a web URL or mobile-friendly web app using virtually any debit or credit card, with complete account-level reporting."
      },
      {
        problemId: "don-p2",
        problemTitle: "High Donor Abandonment",
        problemDesc: "Long, multi-field donation forms and the lack of modern checkout methods like Apple Pay and Google Pay cause givers to abandon checkouts mid-flow.",
        solutionTitle: "One-Click Premium Checkout",
        solutionDesc: "Ultra-fast donation forms with built-in PCI security and support for scheduled payments. Donors can set it and forget it, helping increase recurring contributions and overall conversions."
      },
      {
        problemId: "don-p3",
        problemTitle: "Manual Reconciliation",
        problemDesc: "Reconciling direct ACH, checks, text giving, and in-person envelopes manually takes endless hours of bookkeeping work.",
        solutionTitle: "Consolidated Ledger Gateway",
        solutionDesc: "Aggregates text-to-give, website portals, direct ACH transfers, and physical cash or check envelopes into a single atomic accounting ledger."
      },
      {
        problemId: "don-p4",
        problemTitle: "Wild Cashflow Fluctuations",
        problemDesc: "One-time gifts spike during holidays and drop during summer, leaving nonprofits and religious organizations struggling with predictable budgeting.",
        solutionTitle: "Recurring Gift Conversion",
        solutionDesc: "Subscription-first donation architecture prompts donors to convert one-time gifts into recurring monthly schedules with smart card updater tech."
      }
    ]
  },
  {
    productId: "digital-wallets",
    productTitle: "DubHub E-Wallet",
    challenges: [
      {
        problemId: "wal-p1",
        problemTitle: "Slow Outbound Payouts",
        problemDesc: "Standard ACH transfers take 3 to 5 business days to clear, frustrating users who expect real-time access to their wallet balances.",
        solutionTitle: "Same-Day Payouts",
        solutionDesc: "Route your funds to your bank account the same day. Instant push-to-card functionality is coming soon."
      },
      {
        problemId: "wal-p2",
        problemTitle: "Brittle Mobile Wallet Linking",
        problemDesc: "Virtual cards issued inside an app that cannot be added directly to phone wallets fail to capture everyday, real-world retail transactions.",
        solutionTitle: "Seamless Push Provisioning",
        solutionDesc: "Integrated SDK scripts that allow users to securely push their virtual cards directly into Apple Wallet and Google Wallet in a single tap."
      },
      {
        problemId: "wal-p3",
        problemTitle: "Rigid Multi-Party Escrow",
        problemDesc: "Building custom logic to split payments between buyers, sellers, and platform fees while holding funds in escrow requires massive engineering cycles.",
        solutionTitle: "Composable Split Ledgers",
        solutionDesc: "API-driven sub-wallets, automated fee splits, and programmable conditional escrow holds managed dynamically on our secure database."
      },
      {
        problemId: "wal-p4",
        problemTitle: "Friction-Heavy Onboarding",
        problemDesc: "Traditional KYB/KYC verification loops force manual ID reviews, causing massive user drop-offs during the registration flow.",
        solutionTitle: "Automated KYC Guardrails",
        solutionDesc: "Automatic database validation matches SSNs, tax IDs, addresses, and facial biometrics in seconds."
      }
    ]
  },
  {
    productId: "pos-reporting",
    productTitle: "POS & Reporting Systems",
    challenges: [
      {
        problemId: "pos-p1",
        problemTitle: "High Cash Theft & Shrinkage",
        problemDesc: "Regulated operators like dispensaries operate cash-heavy registers, leading to employee shrinkage, counting errors, and high cash-in-transit fees.",
        solutionTitle: "Multiple Payment Acceptance Solutions",
        solutionDesc: "Safely process cards, electronic payments, wallet payments, or EFT transactions without requiring the acceptance of cash."
      },
      {
        problemId: "pos-p2",
        problemTitle: "Siloed Storefront Ledgers",
        problemDesc: "Online pre-orders and in-store register sales run on separate platforms, resulting in mismatched inventory, compliance audits, and data lag.",
        solutionTitle: "Omni-Channel Sync Engine",
        solutionDesc: "Synchronizes online ordering menus and physical storefront registers in real time, ensuring ledger consistency and accurate inventory counts."
      },
      {
        problemId: "pos-p3",
        problemTitle: "Burdensome Regulated Audits",
        problemDesc: "Regulated operators waste hours compiling CTR, Form 8300, and SAR reports to comply with federal regulatory requirements.",
        solutionTitle: "Automated Compliance Reporting",
        solutionDesc: "Compliance logic triggers and creates reports on the fly for Form 8300 and CTR filings, while monitoring transactions for suspicious activity and SAR reporting requirements."
      },
      {
        problemId: "pos-p4",
        problemTitle: "Rigid Proprietary Hardware",
        problemDesc: "Legacy point of sale registers run on closed operating systems, preventing integrations with modern inventory software and ERPs.",
        solutionTitle: "Customizable API Integrations",
        solutionDesc: "Integrate customizable APIs with virtually any POS system, tablet, or PC. Flexible webhooks and real-time APIs are built around your operational needs."
      }
    ]
  }
];
