"use client";

import { useState } from "react";
import { Building2, Landmark, Factory, ShoppingBag, CheckCircle2 } from "lucide-react";
import {
  CORPORATE_EXPERIENCE,
  PSU_EXPERIENCE,
  BANKING_EXPERIENCE,
  RETAIL_AUDITS,
  type ExperienceRow,
} from "@/data/firmData";

type TabId = "corporate" | "psu" | "banking" | "retail";

const TABS: { id: TabId; label: string; count: number; icon: typeof Factory }[] = [
  { id: "corporate", label: "Corporate Sector", count: CORPORATE_EXPERIENCE.length, icon: Factory },
  { id: "psu", label: "PSUs & Govt.", count: PSU_EXPERIENCE.length, icon: Building2 },
  { id: "banking", label: "Banking Sector", count: BANKING_EXPERIENCE.length, icon: Landmark },
  { id: "retail", label: "Retail Audits", count: RETAIL_AUDITS.length, icon: ShoppingBag },
];

function ExperienceTable({ rows }: { rows: ExperienceRow[] }) {
  return (
    <div className="bg-white border border-border-hair rounded-[4px] overflow-hidden shadow-[0_8px_30px_-20px_rgba(15,23,42,0.16)]">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[680px]">
          <thead>
            <tr className="bg-forest text-white text-[11px] font-semibold tracking-[0.12em] uppercase">
              <th className="py-3.5 px-5 sm:px-6 w-[28%]">Client Name</th>
              <th className="py-3.5 px-5 w-[29%]">Location / Branch</th>
              <th className="py-3.5 px-5 w-[31%]">Type of Services</th>
              <th className="py-3.5 px-5 sm:px-6 w-[12%] text-right">
                Association
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-hair/80 text-[13.5px]">
            {rows.map((row) => (
              <tr
                key={row.client}
                className="hover:bg-cream/60 transition-colors"
              >
                <td className="py-4 px-5 sm:px-6 font-semibold text-ink align-top leading-snug">
                  {row.client}
                </td>
                <td className="py-4 px-5 text-slate align-top leading-relaxed">
                  {row.locations}
                </td>
                <td className="py-4 px-5 text-slate align-top leading-relaxed">
                  {row.services}
                </td>
                <td className="py-4 px-5 sm:px-6 align-top text-right whitespace-nowrap">
                  <span className="inline-block text-[11.5px] font-semibold text-accent bg-forest-muted px-2.5 py-1 rounded-[2px]">
                    {row.years}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function ExperienceSection() {
  const [activeTab, setActiveTab] = useState<TabId>("corporate");

  return (
    <section
      id="experience"
      className="bg-cream py-20 sm:py-24 border-b border-border-hair"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-10 sm:mb-12">
          <div className="lg:col-span-7 space-y-3">
            <div className="eyebrow-rule">Track record &amp; credentials</div>
            <h2 className="font-editorial text-[34px] sm:text-[42px] leading-[1.12] tracking-[-0.02em] text-ink font-normal">
              Proven experience across
              <br />
              major Indian institutions
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-[14.5px] leading-[1.65] text-slate max-w-md lg:ml-auto">
              Decades-long associations spanning steel, cement, power, mining,
              nationalized banks and organized retail chains across India.
            </p>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-7" role="tablist" aria-label="Experience categories">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-[4px] text-[13px] font-medium border transition-all cursor-pointer ${
                  isActive
                    ? "bg-forest text-white border-forest shadow-xs"
                    : "bg-white text-slate border-border-hair hover:border-forest/40 hover:text-ink"
                }`}
              >
                <Icon className="w-4 h-4" strokeWidth={1.75} />
                <span>{tab.label}</span>
                <span
                  className={`text-[11px] font-semibold px-1.5 py-0.5 rounded-[2px] ${
                    isActive
                      ? "bg-white/15 text-white"
                      : "bg-cream text-slate"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        {activeTab === "corporate" && (
          <ExperienceTable rows={CORPORATE_EXPERIENCE} />
        )}
        {activeTab === "psu" && <ExperienceTable rows={PSU_EXPERIENCE} />}
        {activeTab === "banking" && <ExperienceTable rows={BANKING_EXPERIENCE} />}
        {activeTab === "retail" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {RETAIL_AUDITS.map((retail) => (
              <article
                key={retail.client}
                className="bg-white border border-border-hair rounded-[4px] overflow-hidden shadow-[0_8px_28px_-20px_rgba(15,23,42,0.16)] flex flex-col justify-between"
              >
                <div>
                  <div className="bg-forest text-white px-6 py-5 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[10.5px] font-semibold tracking-[0.16em] uppercase text-brass">
                        {retail.region}
                      </p>
                      <h3 className="font-editorial text-[24px] font-normal mt-0.5">
                        {retail.client}
                      </h3>
                    </div>
                    <span className="font-editorial text-[24px] leading-none text-white border border-white/25 bg-white/10 px-3.5 py-2 rounded-[3px] whitespace-nowrap">
                      {retail.metric}
                    </span>
                  </div>

                  <div className="p-6 space-y-5">
                    <div className="flex flex-wrap gap-1.5">
                      {retail.formats.map((format) => (
                        <span
                          key={format}
                          className="text-[11px] font-medium bg-sand text-ink px-2.5 py-1 rounded-[2px]"
                        >
                          {format}
                        </span>
                      ))}
                    </div>

                    <ul className="space-y-3">
                      {retail.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[13.5px] leading-[1.6] text-slate"
                        >
                          <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <p className="text-[11.5px] text-slate mt-5">
          Note: Engagements executed directly or through associates (including
          assignments in association with Big-4 firms &amp; Finmart Advisory Pvt.
          Ltd.), as documented in the official MRC Firm Profile.
        </p>
      </div>
    </section>
  );
}
