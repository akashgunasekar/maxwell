import { BookOpen } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

const phone = SITE_CONFIG.contact.whatsapp.replace(/\D/g, "");
const message = "Hello Maxwell Induction, could you please send me your commercial induction equipment brochure?";
const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

export default function BrochureButton() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Request the Maxwell brochure on WhatsApp"
      className="group fixed bottom-6 left-6 z-50 flex items-center gap-3 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-blue"
    >
      <span className="grid size-14 shrink-0 place-items-center rounded-full bg-whatsapp text-white shadow-[0_6px_25px_rgba(37,211,102,0.45)] transition-colors group-hover:bg-whatsapp-hover sm:size-16">
        <BookOpen className="size-7 sm:size-8" aria-hidden="true" />
      </span>
      <span className="hidden whitespace-nowrap rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-900 shadow-lg sm:block">
        Get brochure on WhatsApp
      </span>
    </a>
  );
}
