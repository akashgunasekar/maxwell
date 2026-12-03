"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { useQuote } from "@/context/QuoteContext";
import { getProductBySlug } from "@/data/products";

type Item = { name: string; specs: string; slug: string; image: string };

const BULK_ITEMS: Item[] = [
  { name: "Induction Flat Range", specs: "8 / 12 / 15 kW", slug: "commercial-induction-cooktop", image: "/products/maxwell-induction-flat-range.webp" },
  { name: "Induction Frying Pan", specs: "10-80 L  /  8-30 kW", slug: "induction-oil-fry-kadai-wok", image: "/products/maxwell-induction-frying-pan.webp" },
  { name: "Induction Hot Plate", specs: "12-30 kW  /  20 mm plate", slug: "commercial-induction-hot-plate", image: "/products/maxwell-induction-hot-plate.webp" },
  { name: "Induction Bratt Pan", specs: "100-400 L  /  12-40 kW", slug: "commercial-induction-bratt-pan", image: "/products/maxwell-induction-bratt-pan.webp" },
  { name: "Induction Boiling Pan", specs: "100-500 L  /  12-50 kW", slug: "commercial-induction-boiling-pan", image: "/products/maxwell-induction-boiling-pan.webp" },
  { name: "Induction Multi-Food Steamer", specs: "4 / 8 / 12 pans  /  8 / 12 / 15 kW", slug: "commercial-induction-multi-food-steamer", image: "/products/maxwell-induction-multi-food-steamer.webp" },
];

const WOK_ITEMS: Item[] = [
  { name: "Induction Chinese Range", specs: "Single 8 kW  /  Double 8 + 8 kW", slug: "commercial-induction-chinese-wok", image: "/products/maxwell-induction-chinese-range.webp" },
  { name: "Induction Four-Zone Range", specs: "Custom continental cookline", slug: "four-zone-commercial-induction-range", image: "/products/maxwell-induction-four-zone-range.webp" },
  { name: "Induction Live Kadai", specs: "Custom live counter", slug: "live-counter-kadai-wok", image: "/products/maxwell-induction-live-kadai.webp" },
  { name: "Induction Two-Zone Range", specs: "Custom continental cookline", slug: "dual-zone-burner-range", image: "/products/maxwell-induction-two-zone-range.webp" },
  { name: "Tabletop Frying Pan", specs: "5 kW", slug: "induction-tabletop-inbuilt-kadai", image: "/products/maxwell-tabletop-frying-pan.webp" },
  { name: "Tabletop Hot Plate", specs: "5 kW", slug: "induction-tabletop-hot-plate", image: "/products/maxwell-tabletop-hot-plate.webp" },
];

const TABLETOP_ITEMS: Item[] = [
  { name: "Tabletop Cook Wok", specs: "5 kW", slug: "induction-tabletop-wok", image: "/products/maxwell-tabletop-cook-wok.webp" },
  { name: "Tabletop Flat Range", specs: "5 kW", slug: "induction-tabletop-cooktop", image: "/products/maxwell-tabletop-flat-range.webp" },
  { name: "Tabletop Idli Steamer", specs: "54 idlis per batch", slug: "induction-tabletop-idli-steamer", image: "/products/maxwell-tabletop-idli-steamer.webp" },
  { name: "Tabletop Deep Fat Fryer", specs: "5 kW  /  10 L", slug: "induction-tabletop-deep-fat-fryer", image: "/products/maxwell-tabletop-deep-fat-fryer.webp" },
  { name: "Drop-in Buffet Warmer", specs: "3.5 kW  /  10 L", slug: "induction-drop-in-buffet-warmer", image: "/products/maxwell-drop-in-buffet-warmer.webp" },
  { name: "Tabletop Duo Zone Cooktop", specs: "5 + 5 kW", slug: "induction-tabletop-dual-zone-cooktop-wok", image: "/products/maxwell-tabletop-duo-zone-cooktop.webp" },
];

export default function FeaturedEquipment() {
  return (
    <>
      <EquipmentSection
        id="bulk-cooking"
        title="Everyday & Bulk Cooking"
        description="Flat ranges, frying pans, hot plates, bratt pans, boiling pans and steamers."
        items={BULK_ITEMS}
        showViewAll
      />
      <EquipmentSection
        id="wok-ranges"
        title="Wok Ranges & Custom Stations"
        description="Commercial wok stations, custom cooklines and tabletop cooking."
        items={WOK_ITEMS}
        className="pt-0 lg:pt-0"
      />
      <EquipmentSection
        id="tabletop-buffet"
        title="Tabletop & Buffet Service"
        description="Countertop cooking, batch steaming, frying and buffet service."
        items={TABLETOP_ITEMS}
        className="pt-0 lg:pt-0"
      />
    </>
  );
}

function EquipmentSection({
  id, title, description, items, showViewAll = false, className = "",
}: { id: string; title: string; description: string; items: Item[]; showViewAll?: boolean; className?: string }) {
  const { openQuote } = useQuote();

  return (
    <section className={`bg-white py-14 lg:py-20 ${className}`} aria-labelledby={`${id}-heading`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id={`${id}-heading`} className="text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
              {title}
            </h2>
            <p className="mt-2 text-slate-600 text-base leading-relaxed">
              {description}
            </p>
          </div>
          {showViewAll && <Link href="/products" className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-blue hover:text-brand-blue-hover">
            View All Products <ArrowRight className="h-4 w-4" />
          </Link>}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.slug}
              className="group flex flex-col rounded-xl bg-sky-50 p-4 transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <Link href={`/products/${item.slug}`} className="relative mx-auto block h-40 w-full max-w-[220px] overflow-hidden bg-white">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="220px"
                  className="object-contain p-1 transition-transform duration-300 group-hover:scale-105"
                />
              </Link>
              <div className="px-2 pt-4 pb-1">
                <h3 className="text-lg font-bold text-brand-navy">
                  <Link href={`/products/${item.slug}`} className="hover:text-brand-blue">{item.name}</Link>
                </h3>
                <p className="mt-1.5 whitespace-pre-line text-slate-600 text-base leading-relaxed">{item.specs}</p>
                <button
                  type="button"
                  onClick={() => openQuote(getProductBySlug(item.slug)?.name ?? item.name)}
                  className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-brand-blue hover:text-brand-blue-hover"
                >
                  Request a Quote <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
