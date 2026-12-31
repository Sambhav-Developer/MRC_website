"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Users, Award } from "lucide-react";
import {
  PARTNERS,
  TEAM_ASSOCIATES,
  FIRM_HIERARCHY_GROUPS,
  type Partner,
} from "@/data/firmData";

const TONE_STYLES: Record<Partner["accentTone"], string> = {
  forest: "bg-sand/80 text-ink border-b border-border-hair",
  slate: "bg-[#EEF2F6] text-ink border-b border-border-hair",
  moss: "bg-forest-muted/80 text-ink border-b border-border-hair",
  sand: "bg-sand/60 text-ink border-b border-border-hair",
};

export default function PartnersSection() {
  const [showHierarchy, setShowHierarchy] = useState(false);

  return (
    <section
      id="partners"
      className="bg-cream py-20 sm:py-24 border-b border-border-hair"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12 sm:mb-14">
          <div className="lg:col-span-7 space-y-3">
            <div className="eyebrow-rule">Our partners</div>
            <h2 className="font-editorial text-[34px] sm:text-[42px] leading-[1.12] tracking-[-0.02em] text-ink font-normal">
              The people who sign your accounts
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <p className="text-[14.5px] leading-[1.65] text-slate max-w-md lg:ml-auto">
              Fellow and Associate members of ICAI bringing decades of combined
              experience across corporate, banking, PSU and statutory audits.
            </p>
          </div>
        </div>

        {/* 6 Partner Cards (3x2 grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PARTNERS.map((partner) => (
            <article
              key={partner.memNo}
              className="bg-white border border-border-hair rounded-[4px] overflow-hidden flex flex-col justify-between hover:border-accent/40 hover:shadow-[0_12px_30px_-18px_rgba(15,23,42,0.16)] transition-all duration-200"
            >
              {/* Clean Light Architectural Header Band */}
              <div
                className={`relative px-6 py-5 flex items-center justify-between overflow-hidden ${
                  TONE_STYLES[partner.accentTone]
                }`}
              >
                <div className="relative flex items-center gap-4">
                  <div className="w-12 h-12 rounded-[4px] bg-forest text-white flex items-center justify-center shrink-0 shadow-xs">
                    <span className="font-editorial text-[19px] tracking-wider font-normal">
                      {partner.initials}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold tracking-[0.14em] uppercase text-accent block">
                      Mem. No. {partner.memNo}
                    </span>
                    <span className="text-[12px] text-slate font-medium">
                      {partner.experienceYears}
                    </span>
                  </div>
                </div>
              </div>

              {/* Partner Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div>
                  <h3 className="font-editorial text-[22px] leading-snug text-ink font-medium">
                    {partner.name}
                  </h3>
                  <p className="text-[12.5px] font-semibold text-accent mt-0.5">
                    {partner.role}
                  </p>
                  <p className="text-[13.5px] leading-[1.6] text-slate mt-3">
                    {partner.experience}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border-hair/70">
                  {partner.qualifications.map((q) => (
                    <span
                      key={q}
                      className="inline-block text-[10.5px] font-semibold tracking-wide text-slate bg-cream border border-border-hair px-2.5 py-0.5 rounded-[2px]"
                    >
                      {q}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Qualified Resources & Team Strip */}
        <div className="mt-10 bg-white border border-border-hair rounded-[4px] p-6 sm:p-7">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-3.5 max-w-sm">
              <div className="w-10 h-10 rounded-[4px] bg-forest-muted text-forest flex items-center justify-center shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-editorial text-[19px] text-ink font-medium">
                  Qualified Associates &amp; Team
                </h3>
                <p className="text-[12.5px] text-slate mt-0.5 leading-relaxed">
                  Supported by cross-disciplinary specialists and trained audit
                  executives.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 flex-1">
              {TEAM_ASSOCIATES.map((member) => (
                <div
                  key={member.name}
                  className="bg-cream/70 border border-border-hair/80 rounded-[3px] px-3.5 py-3"
                >
                  <p className="text-[13px] font-semibold text-ink">
                    {member.name}
                  </p>
                  <p className="text-[11px] text-slate mt-0.5">
                    {member.credential}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Collapsible Firm Hierarchy Tree (from PDF Page 4) */}
          <div className="mt-6 pt-5 border-t border-border-hair/80">
            <button
              type="button"
              onClick={() => setShowHierarchy((prev) => !prev)}
              className="inline-flex items-center gap-2 text-[13px] font-semibold text-forest hover:text-forest-light transition-colors cursor-pointer"
              aria-expanded={showHierarchy}
            >
              <Award className="w-4 h-4" />
              <span>
                {showHierarchy
                  ? "Hide firm hierarchy & audit teams"
                  : "View firm hierarchy & audit teams"}
              </span>
              {showHierarchy ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>

            {showHierarchy && (
              <div className="mt-6 space-y-5">
                {FIRM_HIERARCHY_GROUPS.map((group) => (
                  <div key={group.lead} className="space-y-5">
                    <div className="flex justify-center">
                      <div className="bg-forest text-white px-6 py-3 rounded-[4px] text-center shadow-xs">
                        <p className="font-editorial text-[18px] font-medium">
                          {group.lead}
                        </p>
                        <p className="text-[11px] text-brass uppercase tracking-wider mt-0.5">
                          {group.leadRole}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {group.branches.map((branch) => (
                        <div
                          key={branch.head}
                          className="border border-border-hair bg-ivory rounded-[4px] p-4 space-y-3"
                        >
                          <div className="pb-2.5 border-b border-border-hair">
                            <p className="text-[13.5px] font-semibold text-ink">
                              {branch.head}
                            </p>
                            <p className="text-[11px] text-forest font-medium mt-0.5">
                              {branch.focus}
                            </p>
                          </div>
                          <ul className="space-y-1.5">
                            {branch.members.map((m) => (
                              <li
                                key={m}
                                className="text-[12px] text-slate flex items-center gap-2"
                              >
                                <span className="w-1 h-1 rounded-full bg-brass shrink-0" />
                                <span>{m}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
