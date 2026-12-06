"use client";

import { useTranslations } from "next-intl";
import SectionTitle from "../SectionTitle";
import projects from "@/data/projects";
import ProjectCard from "./ProjectCard";
import { motion } from "framer-motion";

const ProjectsSection = () => {
  const t = useTranslations("projects");

  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65 }}
      viewport={{ once: true, amount: 0.12 }}
      className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <SectionTitle className="sm:text-left">{t("title")}</SectionTitle>
        <p className="max-w-md text-sm leading-6 text-muted-foreground sm:text-right">
          A selection of web, mobile and enterprise projects built across
          frontend, backend and mobile development.
        </p>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.slice(0, 6).map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </motion.section>
  );
};

export default ProjectsSection;
