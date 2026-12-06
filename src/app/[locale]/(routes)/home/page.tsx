"use client";

import AboutMeSection from "@/components/about/AboutMeSection";
import ContactSection from "@/components/contact/ContactSection";
import Footer from "@/components/Footer";
import Header from "@/components/header/Header";
import HeroSection from "@/components/hero/HeroSection";
import ProjectsSection from "@/components/projects/ProjectsSection";
import SkillsSection from "@/components/Skills/SkillsSection";

const Page = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <Header />
      <HeroSection onVisibilityChange={() => undefined} />
      <AboutMeSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
      <Footer />
    </main>
  );
};

export default Page;
