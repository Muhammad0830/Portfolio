"use client";

import SectionTitle from "../SectionTitle";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

const skillGroups = [
  {
    title: "Frontend",
    items: [
      "React",
      "Next.js",
      "Vue.js",
      "TypeScript",
      "Tailwind CSS",
      "React Query",
    ],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "PHP", "Laravel", "REST API", "JWT"],
  },
  {
    title: "Mobile",
    items: ["React Native", "Expo", "Mobile UI", "Cross-platform"],
  },
  {
    title: "Database & Tools",
    items: ["PostgreSQL", "MySQL", "Prisma", "Supabase", "Git", "EdgeStore"],
  },
];

const SkillsSection = () => {
  const t = useTranslations("skills");

  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65 }}
      viewport={{ once: true, amount: 0.15 }}
      className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10"
    >
      <SectionTitle>{t("my_skills")}</SectionTitle>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group, index) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: index * 0.07 }}
            viewport={{ once: true }}
            className="rounded-[22px] border border-border bg-card p-5"
          >
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-semibold">{group.title}</h3>
              <span className="grid h-7 w-7 place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                0{index + 1}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-border bg-background px-3 py-2 text-sm text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <div className="rounded-[22px] border border-border bg-card p-5">
          <p className="text-sm font-medium text-primary">Architecture</p>
          <p className="mt-2 text-muted-foreground">
            Clean Architecture · Domain-Driven Design · Monorepo structure ·
            Code review &amp; refactoring
          </p>
        </div>
        <div className="rounded-[22px] border border-border bg-card p-5">
          <p className="text-sm font-medium text-primary">Working style</p>
          <p className="mt-2 text-muted-foreground">
            Plan the architecture first, build carefully, test real flows and
            keep learning through practical projects.
          </p>
        </div>
      </div>
    </motion.section>
  );
};

export default SkillsSection;
