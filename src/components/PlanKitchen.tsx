import Image from "next/image";
import Link from "next/link";
import { ClipboardCheck, PlugZap, Headset } from "lucide-react";

const STEPS = [
  { title: "Equipment selection", desc: "Match pan capacity and cooking stations to peak service.", icon: ClipboardCheck },
  { title: "Site requirements", desc: "Confirm equipment positions, power, water, drainage and exhaust.", icon: PlugZap },
  { title: "Service & technical support", desc: "Get troubleshooting, operating guidance and long-term assistance.", icon: Headset },
];

// Illustrative: LPG Rs. 140/kg, electricity Rs. 12/kWh
const COSTS = [
  { equipment: "Frying pan", lpg: 140, induction: 74.4 },
  { equipment: "Bratt pan", lpg: 280, induction: 148.8 },
  { equipment: "Boiling pan", lpg: 420, induction: 223.2 },
];

const rs = (n: number) => `Rs. ${n.toFixed(2)}`;

export default function PlanKitchen() {
  return (
    <section className="bg-white py-14 lg:py-20" aria-labelledby="plan-kitchen-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="plan-kitchen-heading" className="text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl">
          Commercial Induction Kitchen Planning & Design
        </h2>
        <p className="mt-2 text-slate-600 text-base leading-relaxed">
          Plan cooking stations around your menu, peak batch sizes, electrical load and kitchen workflow.
        </p>

        <Link href="/services" className="mt-3 inline-block text-sm font-bold text-brand-blue hover:underline">
          Explore commercial kitchen planning services
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <figure className="flex flex-col rounded-xl bg-sky-50 p-4">
            <div className="relative aspect-[6/5] w-full overflow-hidden rounded-lg bg-white">
              <Image
                src="/images/bulk-kitchen-layout.png"
                alt="Bulk kitchen layout drawing showing induction cooking, prep and wash stations"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-contain"
              />
            </div>
            <figcaption className="mt-3 px-1 text-sm font-bold text-brand-blue">
              Bulk kitchen layout example
            </figcaption>
          </figure>

          <div className="flex flex-col gap-4">
            {STEPS.map(({ title, desc, icon: Icon }) => (
              <div
                key={title}
                className="flex flex-1 items-start gap-4 rounded-xl bg-sky-50 p-5 transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-blue text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-brand-navy">{title}</h3>
                  <p className="mt-1.5 text-slate-600 text-base leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 rounded-xl bg-brand-navy p-6 text-white sm:p-8">
          <h3 className="text-2xl font-extrabold text-white">Gas vs Induction</h3>
          <p className="mt-2 text-slate-300 text-base leading-relaxed">
            Illustrative energy cost per equal-output batch &nbsp;|&nbsp; LPG Rs. 140/kg &nbsp;|&nbsp; Electricity Rs. 12/kWh
          </p>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead>
                <tr className="text-sky-200">
                  <th className="pb-3 font-bold">Equipment</th>
                  <th className="pb-3 font-bold">LPG cost</th>
                  <th className="pb-3 font-bold">Induction cost</th>
                  <th className="pb-3 font-bold">Example saving</th>
                </tr>
              </thead>
              <tbody>
                {COSTS.map((c) => (
                  <tr key={c.equipment} className="border-t border-white/10">
                    <td className="py-2.5">{c.equipment}</td>
                    <td className="py-2.5">{rs(c.lpg)}</td>
                    <td className="py-2.5">{rs(c.induction)}</td>
                    <td className="py-2.5 font-bold text-emerald-300">{rs(c.lpg - c.induction)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 text-slate-300 text-base leading-relaxed">
            Illustrative inputs. Validate consumption using the same recipe, cooked quantity and starting temperature.
          </p>
        </div>
      </div>
    </section>
  );
}
