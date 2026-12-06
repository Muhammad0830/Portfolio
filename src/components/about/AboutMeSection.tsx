"use client";

import SectionTitle from "../SectionTitle";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  GraduationCap,
  Languages,
} from "lucide-react";
import { useTranslations } from "next-intl";

const AboutMeSection = () => {
  const t = useTranslations("about");

  const facts = [
    {
      icon: BriefcaseBusiness,
      label: t("experience"),
      value: "IB Systems · 2026",
    },
    {
      icon: GraduationCap,
      label: t("education"),
      value: "Japan Digital University",
    },
    { icon: Languages, label: t("languages"), value: "UZ · EN · JP" },
  ];

  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65 }}
      viewport={{ once: true, amount: 0.15 }}
      className="mx-auto min-h-[680px] max-w-7xl px-4 py-24 sm:px-6 lg:px-10"
    >
      <SectionTitle>{t("section_title")}</SectionTitle>

      <div className="mt-12 grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="rounded-[28px] border border-border bg-card p-6 sm:p-8">
          <p className="max-w-3xl text-base leading-7 text-foreground sm:text-lg sm:leading-8">
            {t("about_me_text")}
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-primary/5 p-5">
              <p className="text-sm font-semibold text-primary">Frontend</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                React, Next.js, Vue.js, TypeScript and Tailwind CSS for
                polished, responsive experiences.
              </p>
            </div>
            <div className="rounded-2xl bg-primary/5 p-5">
              <p className="text-sm font-semibold text-primary">Backend</p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Node.js, Express, PHP and Laravel with REST APIs, JWT and
                structured architecture.
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
            >
              {t("see_work_btn")} <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="/cv/Muhammad-Abduqayumov-HH-Resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-semibold transition hover:border-primary/50"
            >
              {t("download_cv_btn")}
            </a>
          </div>
        </div>

        <div className="grid gap-3">
          {facts.map(({ icon: Icon, label, value }) => (
            <div
              key={label}
              className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5"
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {label}
                </p>
                <p className="mt-1 font-semibold">{value}</p>
              </div>
            </div>
          ))}

          <div className="rounded-2xl border border-border bg-card p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Certifications
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <span className="rounded-full bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
                JLPT N2
              </span>
              <span className="rounded-full bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
                IELTS 6.5
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default AboutMeSection;
