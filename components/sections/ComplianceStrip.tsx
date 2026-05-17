import { LockKeyhole, ScanEye, ShieldCheck, Siren, UserCheck } from "lucide-react";

export function ComplianceStrip() {
  const items = [
    { title: "PCI Level 1 aligned", icon: ShieldCheck },
    { title: "SOC 2 program support", icon: UserCheck },
    { title: "HIPAA-ready workflows", icon: LockKeyhole },
    { title: "Fraud monitoring", icon: ScanEye },
    { title: "Exception alerts", icon: Siren }
  ];

  return (
    <section className="border-y border-line bg-white py-8">
      <div className="container-px mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-3">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="inline-flex items-center gap-2 rounded-full border border-line bg-brand-50 px-4 py-2 text-sm font-bold text-ink">
              <Icon className="h-4 w-4 text-brand-600" />
              {item.title}
            </div>
          );
        })}
      </div>
    </section>
  );
}
