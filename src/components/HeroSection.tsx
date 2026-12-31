import { ArrowRight, CheckCircle2 } from "lucide-react";
import { FIRM_INFO, HERO_STATS } from "@/data/firmData";

export default function HeroSection() {
  return (
    <section id="home" className="bg-cream">
      {/* Main Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 md:pt-16 md:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-7">
            <div className="eyebrow-rule">
              Established {FIRM_INFO.establishedYear} &middot; Nagpur
            </div>

            <h1 className="font-editorial text-[44px] sm:text-[54px] lg:text-[62px] leading-[1.06] tracking-[-0.02em] text-ink font-normal">
              Four decades of
              <br />
              <em className="italic font-normal text-accent">trusted</em> assurance.
            </h1>

            <p className="text-[16px] sm:text-[17px] leading-[1.68] text-slate max-w-xl">
              Audit, assurance, banking, PSU and management consultancy for
              leading Indian corporates, public sector undertakings and banks —
              led directly by six qualified Chartered Accountant partners from
              our Nagpur head office.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-[4px] bg-accent hover:bg-accent-hover text-white text-[13.5px] font-medium px-6 py-3.5 transition-all shadow-xs"
              >
                <span>Book a consultation</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-[4px] border border-border-hair bg-white hover:border-ink/30 hover:bg-sand/40 text-ink text-[13.5px] font-medium px-6 py-3.5 transition-all"
              >
                Explore our services
              </a>
            </div>

            {/* Subtle Trust Markers */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-2 text-[12.5px] text-slate">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
                ICAI Reg. {FIRM_INFO.icaiRegNo}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
                C&amp;AG Empanelled ({FIRM_INFO.cagNo})
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
                RBI UCN {FIRM_INFO.rbiUcn}
              </span>
            </div>
          </div>

          {/* Right Editorial Photography Column */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-[580px] lg:ml-auto lg:mr-0 pb-6 sm:pb-10">
              {/* Subtle Back Frame */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-3.5 -right-3.5 bottom-14 left-10 rounded-[6px] border border-accent/20 pointer-events-none"
              />

              {/* Crisp Corporate Photo */}
              <div className="relative rounded-[6px] overflow-hidden border border-border-hair bg-white shadow-[0_24px_60px_-24px_rgba(15,23,42,0.22)]">
                <img
                  src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/hero-office.jpg`}
                  alt="Chartered Accountants reviewing financial reports and laptop in a modern daylight office"
                  className="w-full aspect-[4/3] object-cover object-top block"
                />
              </div>

              {/* Overlapping Crisp White Stat Card */}
              <div className="relative sm:absolute sm:-left-6 sm:bottom-0 mt-4 sm:mt-0 w-full sm:w-[270px] rounded-[4px] bg-white border border-border-hair shadow-[0_14px_34px_-12px_rgba(15,23,42,0.16)] p-5">
                <p className="font-editorial text-[28px] leading-none text-accent font-medium">
                  40+ yrs
                </p>
                <p className="text-[12px] leading-[1.5] text-slate mt-2">
                  of continuous professional service since{" "}
                  <span className="font-medium text-ink">03 Feb 1986</span> —
                  converted into partnership in April 2000.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Width Charcoal Stats Band */}
      <div className="bg-forest text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/12">
            {HERO_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`py-8 sm:py-10 ${
                  idx % 2 === 1 ? "pl-5 sm:pl-8" : "pr-5 sm:pr-8"
                } lg:px-8 ${idx === 0 ? "lg:pl-0" : ""} ${
                  idx === HERO_STATS.length - 1 ? "lg:pr-0" : ""
                }`}
              >
                <p className="font-editorial text-[34px] sm:text-[42px] leading-none font-normal tracking-[-0.02em] text-white">
                  {stat.value}
                  {stat.suffix && (
                    <span className="text-[20px] sm:text-[24px] text-brass ml-1 font-normal italic">
                      {stat.suffix}
                    </span>
                  )}
                </p>
                <p className="text-[12.5px] leading-[1.55] text-white/75 mt-2.5 max-w-[210px]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
