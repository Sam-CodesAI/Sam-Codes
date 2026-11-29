import React from "react";
import Hero from "@/components/Hero";
import LabSection from "@/components/LabSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import { projectsData } from "@/data/projects";
import { servicesData } from "@/data/services";

export default function HomePage() {
  return (
    <>
      <Hero />
      <LabSection projects={projectsData} />
      <AboutSection />
      <ServicesSection services={servicesData} />
    </>
  );
}
