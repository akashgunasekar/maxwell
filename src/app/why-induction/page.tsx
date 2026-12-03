import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import WhyInduction from "@/components/WhyInduction";
import { ArrowRight, CheckCircle2, ShieldCheck, Phone } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Why Choose Commercial Induction Cooking?",
  description:
    "Learn how commercial induction works and compare it with LPG. Find answers about cookware, electrical supply, operating costs, and bulk cooking equipment.",
  path: "/why-induction",
  keywords: [
    "benefits of commercial induction cooking equipment",
    "induction vs lpg",
    "energy efficiency of commercial induction kitchen equipment",
    "why hotels should switch to commercial induction equipment",
    "commercial induction cooking equipment",
    "best induction equipment",
  ],
});

const faqs = [
  {
    question: "How does commercial induction cooking work?",
    answer: "An induction coil creates a magnetic field that heats the base of compatible cookware. The cookware transfers heat to the food. Changing the power setting changes how quickly heat is delivered to the pan.",
  },
  {
    question: "Can I use my existing cookware on an induction cooktop?",
    answer: "Check whether a magnet sticks firmly to the base. Cast iron and induction-compatible stainless steel usually work. Confirm the base size and shape against the equipment specifications, especially for a recessed wok range.",
  },
  {
    question: "Does commercial induction equipment need three-phase power?",
    answer: "It depends on the model. Maxwell lists 220 V for its 5 kW tabletop idli steamer and 415 V three-phase for its 8–18 kW commercial flat range. Check the selected model’s voltage and rated power with a qualified electrician before installation.",
  },
  {
    question: "Is commercial induction cheaper to run than LPG?",
    answer: "Operating costs depend on local prices and the work your kitchen does. For the same batch size and finished result, multiply electricity used in kWh by the electricity tariff and LPG used in kilograms by the LPG price per kilogram. Include preheating and idle time in both measurements.",
  },
  {
    question: "Which induction equipment should I choose for bulk cooking?",
    answer: "Choose a boiling pan for soups, stocks, and lentils, a bratt pan for browning or braising in a wide vessel, and a multi-food steamer for tray-based batches. Compare capacity, electrical supply, and how staff will unload each batch.",
    link: "/products/bulk-cooking",
  },
];

export default function WhyInductionPage() {
  return (
    <div className="w-full bg-slate-50 py-10 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Why Induction" }]} />

        {/* Top Header */}
        <div className="mb-10 text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-sky-800 mb-3 border border-sky-200">
            Source-Derived Operational Advantages
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Why Choose Induction Cooking?
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
            The Maxwell brochure outlines five core principles that make induction the smart, clean, and cost-effective choice for modern high-output commercial kitchens.
          </p>
        </div>

        {/* Why Induction Main Component */}
        <WhyInduction showHeading={false} />

        {/* Comparative Operational Metric Card */}
        <div className="mt-14 rounded-2xl border border-slate-200 bg-white p-8 shadow-xs">
          <h2 className="text-xl font-bold text-slate-900 mb-6 text-center">
            Comparing Commercial Induction vs Conventional Commercial Gas
          </h2>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-xs sm:text-sm">
              <thead className="bg-slate-50 font-bold uppercase tracking-wider text-slate-700">
                <tr>
                  <th className="px-4 py-3 text-left">Key Evaluation Factor</th>
                  <th className="px-4 py-3 text-left text-sky-800">Maxwell Induction</th>
                  <th className="px-4 py-3 text-left text-slate-500">Commercial Gas / LPG</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">Thermal Energy Efficiency</td>
                  <td className="px-4 py-3 font-bold text-sky-800">Heats compatible cookware directly</td>
                  <td className="px-4 py-3 text-slate-500">Transfers heat from a burner flame</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">Operating Cost Comparison</td>
                  <td className="px-4 py-3 font-bold text-emerald-700">Electricity used per batch × electricity tariff</td>
                  <td className="px-4 py-3 text-slate-500">LPG used per batch × price per kilogram</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">Open Flame & Fire Risk</td>
                  <td className="px-4 py-3 font-bold text-emerald-700">No open burner flame</td>
                  <td className="px-4 py-3 text-slate-500">Volatile flame & gas leak danger</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">Kitchen Ambient Temperature</td>
                  <td className="px-4 py-3 font-bold text-sky-800">Cool Kitchen / Minimal Heat Spill</td>
                  <td className="px-4 py-3 text-slate-500">Extreme radiant heat & high exhaust load</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">Cleaning & Maintenance</td>
                  <td className="px-4 py-3 font-bold text-sky-800">Smooth Ceran Glass / Wipe Clean</td>
                  <td className="px-4 py-3 text-slate-500">Heavy iron grates & baked grease traps</td>
                </tr>
                <tr>
                  <td className="px-4 py-3 font-semibold text-slate-900">Auto Safety Shut-Off</td>
                  <td className="px-4 py-3 font-bold text-emerald-700">Instant shut-down on pan removal</td>
                  <td className="px-4 py-3 text-slate-500">Continuous flame burns regardless of pan</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <section aria-labelledby="induction-faqs" className="mx-auto mt-14 max-w-3xl">
          <h2 id="induction-faqs" className="text-2xl font-extrabold sm:text-3xl">
            Frequently Asked Questions About Commercial Induction
          </h2>
          <div className="mt-5 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-5 sm:px-7">
            {faqs.map(({ question, answer, link }) => (
              <div key={question} className="py-5">
                <h3 className="text-lg font-bold">{question}</h3>
                <p className="mt-2 text-base leading-relaxed text-slate-700">{answer}</p>
                {link && (
                  <Link href={link} className="mt-2 inline-block font-semibold text-brand-blue underline underline-offset-2">
                    Compare bulk cooking equipment
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA Strip */}
        <div className="mt-12 rounded-2xl bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 p-8 text-white text-center border border-sky-500/20 shadow-xl">
          <h3 className="text-xl sm:text-2xl font-extrabold !text-white">
            Ready to Transition Your Kitchen to Induction?
          </h3>
          <p className="mt-2 text-sky-200 max-w-xl mx-auto text-base leading-relaxed">
            Our engineers provide free kitchen electrical requirement assessments and return-on-investment calculations for your commercial setup.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-lg bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-sky-900 hover:bg-sky-50 transition"
            >
              Request a Quotation
            </Link>
            <Link
              href="/products"
              className="rounded-lg border border-sky-400 bg-sky-800/60 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-sky-800 transition"
            >
              Browse Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
