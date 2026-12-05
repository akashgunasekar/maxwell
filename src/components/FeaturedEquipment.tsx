"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { useQuote } from "@/context/QuoteContext";
import { getProductBySlug, getModelValues } from "@/data/products";

import { EQUIPMENT_GROUPS, type EquipmentItem } from "@/data/equipment-groups";

const HOME_GROUP_COPY: Record<string, { title: string; description: string }> = {
  "bulk-cooking": {
    title: "Commercial Induction Cookers for Everyday & Bulk Cooking",
    description: "Choose flat ranges and hot plates for everyday service, or boiling pans, bratt pans and steamers for larger batches.",
  },
  "wok-ranges": {
    title: "Commercial Induction Wok Ranges & Custom Cooking Stations",
    description: "Equip stir-fry and live cooking stations with induction woks, kadais and multi-zone ranges.",
  },
  "tabletop-buffet": {
    title: "Commercial Induction Cooktops & Buffet Equipment",
    description: "Set up countertop cooking, batch steaming, frying and buffet holding for professional kitchens.",
  },
};

const HOME_PRODUCT_NAMES: Record<string, string> = {
  "commercial-induction-cooktop": "Commercial Induction Flat Range",
  "induction-oil-fry-kadai-wok": "Commercial Induction Frying Pan",
  "commercial-induction-hot-plate": "Commercial Induction Hot Plate",
  "commercial-induction-bratt-pan": "Commercial Induction Tilting Bratt Pan",
  "commercial-induction-boiling-pan": "Commercial Induction Boiling Pan",
  "commercial-induction-chinese-wok": "Commercial Induction Wok Range",
  "four-zone-commercial-induction-range": "Four-Zone Induction Cooking Range",
  "live-counter-kadai-wok": "Live Counter Induction Kadai & Wok",
  "induction-tabletop-inbuilt-kadai": "Tabletop Induction Kadai",
  "induction-tabletop-hot-plate": "Tabletop Induction Hot Plate",
  "induction-tabletop-wok": "Tabletop Induction Wok",
  "induction-tabletop-cooktop": "Tabletop Commercial Induction Cooktop",
  "induction-tabletop-idli-steamer": "Tabletop Induction Idli Steamer",
  "induction-tabletop-deep-fat-fryer": "Tabletop Induction Deep Fat Fryer",
  "induction-drop-in-buffet-warmer": "Drop-in Induction Buffet Warmer",
  "induction-tabletop-dual-zone-cooktop-wok": "Tabletop Dual-Zone Induction Cooktop & Wok",
};

export default function FeaturedEquipment() {
  return (
    <>
      {EQUIPMENT_GROUPS.map((group, index) => (
        <EquipmentSection
          key={group.id}
          {...group}
          {...HOME_GROUP_COPY[group.id]}
          showViewAll={index === 0}
          className={index === 0 ? "" : "pt-0 lg:pt-0"}
        />
      ))}
    </>
  );
}

function EquipmentSection({
  id, title, description, items, showViewAll = false, className = "",
}: { id: string; title: string; description: string; items: EquipmentItem[]; showViewAll?: boolean; className?: string }) {
  const { openQuote } = useQuote();

  return (
    <section id={id} className={`bg-white py-14 lg:py-20 ${className}`} aria-labelledby={`${id}-heading`}>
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
            View All Induction Equipment <ArrowRight className="h-4 w-4" />
          </Link>}
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.flatMap((item) => {
            const product = getProductBySlug(item.slug);
            if (!product) return [];
            const name = HOME_PRODUCT_NAMES[item.slug] ?? item.name;
            const specs = [getModelValues(product, "capacity"), getModelValues(product, "power")].filter(Boolean);

            return [
              <div
                key={item.slug}
                className="group flex flex-col rounded-xl bg-sky-50 p-4 transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <Link href={`/products/${item.slug}`} className="relative mx-auto block h-40 w-full max-w-[220px] overflow-hidden bg-white">
                  <Image
                    src={product.image}
                    alt={name}
                    fill
                    sizes="220px"
                    className="object-contain p-1 transition-transform duration-300 group-hover:scale-105"
                  />
                </Link>
                <div className="px-2 pt-4 pb-1">
                  <h3 className="text-lg font-bold text-brand-navy">
                    <Link href={`/products/${item.slug}`} className="hover:text-brand-blue">{name}</Link>
                  </h3>
                  <p className="mt-1.5 whitespace-pre-line text-slate-600 text-base leading-relaxed">{specs.join(" · ")}</p>
                  <button
                    type="button"
                    onClick={() => openQuote(product.name)}
                    className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-brand-blue hover:text-brand-blue-hover"
                  >
                    Request a Quote <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </div>
              </div>
            ];
          })}
        </div>
      </div>
    </section>
  );
}
