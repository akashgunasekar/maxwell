"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, ShieldCheck, PhoneCall } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { PRODUCTS } from "@/data/products";

interface ContactFormProps {
  initialProduct?: string;
  onSuccess?: () => void;
}

export default function ContactForm({ initialProduct = "", onSuccess }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    location: "",
    productInterest: initialProduct || "All Products",
    message: "Quotation request",
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [details, setDetails] = useState({ capacity: "", quantity: "", project: "" });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const payload = {
        name: formData.name,
        company: formData.company,
        phone: formData.phone,
        email: formData.email,
        location: formData.location,
        productInterest: formData.productInterest,
        message: formData.message,
        page_url: typeof window !== "undefined" ? window.location.href : "",
      };

      await fetch("https://crm.vfegroups.com/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-API-Key": "mx_07320adb2e93465fba0730616c7039fddaaf28fbacfa8540",
        },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      console.error("[Maxwell CRM] Submission error:", err);
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
      if (onSuccess) {
        setTimeout(() => onSuccess(), 2500);
      }
    }
  };

  const productOptions = [
    "All Products",
    ...PRODUCTS.map((p) => p.name),
    "Other Commercial Requirement",
  ];

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-8 text-center animate-in fade-in">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600 mb-3" />
        <h3 className="text-xl font-bold text-slate-900">Quotation Request Received</h3>
        <p className="mt-2 text-slate-600 max-w-md mx-auto text-base leading-relaxed">
          Thank you, <strong className="text-slate-800">{formData.name}</strong>. Our commercial engineering desk will review your technical requirement for{" "}
          <strong className="text-sky-800">{formData.productInterest}</strong> and get in touch within 24 business hours.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={`tel:${SITE_CONFIG.contact.primaryPhone.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-emerald-800 transition"
          >
            <PhoneCall className="h-4 w-4" />
            <span>Call Directly: {SITE_CONFIG.contact.primaryPhone}</span>
          </a>
          <button
            onClick={() => setSubmitted(false)}
            className="text-xs font-semibold text-slate-600 underline hover:text-slate-900"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  // Capacity, quantity and project details are combined into the existing
  // `message` field so the CRM payload shape stays exactly the same.
  const composeMessage = (d: typeof details) => {
    const parts = [
      d.capacity && `Capacity: ${d.capacity}`,
      d.quantity && `Quantity: ${d.quantity}`,
      d.project && `Project details: ${d.project}`,
    ].filter(Boolean);
    return parts.length ? parts.join("\n") : "Quotation request";
  };

  const updateDetails = (key: keyof typeof details, value: string) => {
    const next = { ...details, [key]: value };
    setDetails(next);
    setFormData({ ...formData, message: composeMessage(next) });
  };

  const labelCls = "block text-sm font-bold text-brand-navy mb-1.5";
  const inputCls =
    "w-full rounded-md border border-transparent bg-sky-50 px-4 py-2.5 text-base text-slate-900 placeholder:text-slate-600 transition focus:border-brand-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20";

  return (
    <form data-maxwell-crm="" onSubmit={handleSubmit} className="space-y-4 text-left">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className={labelCls}>Full name *</label>
          <input id="cf-name" type="text" name="name" required autoComplete="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Your name" className={inputCls} />
        </div>
        <div>
          <label htmlFor="cf-phone" className={labelCls}>Mobile number *</label>
          <input id="cf-phone" type="tel" name="phone" required autoComplete="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="+91" className={inputCls} />
        </div>
      </div>


      <div>
        <label htmlFor="cf-city" className={labelCls}>City *</label>
        <input id="cf-city" type="text" name="location" required autoComplete="address-level2"
          value={formData.location}
          onChange={(e) => setFormData({ ...formData, location: e.target.value })}
          placeholder="Your project city" className={inputCls} />
      </div>

      <div>
        <label htmlFor="cf-product" className={labelCls}>Product *</label>
        <select id="cf-product" name="productInterest" required
          value={formData.productInterest}
          onChange={(e) => setFormData({ ...formData, productInterest: e.target.value })}
          className={inputCls}>
          {productOptions.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-capacity" className={labelCls}>Capacity (optional)</label>
          <input id="cf-capacity" type="text" value={details.capacity}
            onChange={(e) => updateDetails("capacity", e.target.value)}
            placeholder="e.g. 200 L" className={inputCls} />
        </div>
        <div>
          <label htmlFor="cf-quantity" className={labelCls}>Quantity (optional)</label>
          <input id="cf-quantity" type="text" value={details.quantity}
            onChange={(e) => updateDetails("quantity", e.target.value)}
            placeholder="e.g. 2 units" className={inputCls} />
        </div>
      </div>

      <div>
        <label htmlFor="cf-project" className={labelCls}>Project details (optional)</label>
        <textarea id="cf-project" rows={1} value={details.project}
          onChange={(e) => updateDetails("project", e.target.value)}
          placeholder="Application, batch volume or timeline" className={`${inputCls} resize-y`} />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-2 rounded-md bg-brand-blue px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-blue/25 transition hover:bg-brand-blue-hover active:scale-95 disabled:opacity-70"
      >
        <Send className="h-4 w-4" />
        {isSubmitting ? "Sending..." : "Send Quote Request"}
      </button>
    </form>
  );
}
