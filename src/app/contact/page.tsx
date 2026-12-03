import React from "react";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactForm from "@/components/ContactForm";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Sales in Chennai",
  description:
    "Contact Maxwell Induction in Mel Ayanambakkam, Chennai. Get B2B factory direct quotes, electrical sizing guidance, and Pan-India commercial induction support.",
  path: "/contact",
  keywords: [
    "commercial induction equipment manufacturer in chennai",
    "commercial induction kitchen equipment in india",
    "commercial kitchen equipment manufacturer in tamil nadu",
    "contact maxwell induction",
    "commercial induction price inquiry",
    "industrial induction equipment supplier in india",
  ],
});

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string | string[] }>;
}) {
  const { product } = await searchParams;
  const initialProduct = typeof product === "string" ? product : "";

  const phoneRaw = SITE_CONFIG.contact.primaryPhone.replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${phoneRaw}?text=${encodeURIComponent(
    "Hello Maxwell Induction, I am interested in your commercial induction equipment and would like to request technical specifications and a quotation."
  )}`;

  return (
    <div className="w-full bg-white py-6 lg:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: "Contact Us" }]} />

        <div className="mt-3 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left: navy sales panel */}
          <aside className="flex flex-col rounded-2xl bg-brand-navy p-8 text-white shadow-xl shadow-brand-navy/20 sm:p-9 lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky-200">Factory Direct Sales</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              Request a Quotation
            </h1>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-slate-200">
              Share your equipment and capacity needs. Our team can help with model selection.
            </p>

            <div className="mt-auto pt-8">
              <p className="text-sm font-bold text-sky-200">Call Sales</p>
              <a
                href={`tel:${SITE_CONFIG.contact.primaryPhone.replace(/\s+/g, "")}`}
                className="mt-1 inline-flex items-center gap-2 text-2xl font-extrabold tracking-tight hover:text-sky-200"
              >
                <Phone className="h-5 w-5" />
                {SITE_CONFIG.contact.primaryPhone}
              </a>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-md bg-brand-blue px-6 py-3.5 text-sm font-bold text-white ring-1 ring-white/15 transition hover:bg-brand-blue-hover active:scale-95"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Sales
            </a>

            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="mt-8 inline-flex items-center gap-2 text-base hover:text-sky-200"
            >
              <Mail className="h-4 w-4 text-sky-200" />
              {SITE_CONFIG.contact.email}
            </a>
            <p className="mt-4 flex items-start gap-2 leading-relaxed text-slate-200 text-base">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-200" />
              <span>
                {SITE_CONFIG.contact.address.line1}
                <br />
                {SITE_CONFIG.contact.address.locality}, {SITE_CONFIG.contact.address.city} - {SITE_CONFIG.contact.address.pincode}
              </span>
            </p>
          </aside>

          {/* Right: form */}
          <section id="quote-form" className="scroll-mt-28 lg:col-span-7" aria-labelledby="quote-form-heading">
            <h2 id="quote-form-heading" className="text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
              Tell us what you need
            </h2>
            <p className="mt-1.5 mb-5 text-slate-600 text-base leading-relaxed">
              {initialProduct
                ? `Enquiry from the ${initialProduct} page.`
                : "Fill in your details and our sales engineers will get back to you."}
            </p>

            <ContactForm key={initialProduct} initialProduct={initialProduct} />
          </section>
        </div>
      </div>
    </div>
  );
}
