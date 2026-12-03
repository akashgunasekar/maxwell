"use client";

import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ArrowRight } from "lucide-react";
import { useQuote } from "@/context/QuoteContext";
import { getProductBySlug, getModelValues } from "@/data/products";

import { EQUIPMENT_GROUPS, type EquipmentItem } from "@/data/equipment-groups";

export default function FeaturedEquipment() {
  return (
    <>
      {EQUIPMENT_GROUPS.map((group, index) => (
        <EquipmentSection
          key={group.id}
          {...group}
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
          {items.flatMap((item) => {
            const product = getProductBySlug(item.slug);
            if (!product) return [];
            const specs = [getModelValues(product, "capacity"), getModelValues(product, "power")].filter(Boolean);

            return [
              <div
                key={item.slug}
                className="group flex flex-col rounded-xl bg-sky-50 p-4 transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <Link href={`/products/${item.slug}`} className="relative mx-auto block h-40 w-full max-w-[220px] overflow-hidden bg-white">
                  <Image
                    src={product.image}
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
