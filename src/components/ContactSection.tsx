"use client";

import { useState, useEffect, type FormEvent } from "react";
import {
  CheckCircle2,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Lock,
  ExternalLink,
} from "lucide-react";
import { FIRM_INFO, SERVICES } from "@/data/firmData";

type ContactSectionProps = {
  selectedService?: string;
};

export default function ContactSection({ selectedService }: ContactSectionProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [service, setService] = useState(SERVICES[0].title);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
      setSubmitted(false);
    }
  }, [selectedService]);

  const mailtoHref = (() => {
    const subject = encodeURIComponent(`Consultation Inquiry: ${service} — ${fullName || "Website"}`);
    const body = encodeURIComponent(
      [
        `Name: ${fullName}`,
        `Phone: ${phone}`,
        `Email: ${email}`,
        `Organization / City: ${city}`,
        `Service Required: ${service}`,
        "",
        "Message:",
        message,
      ].join("\n")
    );
    return `mailto:${FIRM_INFO.primaryEmail}?subject=${subject}&body=${body}`;
  })();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative bg-forest text-white overflow-hidden py-20 sm:py-24"
    >
      {/* Real Architectural Boardroom Background Photo */}
      <img
        src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/contact-boardroom.jpg`}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
      />
      {/* Executive Charcoal Gradient Overlay for High Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#11161E]/95 via-[#181F29]/88 to-[#11161E]/82 pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Copy & Direct Contact Numbers */}
          <div className="lg:col-span-6 space-y-6">
            <div className="eyebrow-rule eyebrow-rule-light">
              Get in touch
            </div>

            <h2 className="font-editorial text-[38px] sm:text-[48px] leading-[1.08] tracking-[-0.02em] font-normal text-white">
              Let&apos;s talk about your
              <br />
              audit &amp; advisory needs
            </h2>

            <p className="text-[15.5px] leading-[1.68] text-white/78 max-w-lg">
              Connect directly with our Nagpur Head Office for statutory audits,
              concurrent or internal audit empanelments, physical verifications,
              or project finance advisory.
            </p>

            {/* Direct Lines */}
            <div className="space-y-3 pt-2">
              {FIRM_INFO.contacts.map((contact) => (
                <a
                  key={contact.phone}
                  href={contact.href}
                  className="flex items-center gap-3 text-[14px] text-white/90 hover:text-brass transition-colors group"
                >
                  <span className="w-8 h-8 rounded-full bg-white/10 border border-white/15 flex items-center justify-center shrink-0 group-hover:border-brass/60">
                    <Phone className="w-3.5 h-3.5 text-brass" />
                  </span>
                  <span>
                    <strong className="font-semibold text-white">
                      {contact.name}:
                    </strong>{" "}
                    {contact.phone}
                  </span>
                </a>
              ))}

              <div className="flex items-start gap-3 text-[14px] text-white/90">
                <span className="w-8 h-8 rounded-full bg-white/10 border border-white/15 flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="w-3.5 h-3.5 text-brass" />
                </span>
                <div className="flex flex-col space-y-0.5">
                  <a
                    href={`mailto:${FIRM_INFO.primaryEmail}`}
                    className="hover:text-brass transition-colors"
                  >
                    {FIRM_INFO.primaryEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 text-[13.5px] text-white/80 pt-1">
                <span className="w-8 h-8 rounded-full bg-white/10 border border-white/15 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-brass" />
                </span>
                <p className="leading-relaxed">
                  {FIRM_INFO.addressLine1}, {FIRM_INFO.addressLine2},{" "}
                  {FIRM_INFO.cityPin}
                </p>
              </div>
            </div>
          </div>

          {/* Right White Consultation Form Card */}
          <div className="lg:col-span-6 lg:pl-6">
            <div className="bg-white text-ink rounded-[5px] p-7 sm:p-9 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)] border border-white/20">
              <div className="mb-6">
                <h3 className="font-editorial text-[26px] leading-snug font-medium text-ink">
                  Book a consultation
                </h3>
                <p className="text-[13px] text-slate mt-1">
                  Share your requirement and our partner office will respond promptly.
                </p>
              </div>

              {submitted ? (
                <div className="py-6 space-y-5 text-center">
                  <div className="w-12 h-12 rounded-full bg-forest-muted text-forest flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-editorial text-[22px] text-ink font-medium">
                      Inquiry prepared
                    </h4>
                    <p className="text-[13.5px] text-slate leading-relaxed max-w-sm mx-auto">
                      Thank you{fullName ? `, ${fullName}` : ""}. Since this is a
                      static site, send your drafted inquiry directly via email
                      to reach our partners immediately.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <a
                      href={mailtoHref}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-[4px] bg-accent hover:bg-accent-hover text-white text-[13.5px] font-medium px-5 py-3 transition-colors"
                    >
                      <span>Open in email app</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="w-full sm:w-auto inline-flex items-center justify-center rounded-[4px] border border-border-hair hover:border-forest/40 text-ink text-[13.5px] font-medium px-5 py-3 transition-colors cursor-pointer"
                    >
                      Edit details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="full-name"
                        className="block text-[11.5px] font-semibold text-ink mb-1.5"
                      >
                        Full name
                      </label>
                      <input
                        id="full-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-[3px] border border-border-hair bg-ivory px-3.5 py-2.5 text-[13.5px] text-ink placeholder:text-slate-light/80 focus:outline-none focus:border-forest focus:bg-white transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-[11.5px] font-semibold text-ink mb-1.5"
                      >
                        Phone
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full rounded-[3px] border border-border-hair bg-ivory px-3.5 py-2.5 text-[13.5px] text-ink placeholder:text-slate-light/80 focus:outline-none focus:border-forest focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-[11.5px] font-semibold text-ink mb-1.5"
                      >
                        Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@organization.com"
                        className="w-full rounded-[3px] border border-border-hair bg-ivory px-3.5 py-2.5 text-[13.5px] text-ink placeholder:text-slate-light/80 focus:outline-none focus:border-forest focus:bg-white transition-colors"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="city"
                        className="block text-[11.5px] font-semibold text-ink mb-1.5"
                      >
                        Organization / City
                      </label>
                      <input
                        id="city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g. Nagpur"
                        className="w-full rounded-[3px] border border-border-hair bg-ivory px-3.5 py-2.5 text-[13.5px] text-ink placeholder:text-slate-light/80 focus:outline-none focus:border-forest focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="block text-[11.5px] font-semibold text-ink mb-1.5"
                    >
                      Service required
                    </label>
                    <select
                      id="service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full rounded-[3px] border border-border-hair bg-ivory px-3.5 py-2.5 text-[13.5px] text-ink focus:outline-none focus:border-forest focus:bg-white transition-colors"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Custom Audit Mandate / Empanelment">
                        Custom Audit Mandate / Empanelment
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-[11.5px] font-semibold text-ink mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Briefly describe your audit scope, locations, or timeline..."
                      className="w-full rounded-[3px] border border-border-hair bg-ivory px-3.5 py-2.5 text-[13.5px] text-ink placeholder:text-slate-light/80 focus:outline-none focus:border-forest focus:bg-white transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-[4px] bg-accent hover:bg-accent-hover text-white text-[13.5px] font-semibold px-6 py-3.5 transition-colors cursor-pointer"
                  >
                    <span>Request a callback</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="flex items-center justify-center gap-1.5 text-[11.5px] text-slate pt-1">
                    <Lock className="w-3 h-3 text-forest" />
                    <span>Your inquiry details are kept strictly confidential.</span>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
