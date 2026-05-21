import { ProductDetailLayout } from "@/components/products/ProductDetailLayout";

export default function Page() {
  return (
    <ProductDetailLayout
      title="POS & Reporting Systems"
      subtitle="Enterprise reporting and compliance workflows"
      description="Operational dashboards that connect transactions, program reporting, compliance views, CTR filing, reconciliation, and performance monitoring."
      variant="reporting"
      topics={["Cannabis", "C-stores", "CTR filing", "Reconciliation", "Monitoring", "Analytics"]}
      highlights={[
        "Transaction and settlement reporting views for regulated operators",
        "POS activity connected to compliance dashboards and CTR workflows",
        "Reconciliation flows that support finance and operations teams",
        "Real-time monitoring and analytics for faster operational decisions"
      ]}
    />
  );
}
