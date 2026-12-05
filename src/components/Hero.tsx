"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ClipboardList, Wrench, Headset } from "lucide-react";
import { useQuote } from "@/context/QuoteContext";

const SLIDES = [
  {
    src: "/images/hero_commercial_kitchen.jpg",
    alt: "Professional commercial kitchen with chefs cooking under a stainless steel exhaust hood",
  },
  {
    src: "/images/ind_hotel_restaurant.jpg",
    alt: "Chefs plating dishes in a hotel and restaurant kitchen",
  },
  {
    src: "/images/ind_catering_banquet.jpg",
    alt: "Large catering and banquet kitchen with chefs plating meals",
  },
  {
    src: "/images/ind_industrial_central.jpg",
    alt: "Industrial central kitchen with bulk cooking equipment",
  },
];

const SERVICES = [
  { label: "Induction Kitchen Planning", icon: ClipboardList },
  { label: "Equipment & Commissioning", icon: Wrench },
  { label: "Long-Term Technical Support", icon: Headset },
];

const RANGES = [
  { title: "Everyday Induction Cooking", href: "#bulk-cooking", desc: "Flat ranges, frying pans & hot plates" },
  { title: "Bulk Induction Cooking", href: "/products/bulk-cooking", desc: "Bratt pans, boiling pans & steamers" },
  { title: "Tabletop Induction & Buffet", href: "#tabletop-buffet", desc: "Countertop cooking & service" },
];

const SLIDE_INTERVAL_MS = 6000;

export default function Hero() {
  const { openQuote } = useQuote();
  const [active, setActive] = useState(0);
  const [firstSlideSettled, setFirstSlideSettled] = useState(false);

  useEffect(() => {
    if (!firstSlideSettled) return;

    const timer = setInterval(() => {
      setActive((current) => (current + 1) % SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [firstSlideSettled]);

  return (
    <>
      <section
        className="relative bg-brand-navy"
        aria-label="Maxwell Induction commercial induction kitchens"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left: copy */}
          <div className="flex items-center px-4 py-14 sm:px-8 lg:py-20 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-12">
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-sky-200">
                Chennai <span className="mx-1 text-sky-200/60">/</span> Commercial Induction
              </p>
              <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
                Commercial Induction Kitchen Equipment Manufacturer in India
              </h1>
              <p className="mt-6 max-w-md text-base leading-relaxed text-slate-200 sm:text-lg">
                Maxwell Induction manufactures energy-efficient commercial induction cooking equipment for hotels, restaurants, catering businesses and industrial kitchens. Discover professional induction stoves, cooktops, cooking ranges and customized kitchen solutions.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openQuote()}
                  className="inline-flex items-center justify-center rounded-md bg-brand-blue px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/20 ring-1 ring-white/10 transition hover:bg-brand-blue-hover active:scale-95"
                >
                  Request a Quote
                </button>
                <Link
                  href="/products"
                  className="group inline-flex items-center justify-center gap-2 rounded-md bg-white px-6 py-3.5 text-sm font-bold text-brand-navy shadow-lg shadow-black/20 transition hover:bg-sky-50 active:scale-95"
                >
                  Explore Induction Equipment
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right: image (crossfade) */}
          <div className="relative min-h-[280px] sm:min-h-[380px] lg:min-h-[520px]" aria-hidden="true">
            {(firstSlideSettled ? SLIDES : SLIDES.slice(0, 1)).map((slide, i) => (
              <div
                key={slide.src}
                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                  i === active ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  preload={i === 0}
                  onLoad={i === 0 ? () => setFirstSlideSettled(true) : undefined}
                  onError={i === 0 ? () => {
                    setFirstSlideSettled(true);
                    setActive(1);
                  } : undefined}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service strip */}
      <div className="border-b border-sky-100 bg-sky-50">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-3 px-4 py-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          {SERVICES.map(({ label, icon: Icon }) => (
            <div key={label} className="flex items-center gap-2 text-sm font-bold text-brand-blue">
              <Icon className="h-4 w-4 shrink-0" />
              {label}
            </div>
          ))}
        </div>
      </div>

      {/* Equipment range */}
      <section className="bg-white py-10" aria-labelledby="equipment-range-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="equipment-range-heading" className="text-2xl font-extrabold text-brand-navy sm:text-3xl">
            Explore Our Commercial Induction Equipment Range
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {RANGES.map((r) => (
              <Link
                key={r.title}
                href={r.href}
                className="group rounded-lg border border-transparent bg-sky-50 p-5 transition hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-md"
              >
                <h3 className="flex items-center justify-between text-base font-bold text-brand-navy">
                  {r.title}
                  <ArrowRight className="h-4 w-4 text-brand-blue opacity-0 transition group-hover:opacity-100" />
                </h3>
                <p className="mt-2 text-slate-600 text-base leading-relaxed">{r.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
