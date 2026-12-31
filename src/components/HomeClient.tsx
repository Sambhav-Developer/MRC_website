"use client";

import { useState } from "react";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import ServicesSection from "./ServicesSection";
import SectorsSection from "./SectorsSection";
import TrustAndValuesSection from "./TrustAndValuesSection";
import PartnersSection from "./PartnersSection";
import RegistrationsSection from "./RegistrationsSection";
import ExperienceSection from "./ExperienceSection";
import ClientsStrip from "./ClientsStrip";
import ContactSection from "./ContactSection";
import Footer from "./Footer";

export default function HomeClient() {
  const [selectedService, setSelectedService] = useState<string | undefined>(
    undefined
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection onSelectService={setSelectedService} />
        <SectorsSection />
        <TrustAndValuesSection />
        <PartnersSection />
        <RegistrationsSection />
        <ExperienceSection />
        <ClientsStrip />
        <ContactSection selectedService={selectedService} />
      </main>
      <Footer />
    </div>
  );
}
