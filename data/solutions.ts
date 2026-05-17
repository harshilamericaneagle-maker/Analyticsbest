import {
  ArrowDownToLine,
  BadgeDollarSign,
  Banknote,
  CreditCard,
  FileCheck2,
  FileText,
  Mail,
  MessageSquareText,
  PhoneCall,
  ReceiptText,
  Repeat2,
  ShieldCheck,
  Smartphone,
  WalletCards,
  Workflow
} from "lucide-react";

export type Solution = {
  slug: string;
  title: string;
  kicker: string;
  description: string;
  icon: typeof Workflow;
  features: string[];
  outcomes: string[];
};

export const solutions: Solution[] = [
  {
    slug: "embedded-payments",
    title: "Embedded Payments",
    kicker: "Payments inside your product",
    description:
      "Launch branded payment acceptance, reconciliation, and reporting inside your platform without stitching together multiple vendors.",
    icon: Workflow,
    features: ["API-first payment orchestration", "White-label checkout modules", "Unified reporting and settlement"],
    outcomes: ["Increase product stickiness", "Create payment revenue", "Reduce operational handoffs"]
  },
  {
    slug: "payment-facilitation",
    title: "Payment Facilitation",
    kicker: "Merchant onboarding and monetization",
    description:
      "A configurable PayFac layer for platforms that need merchant underwriting, risk controls, pricing flexibility, and operational visibility.",
    icon: ShieldCheck,
    features: ["Digital merchant applications", "Risk rules and approvals", "Sub-merchant lifecycle tools"],
    outcomes: ["Own more of the payment journey", "Launch merchant services faster", "Improve processing margins"]
  },
  {
    slug: "card-processing",
    title: "Card Processing",
    kicker: "Modern card acceptance",
    description:
      "Accept card payments across online invoices, payment forms, call centers, recurring billing, and integrated platform workflows.",
    icon: CreditCard,
    features: ["Tokenized card storage", "Recurring billing support", "Level II and III data readiness"],
    outcomes: ["Improve authorization quality", "Lower manual collection effort", "Support omnichannel acceptance"]
  },
  {
    slug: "ach-payments",
    title: "ACH Payments",
    kicker: "Bank rails for reliable movement",
    description:
      "Move money through ACH debit, credit, recurring payments, account validation, returns management, and funding workflows.",
    icon: Banknote,
    features: ["ACH debit and credit", "Return and exception workflows", "Recurring bank payments"],
    outcomes: ["Lower payment costs", "Support large-ticket invoices", "Automate bank transfer operations"]
  },
  {
    slug: "card-issuing",
    title: "Card Issuing",
    kicker: "Programmable spend and payout cards",
    description:
      "Create branded card programs for disbursements, incentives, controlled spend, and platform-powered financial experiences.",
    icon: WalletCards,
    features: ["Virtual and physical cards", "Spend controls", "Program-level reporting"],
    outcomes: ["Launch new financial products", "Control disbursement spend", "Delight recipients with faster access"]
  },
  {
    slug: "text-to-pay",
    title: "Text2Pay",
    kicker: "Mobile-first collections",
    description:
      "Send secure payment links by text so customers can review balances and pay from the device already in their hand.",
    icon: MessageSquareText,
    features: ["Secure payment links", "Automated reminders", "Branded mobile payment flow"],
    outcomes: ["Accelerate collections", "Reduce inbound calls", "Improve self-service completion"]
  },
  {
    slug: "hosted-payment-pages",
    title: "Hosted Payment Pages",
    kicker: "Branded checkout without heavy lift",
    description:
      "Deploy configurable, secure payment pages for invoices, donations, fees, and one-time or recurring transactions.",
    icon: Smartphone,
    features: ["Custom fields and branding", "Card and ACH support", "Embeddable links and buttons"],
    outcomes: ["Launch checkout quickly", "Reduce compliance scope", "Give teams flexible collection tools"]
  },
  {
    slug: "bill-printing-mailing",
    title: "Bill Printing & Mailing",
    kicker: "Statement production at scale",
    description:
      "Generate, print, mail, and track customer bills while connecting paper workflows to digital payment options.",
    icon: Mail,
    features: ["Statement composition", "Print and mail fulfillment", "QR and payment link insertion"],
    outcomes: ["Modernize legacy billing", "Improve remittance tracking", "Offer paper and digital paths together"]
  }
];

export const productEcosystem = [
  { title: "Embedded Payments", icon: Workflow },
  { title: "ACH Payments", icon: Banknote },
  { title: "Card Processing", icon: CreditCard },
  { title: "Payment Facilitation", icon: FileCheck2 },
  { title: "Card Issuing", icon: WalletCards },
  { title: "Hosted Payment Pages", icon: Smartphone },
  { title: "Text2Pay", icon: MessageSquareText },
  { title: "Bill Printing & Mailing", icon: FileText },
  { title: "Check Printing", icon: ReceiptText },
  { title: "eBill Presentment", icon: PhoneCall },
  { title: "Funds Disbursement", icon: ArrowDownToLine },
  { title: "Recurring Billing", icon: Repeat2 }
];

export const platformCards = [
  {
    title: "Embedded Payments",
    description: "Monetize transactions inside software workflows with branded acceptance, reporting, and settlement.",
    icon: Workflow
  },
  {
    title: "Funds Disbursement",
    description: "Send money to customers, vendors, contractors, and program participants through flexible payout rails.",
    icon: BadgeDollarSign
  },
  {
    title: "Bill Printing & Mailing",
    description: "Unify paper statements, digital bills, remittance data, and payment options in one operating model.",
    icon: Mail
  }
];
