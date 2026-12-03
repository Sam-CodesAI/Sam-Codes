import React from "react";
import Hero from "@/components/Hero";
import TechWave from "@/components/TechWave";
import AboutSection from "@/components/AboutSection";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import ExpertiseSection from "@/components/ExpertiseSection";
import ContactSection from "@/components/ContactSection";
import { projectsData } from "@/data/projects";
import { servicesData } from "@/data/services";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TechWave />
      <AboutSection />
      <ProjectsShowcase projects={projectsData} />
      <ExpertiseSection services={servicesData} />
      <ContactSection />
    </>
  );
}
