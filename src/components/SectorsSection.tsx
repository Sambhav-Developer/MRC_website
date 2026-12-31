import {
  Factory,
  Layers,
  Zap,
  Landmark,
  ShoppingBag,
  ShieldCheck,
  Compass,
  Cpu,
  Building2,
  Sprout,
  Briefcase,
  Award,
} from "lucide-react";
import { SECTORS } from "@/data/firmData";

const SECTOR_ICONS = {
  factory: Factory,
  layers: Layers,
  zap: Zap,
  landmark: Landmark,
  shoppingBag: ShoppingBag,
  shieldCheck: ShieldCheck,
  compass: Compass,
  cpu: Cpu,
  building2: Building2,
  sprout: Sprout,
  briefcase: Briefcase,
  award: Award,
} as const;

export default function SectorsSection() {
  return (
    <section id="sectors" className="bg-sand py-16 sm:py-20 border-b border-border-hair">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Heading */}
          <div className="lg:col-span-4 space-y-3">
            <div className="eyebrow-rule">Sectors served</div>
            <h2 className="font-editorial text-[32px] sm:text-[38px] leading-[1.14] tracking-[-0.02em] text-ink font-normal">
              Sector depth across India&apos;s core economy
            </h2>
            <p className="text-[14px] leading-[1.6] text-slate pt-1">
              Contributing to industrial, banking, agricultural, PSU and service
              sector growth with grounded operational understanding.
            </p>
          </div>

          {/* Right Pill/Card Grid */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {SECTORS.map((sector) => {
              const Icon = SECTOR_ICONS[sector.icon];
              return (
                <div
                  key={sector.name}
                  className="bg-white/95 hover:bg-white border border-border-hair/90 hover:border-accent/40 rounded-[4px] px-4 py-3.5 flex items-center gap-2.5 transition-all duration-150 shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
                >
                  <Icon
                    className="w-4 h-4 text-accent shrink-0"
                    strokeWidth={1.7}
                  />
                  <span className="text-[12.5px] font-medium text-ink leading-snug">
                    {sector.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
