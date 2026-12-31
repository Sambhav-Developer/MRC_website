import { ShieldCheck } from "lucide-react";
import { FIRM_INFO, SERVICES } from "@/data/firmData";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-border-hair">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 border border-forest/80 bg-ivory flex items-center justify-center rounded-[2px]">
                <span className="font-editorial text-[14px] font-semibold tracking-wider text-forest">
                  MRC
                </span>
              </div>
              <div className="leading-tight">
                <p className="font-editorial text-[18px] font-medium text-ink">
                  {FIRM_INFO.displayName}
                </p>
                <p className="text-[9px] font-semibold tracking-[0.2em] uppercase text-slate">
                  {FIRM_INFO.designation}
                </p>
              </div>
            </div>

            <p className="text-[13px] leading-[1.65] text-slate max-w-xs">
              40-year partnership firm of Chartered Accountants serving
              corporates, PSUs, nationalized banks and retail organizations
              across India since {FIRM_INFO.establishedYear}.
            </p>

            <div className="inline-flex items-center gap-2 text-[11.5px] font-medium text-forest bg-forest-muted border border-forest/15 px-3 py-1.5 rounded-[3px]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>
                ICAI {FIRM_INFO.icaiRegNo} &middot; RBI UCN {FIRM_INFO.rbiUcn}
              </span>
            </div>
          </div>

          {/* Head Office */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-ink">
              Head Office
            </h4>
            <address className="not-italic text-[13px] leading-[1.7] text-slate">
              <p className="font-medium text-ink">{FIRM_INFO.legalName}</p>
              <p>{FIRM_INFO.addressLine1}</p>
              <p>{FIRM_INFO.addressLine2}</p>
              <p>{FIRM_INFO.cityPin}</p>
            </address>
          </div>

          {/* Direct Contacts */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-ink">
              Direct Contact
            </h4>
            <div className="text-[13px] leading-[1.75] text-slate space-y-1">
              {FIRM_INFO.contacts.map((contact) => (
                <p key={contact.phone}>
                  {contact.name}:{" "}
                  <a
                    href={contact.href}
                    className="hover:text-forest transition-colors"
                  >
                    {contact.phone}
                  </a>
                </p>
              ))}
              <p className="pt-1">
                <a
                  href={`mailto:${FIRM_INFO.primaryEmail}`}
                  className="hover:text-forest transition-colors block"
                >
                  {FIRM_INFO.primaryEmail}
                </a>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-ink">
              Services
            </h4>
            <ul className="space-y-2 text-[13px] text-slate">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="hover:text-forest transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-border-hair bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11.5px] text-slate">
          <p>
            &copy; {new Date().getFullYear()} {FIRM_INFO.legalName},{" "}
            {FIRM_INFO.designation}. All rights reserved.
          </p>
          <p>
            Information presented strictly per firm profile &amp; ICAI guidelines.
          </p>
        </div>
      </div>
    </footer>
  );
}
