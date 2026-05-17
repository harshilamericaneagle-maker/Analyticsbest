import { ProductDetailLayout } from "@/components/products/ProductDetailLayout";

export default function Page() {
  return (
    <ProductDetailLayout
      title="POS & Reporting Systems"
      description="Operational dashboards that connect transactions, program reporting, compliance views, and performance."
      variant="reporting"
      highlights={[
        "Transaction and settlement reporting views",
        "POS activity connected to program intelligence",
        "Compliance-minded operational dashboards",
        "Exportable reporting for finance and operations"
      ]}
    />
  );
}
