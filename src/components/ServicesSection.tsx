"use client";

import {
  Shield,
  Briefcase,
  FileSpreadsheet,
  BarChart3,
  CheckSquare,
  Scale,
  Boxes,
  ArrowRight,
  PhoneCall,
} from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/firmData";

const ICON_MAP = {
  shield: Shield,
  briefcase: Briefcase,
  fileSpreadsheet: FileSpreadsheet,
  barChart: BarChart3,
  checkSquare: CheckSquare,
  scale: Scale,
  boxes: Boxes,
} as const;

type ServicesSectionProps = {
  onSelectService?: (serviceTitle: string) => void;
};

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const handleSelect = (service: ServiceItem) => {
    onSelectService?.(service.title);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="bg-ivory py-20 sm:py-24 border-b border-border-hair">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 sm:mb-14">
          <div className="lg:col-span-7 space-y-3">
            <div className="eyebrow-rule">What we do</div>
            <h2 className="font-editorial text-[34px] sm:text-[42px] leading-[1.12] tracking-[-0.02em] text-ink font-normal">
              Services built around
              <br />
              assurance &amp; financial clarity
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-[14.5px] leading-[1.65] text-slate max-w-md lg:ml-auto">
              From statutory bank audits and PSU reviews to multi-state physical
              verification and project finance — every assignment is led by an
              accountable partner.
            </p>
          </div>
        </div>

        {/* Hairline Unified Grid (matches reference UI) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 bg-border-hair gap-px border border-border-hair rounded-[4px] overflow-hidden shadow-[0_6px_28px_-18px_rgba(15,23,42,0.12)]">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <article
                key={service.id}
                className="group bg-white hover:bg-ivory p-7 flex flex-col justify-between transition-colors duration-200"
              >
                <div>
                  <div className="w-10 h-10 rounded-[4px] bg-forest-muted text-accent flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors duration-200">
                    <Icon className="w-[18px] h-[18px]" strokeWidth={1.75} />
                  </div>

                  <h3 className="font-editorial text-[21px] leading-[1.25] text-ink font-medium">
                    {service.title}
                  </h3>

                  <p className="text-[13.5px] leading-[1.62] text-slate mt-2.5">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-block text-[10.5px] font-medium text-slate bg-cream border border-border-hair/80 px-2 py-0.5 rounded-[2px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelect(service)}
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-accent hover:text-accent-hover transition-colors cursor-pointer"
                  >
                    <span>Discuss scope</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </article>
            );
          })}

          {/* 8th Balancing CTA Card */}
          <article className="bg-forest text-white p-7 flex flex-col justify-between relative overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute -bottom-10 -right-10 w-36 h-36 rounded-full bg-forest-light/70 blur-2xl pointer-events-none"
            />
            <div className="relative">
              <div className="w-10 h-10 rounded-[4px] bg-white/10 border border-white/15 text-brass flex items-center justify-center mb-6">
                <PhoneCall className="w-[18px] h-[18px]" strokeWidth={1.75} />
              </div>

              <h3 className="font-editorial text-[21px] leading-[1.25] text-white font-normal">
                Need a tailored audit mandate?
              </h3>

              <p className="text-[13.5px] leading-[1.62] text-white/75 mt-2.5">
                Speak directly with our senior partners for multi-location
                empanelment, Big-4 association, or specialized verification
                engagements.
              </p>
            </div>

            <div className="relative mt-6 pt-4 border-t border-white/15">
              <button
                type="button"
                onClick={() => {
                  onSelectService?.("Custom Audit Mandate / Empanelment");
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 text-[13px] font-semibold text-brass hover:text-white transition-colors cursor-pointer"
              >
                <span>Speak with a partner</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
