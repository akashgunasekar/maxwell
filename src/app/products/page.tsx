import { CATEGORIES } from "@/data/categories";
import type { Metadata } from "next";
import Link from "next/link";
import ProductGrid from "@/components/ProductGrid";
import Breadcrumbs from "@/components/Breadcrumbs";
import { PRODUCTS } from "@/data/products";
import { Sparkles } from "lucide-react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Product Catalogue",
  description:
    "Explore Maxwell Induction's complete range of 20 commercial induction cooking equipment models: boiling pans, bratt pans, cooktops, hot plates, woks & steamers.",
  path: "/products",
  keywords: [
    "commercial induction kitchen equipment",
    "commercial induction cooking equipment",
    "commercial induction cooktop",
    "induction hot plate",
    "induction boiling pan",
    "induction bratt pan",
    "induction cooking mixer machine",
    "induction steamer",
    "heavy duty induction equipment",
    "industrial cooking equipment",
  ],
});

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string | string[] }>;
}) {
  const { category } = await searchParams;
  const initialCategory = CATEGORIES.find(({ id }) => id === category)?.id ?? "all";

  return (
    <div className="w-full bg-slate-50 py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Products" }]} />

        {/* Header Section */}
        <div className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-800 mb-2 border border-sky-200">
              <Sparkles className="h-3 w-3" />
              Full Product Catalogue ({PRODUCTS.length} Commercial Models)
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Commercial Induction Kitchen Equipment
            </h1>
            <p className="mt-2 text-slate-600 max-w-3xl leading-relaxed text-base">
              Compare Maxwell commercial induction kitchen equipment by capacity and power to find the best fit for your kitchen. Explore frying pans, flat ranges, hot plates, boiling pans, bratt pans, cooking mixer machines, and steamers.
            </p>
            <Link href="/products/bulk-cooking" className="mt-3 inline-block font-semibold text-brand-blue underline underline-offset-2">
              Compare bulk cooking equipment
            </Link>
          </div>

        </div>

        {/* Product Grid with Instant Filter & Search */}
        <ProductGrid key={initialCategory} products={PRODUCTS} initialCategory={initialCategory} />
      </div>
    </div>
  );
}
