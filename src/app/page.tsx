import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ShieldCheck,
  Zap,
  Sparkles,
  Snowflake,
  Gauge,
  CheckCircle2,
  Layers,
  Phone,
} from "lucide-react";
import Hero from "@/components/Hero";
import BenefitStrip from "@/components/BenefitStrip";
import FeaturedEquipment from "@/components/FeaturedEquipment";
import PlanKitchen from "@/components/PlanKitchen";
import WhyInduction from "@/components/WhyInduction";
import Industries from "@/components/Industries";
import Services from "@/components/Services";
import GroupBrands from "@/components/GroupBrands";
import { SITE_CONFIG } from "@/data/site";
import { buildPageMetadata, SITE_TITLE } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: SITE_TITLE,
  description:
    "Maxwell Induction is a leading commercial induction kitchen equipment manufacturer in Chennai, India. Energy-efficient induction cooktops, boiling pans, bratt pans, woks & steamers.",
  path: "/",
  keywords: [
    "commercial induction kitchen equipment manufacturer",
    "best induction equipment",
    "best induction equipment Maxwell",
    "Maxwell commercial induction kitchen equipment",
    "commercial induction kitchen equipment",
    "commercial induction cooking equipment",
    "industrial induction kitchen equipment",
    "commercial kitchen equipment manufacturer",
    "commercial kitchen equipment suppliers",
    "commercial induction equipment in india",
    "commercial induction equipment manufacturer in chennai",
    "energy efficient induction cooking equipment",
    "hotel kitchen induction equipment",
    "restaurant kitchen equipment",
  ],
});

