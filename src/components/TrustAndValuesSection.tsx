import { FOUR_PILLARS, VISION_MISSION, FIRM_INFO } from "@/data/firmData";

export default function TrustAndValuesSection() {
  return (
    <section id="about" className="bg-ivory py-20 sm:py-24 border-b border-border-hair">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Real Editorial Photo + Quote Overlay */}
          <div className="lg:col-span-5 relative pb-12 sm:pb-16">
            <div className="relative rounded-[6px] overflow-hidden border border-border-hair bg-sand shadow-[0_20px_50px_-24px_rgba(15,23,42,0.22)]">
              <img
                src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/about-desk.jpg`}
                alt="Finance professional annotating printed financial statements on an oak conference desk"
                className="w-full aspect-[4/5] object-cover object-center block"
              />
              {/* Subtle Bottom Vignette for Depth */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/35 to-transparent pointer-events-none"
              />
            </div>

            {/* Overlapping Dark Charcoal Quote Card */}
            <div className="relative sm:absolute sm:left-6 sm:right-6 sm:bottom-0 -mt-8 sm:mt-0 mx-4 sm:mx-0 rounded-[4px] bg-forest border border-white/10 p-6 shadow-[0_18px_40px_-14px_rgba(15,23,42,0.38)] text-white">
              <span
                aria-hidden="true"
                className="font-editorial text-[34px] leading-none text-brass block -mb-2"
              >
                &ldquo;
              </span>
              <blockquote className="font-editorial italic text-[16px] leading-[1.5] text-white/95">
                Punctuality, Efficiency, Manpower and Diligence are the four
                pillars of value &amp; strength of our firm.
              </blockquote>
              <p className="text-[11px] text-white/75 mt-3 tracking-wide">
                <strong className="text-white font-medium">
                  CA Mahesh Rathi
                </strong>{" "}
                &middot; Founder &amp; Senior Partner (FCA, Mem. 037994)
              </p>
            </div>
          </div>

          {/* Right Four Pillars Numbered List + Vision/Mission */}
          <div className="lg:col-span-7 lg:pl-4 space-y-8">
            <div className="space-y-3">
              <div className="eyebrow-rule">Vision, Mission &amp; Values</div>
              <h2 className="font-editorial text-[34px] sm:text-[42px] leading-[1.12] tracking-[-0.02em] text-ink font-normal">
                Four decades of practice
                <br />
                you can sign off on
              </h2>
              <p className="text-[15px] leading-[1.65] text-slate max-w-xl pt-1">
                Founded as a proprietorship on{" "}
                <span className="font-medium text-ink">{FIRM_INFO.establishedDate}</span>{" "}
                and converted into a partnership on{" "}
                <span className="font-medium text-ink">{FIRM_INFO.partnershipDate}</span>{" "}
                — serving India&apos;s core sectors strictly within ICAI standards.
              </p>
            </div>

            <div className="divide-y divide-border-hair border-t border-b border-border-hair">
              {FOUR_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="py-5 flex items-start gap-5 sm:gap-6 group"
                >
                  <span className="font-editorial text-[20px] sm:text-[22px] text-accent/70 group-hover:text-accent transition-colors font-medium shrink-0 w-9 pt-0.5 tabular-nums">
                    {pillar.number}
                  </span>
                  <div className="space-y-1">
                    <h3 className="text-[15.5px] font-semibold text-ink">
                      {pillar.title}
                    </h3>
                    <p className="text-[13.5px] leading-[1.62] text-slate">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Clean Vision & Mission Pair */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-cream border border-border-hair rounded-[4px] p-5">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-accent mb-1.5">
                  Our Vision
                </p>
                <p className="text-[13px] leading-[1.6] text-slate">
                  {VISION_MISSION.vision}
                </p>
              </div>
              <div className="bg-cream border border-border-hair rounded-[4px] p-5">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-accent mb-1.5">
                  Our Mission
                </p>
                <p className="text-[13px] leading-[1.6] text-slate">
                  {VISION_MISSION.mission}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
