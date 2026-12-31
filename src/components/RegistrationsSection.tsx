import { Building2, MapPin, Laptop, Handshake } from "lucide-react";
import { REGISTRATIONS, INFRASTRUCTURE_HIGHLIGHTS, FIRM_INFO } from "@/data/firmData";

const INFRA_ICONS = {
  building: Building2,
  mapPin: MapPin,
  laptop: Laptop,
  handshake: Handshake,
} as const;

export default function RegistrationsSection() {
  return (
    <section
      id="credentials"
      className="bg-ivory py-20 sm:py-24 border-b border-border-hair"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Statutory Credentials Card (mirrors reference Compliance Calendar) */}
          <div className="lg:col-span-6">
            <div className="bg-white border border-border-hair rounded-[5px] overflow-hidden shadow-[0_12px_36px_-22px_rgba(15,23,42,0.18)]">
              {/* Dark Forest Header */}
              <div className="bg-forest text-white px-6 py-4 flex items-center justify-between gap-4">
                <h3 className="font-editorial text-[20px] font-normal">
                  Registrations &amp; empanelment
                </h3>
                <span className="text-[10px] font-semibold tracking-[0.16em] uppercase text-brass whitespace-nowrap">
                  Verified Records
                </span>
              </div>

              {/* Column Labels */}
              <div className="grid grid-cols-12 gap-2 px-6 py-2.5 bg-cream/70 border-b border-border-hair text-[10px] font-semibold tracking-[0.14em] uppercase text-slate">
                <div className="col-span-4 sm:col-span-4">Ref / Date</div>
                <div className="col-span-6 sm:col-span-6">Particulars</div>
                <div className="col-span-2 sm:col-span-2 text-right">Type</div>
              </div>

              {/* Rows */}
              <div className="divide-y divide-border-hair/80">
                {REGISTRATIONS.map((item) => (
                  <div
                    key={item.badge}
                    className="grid grid-cols-12 gap-2 px-6 py-3.5 items-center hover:bg-ivory transition-colors"
                  >
                    <div className="col-span-4 sm:col-span-4 text-[12.5px] font-semibold text-ink font-mono break-all sm:break-normal">
                      {item.value}
                    </div>
                    <div className="col-span-6 sm:col-span-6 text-[13px] text-slate leading-snug">
                      {item.label}
                    </div>
                    <div className="col-span-2 sm:col-span-2 flex justify-end">
                      <span className="inline-block text-[10px] font-semibold tracking-wider text-accent bg-forest-muted px-2 py-0.5 rounded-[2px]">
                        {item.badge}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer Line */}
              <div className="px-6 py-3 bg-cream/50 border-t border-border-hair flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate">
                <span>{FIRM_INFO.legalName} &middot; {FIRM_INFO.designation}</span>
                <span className="font-medium text-forest">
                  {FIRM_INFO.shortAddress}
                </span>
              </div>
            </div>
          </div>

          {/* Right Infrastructure & Readiness Stack (mirrors reference UI) */}
          <div className="lg:col-span-6 lg:pl-2">
            <div className="space-y-3 mb-7">
              <div className="eyebrow-rule">Infrastructure &amp; standing</div>
              <h2 className="font-editorial text-[34px] sm:text-[42px] leading-[1.12] tracking-[-0.02em] text-ink font-normal">
                Empanelled, equipped &amp; ready for national audits
              </h2>
              <p className="text-[14.5px] leading-[1.65] text-slate max-w-lg">
                Registered with ICAI, RBI, C&amp;AG and MEF with dedicated
                office infrastructure in Nagpur and proven multi-state field
                execution capability.
              </p>
            </div>

            <div className="space-y-3">
              {INFRASTRUCTURE_HIGHLIGHTS.map((item) => {
                const Icon = INFRA_ICONS[item.icon as keyof typeof INFRA_ICONS];
                return (
                  <div
                    key={item.title}
                    className="bg-white border border-border-hair hover:border-accent/40 rounded-[4px] p-4 sm:p-5 flex items-start gap-4 transition-colors shadow-[0_2px_10px_-6px_rgba(15,23,42,0.05)]"
                  >
                    <div className="w-9 h-9 rounded-[3px] bg-forest-muted text-accent flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" strokeWidth={1.8} />
                    </div>
                    <div>
                      <h3 className="text-[14.5px] font-semibold text-ink">
                        {item.title}
                      </h3>
                      <p className="text-[13px] leading-[1.58] text-slate mt-0.5">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
