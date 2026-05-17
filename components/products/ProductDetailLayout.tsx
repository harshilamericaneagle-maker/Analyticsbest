import { BestPageShell } from "@/components/best/PageShell";
import { ProductMockup } from "@/components/ui/ProductMockup";

type ProductDetailLayoutProps = {
  title: string;
  description: string;
  variant: "cards" | "donations" | "wallet" | "reporting";
  imageSrc?: string;
  highlights: string[];
};

export function ProductDetailLayout({ title, description, variant, imageSrc, highlights }: ProductDetailLayoutProps) {
  return (
    <>
      <BestPageShell eyebrow="Product" title={title} description={description} />
      <section className="bg-white py-16 text-[#190b35] sm:py-20">
        <div className="container-px mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <ProductMockup variant={variant} imageSrc={imageSrc} />
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-violet">Program capabilities</p>
            <ul className="mt-6 grid gap-4">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="rounded-2xl border border-violet/14 bg-[#fbf8ff] px-5 py-4 text-sm font-semibold leading-7 text-[#3d3157]/[0.78]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