export default function HomePage() {
  return (
    <div className="w-full">
      {/* 1. HERO */}
      <Hero />

      {/* 4. FEATURED PRODUCTS */}
      <FeaturedEquipment />

      {/* 5. PLAN YOUR INDUCTION KITCHEN */}
      <PlanKitchen />

      {/* 6. WHY INDUCTION */}
      <WhyInduction showBenefits={false} />
   {/* 3. ABOUT / INTRODUCTION */}
      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sky-800 mb-3">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-600"></span>
                About Maxwell Induction
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Powering a Cleaner, Smarter Kitchen
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed font-normal">
                At Maxwell Induction, we believe in smarter technology for a better, sustainable future. Our commercial induction solutions help professional kitchens cook faster, save substantial energy, and create a safer, radically cooler work environment.
              </p>
              <p className="mt-3 text-slate-600 leading-relaxed font-normal text-base">
                By replacing inefficient open fossil fuel flames with high-efficiency electromagnetic heat transfer, Maxwell equipment eliminates radiant heat spillover, eradicates toxic combustion gases, and provides instantaneous temperature repeatability across 20+ commercial models.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span>Direct Pan Heating</span>
                  </div>
                  <p className="mt-1 text-slate-600 text-base leading-relaxed">
                    Direct electromagnetic energy eliminates surrounding radiant heat losses.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center gap-2 font-bold text-slate-900 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span>Operating Cost Assessment</span>
                  </div>
                  <p className="mt-1 text-slate-600 text-base leading-relaxed">
                    Compare measured electricity use and LPG consumption for the same batch using your local rates.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-lg bg-sky-700 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-sky-800 transition"
                >
                  <span>Learn More About Maxwell</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right: Visual Kitchen Showcase */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-3 shadow-lg">
                <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl bg-slate-100">
                  <Image
                    src="/images/cooking_equipment_range.jpg"
                    alt="Maxwell Induction Commercial Kitchen Suite"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-xs font-bold uppercase tracking-wider text-sky-300">
                      Engineered for High-Output Brigades
                    </p>
                    <h3 className="text-base sm:text-lg font-extrabold mt-0.5 text-white">
                      Cleaner, Cooler, and Safer Commercial Kitchens
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    {/* 2. KEY BENEFITS STRIP (SAFE, FAST, CLEAN, COOL, EFFICIENT) */}
      <BenefitStrip />
      {/* 7. INDUSTRIES SERVED */}
      <Industries />

      {/* 8. SERVICES & SUPPORT */}
      <Services />

      {/* 9. MAXWELL GROUP INTEGRATION */}
      <GroupBrands />

      {/* 10. FINAL CONVERSION CTA - HIGHLIGHTED */}
      <section className="relative overflow-hidden py-20 lg:py-28 bg-gradient-to-br from-slate-950 via-sky-950 to-slate-900 text-white text-center border-y border-sky-500/20 shadow-2xl">
        {/* Glowing Ambient Backdrop Orbs */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-sky-500/20 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-24 right-1/4 w-[450px] h-[250px] bg-blue-600/15 blur-[100px] rounded-full pointer-events-none" />
        
        {/* Subtle luminous grid & top highlight line */}
        <div className="absolute inset-0 bg-grid-tech opacity-20 pointer-events-none" />
        <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-sky-400 to-transparent" />

        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Luminous Pulsing Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-sky-500/15 px-4 py-1.5 text-xs font-extrabold uppercase tracking-widest text-sky-300 border border-sky-400/30 shadow-[0_0_20px_rgba(56,189,248,0.25)] mb-6 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-sky-400 animate-pulse" />
            <span>Partnering For A Cleaner, Healthier & More Efficient Tomorrow</span>
          </div>

          {/* Prominent High-Contrast Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight !text-white leading-tight drop-shadow-md">
            Ready to Upgrade Your Commercial Kitchen to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-cyan-200 to-white">
              Induction?
            </span>
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl mx-auto font-normal">
            Contact our factory sales team for model sizing, electrical load recommendations, direct B2B quotations, and Pan-India installation support.
          </p>

          {/* Value Highlights Pill Strip */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-3xl mx-auto text-left sm:text-center">
            <div className="flex items-center justify-center gap-2.5 rounded-xl bg-white/5 border border-white/10 px-4 py-3 backdrop-blur-sm shadow-xs">
              <Zap className="h-4 w-4 text-sky-400 shrink-0" />
              <span className="text-xs font-bold text-white uppercase tracking-wider">Direct Pan Heating</span>
            </div>
            <div className="flex items-center justify-center gap-2.5 rounded-xl bg-white/5 border border-white/10 px-4 py-3 backdrop-blur-sm shadow-xs">
              <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
              <span className="text-xs font-bold text-white uppercase tracking-wider">12 Months OEM Warranty</span>
            </div>
            <div className="flex items-center justify-center gap-2.5 rounded-xl bg-white/5 border border-white/10 px-4 py-3 backdrop-blur-sm shadow-xs">
              <Gauge className="h-4 w-4 text-amber-400 shrink-0" />
              <span className="text-xs font-bold text-white uppercase tracking-wider">Pan-India Technical Team</span>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-white px-8 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-900 shadow-[0_4px_25px_rgba(255,255,255,0.25)] hover:bg-sky-50 hover:shadow-[0_4px_35px_rgba(56,189,248,0.4)] hover:-translate-y-0.5 transition-all"
            >
              <span>Request a Quotation</span>
              <ArrowRight className="h-4 w-4 text-sky-600" />
            </Link>
            <a
              href={`tel:${SITE_CONFIG.contact.primaryPhone.replace(/\s+/g, "")}`}
              className="inline-flex items-center justify-center gap-2.5 rounded-xl border-2 border-sky-400/40 bg-sky-500/10 px-8 py-4 text-xs sm:text-sm font-extrabold uppercase tracking-wider !text-white backdrop-blur-md hover:bg-sky-500/20 hover:border-sky-300 hover:-translate-y-0.5 transition-all shadow-sm"
            >
              <Phone className="h-4 w-4 text-sky-300" />
              <span>Call: {SITE_CONFIG.contact.primaryPhone}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
