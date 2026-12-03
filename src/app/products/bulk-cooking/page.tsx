import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProductCard from "@/components/ProductCard";
import { PRODUCTS } from "@/data/products";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Commercial Bulk Cooking Equipment",
  brandSuffix: "Maxwell Induction",
  description:
    "Compare Maxwell commercial bulk cooking equipment for central kitchens and caterers, including induction boiling pans, tilting bratt pans, and multi-food steamers.",
  path: "/products/bulk-cooking",
});

const equipment = [
  {
    slug: "commercial-induction-boiling-pan",
    title: "Induction boiling pan",
    use: "Choose a boiling pan for stocks, soups, lentils, and other large batches where the main cooking process is boiling or simmering.",
  },
  {
    slug: "commercial-induction-bratt-pan",
    title: "Induction bratt pan",
    use: "Choose a tilting bratt pan for batches that need a wide cooking surface for sautéing, browning, or braising before discharge.",
  },
  {
    slug: "commercial-induction-multi-food-steamer",
    title: "Induction multi-food steamer",
    use: "Choose a multi-food steamer when you need tray-based batches of rice, vegetables, or dumplings. Check the tray count against your service schedule.",
  },
];

export default function BulkCookingPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: "Products", href: "/products" }, { label: "Bulk Cooking" }]} />
      <h1 className="text-3xl font-extrabold sm:text-4xl">Commercial Bulk Cooking Equipment</h1>
      <p className="mt-3 max-w-prose leading-relaxed text-slate-600">
        For a central kitchen or catering operation, choose the cooking method first. Then compare batch volume,
        electrical supply, and how the cooked food will be discharged or moved into service.
      </p>

      <section className="mt-10" aria-labelledby="choose-equipment">
        <h2 id="choose-equipment" className="text-2xl font-bold">Which equipment fits your batch?</h2>
        <dl className="mt-4 grid gap-4 md:grid-cols-3">
          {equipment.map(({ slug, title, use }) => (
            <div key={slug} className="rounded-xl border border-slate-200 bg-slate-50 p-5">
              <dt className="font-bold">
                <Link href={`/products/${slug}`} className="text-brand-blue underline underline-offset-2">{title}</Link>
              </dt>
              <dd className="mt-2 leading-relaxed text-slate-700">{use}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-10" aria-labelledby="bulk-models">
        <h2 id="bulk-models" className="text-2xl font-bold">Maxwell bulk cooking models</h2>
        <div className="mt-4 grid gap-6 sm:grid-cols-2">
          {PRODUCTS.filter(({ category }) => category === "bulk-cooking").map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
