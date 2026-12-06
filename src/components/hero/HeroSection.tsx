"use client";

import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  Download,
  Github,
  Send,
  Mail,
} from "lucide-react";
import { useTranslations } from "next-intl";

const HeroSection = ({
  onVisibilityChange,
}: {
  onVisibilityChange: (visible: boolean) => void;
}) => {
  const t = useTranslations("hero");
  void onVisibilityChange;

  return (
    <section
      id="hero"
      className="relative flex min-h-[720px] items-center overflow-hidden px-4 pt-28 pb-16 sm:px-6 lg:min-h-screen lg:px-10"
    >
      <div className="hero-grid absolute inset-0 opacity-70" />
      <div className="absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/12 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="max-w-3xl"
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-sm font-medium text-primary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {t("availability")}
          </div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-primary">
            {t("eyebrow")}
          </p>
          <h1 className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-7xl">
            Muhammad <span className="text-primary">Abduqayumov</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
            {t("description")}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-5 font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:-translate-y-0.5"
            >
              {t("viewProjects")}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="/cv/Muhammad-Abduqayumov-HH-Resume.pdf"
              download
              className="inline-flex h-12 items-center gap-2 rounded-xl border border-border bg-card px-5 font-semibold transition hover:border-primary/50 hover:bg-primary/5"
            >
              <Download className="h-4 w-4" />
              {t("downloadCv")}
            </a>
          </div>

          <div className="mt-9 flex items-center gap-3">
            <a
              aria-label="GitHub"
              href="https://github.com/muhammad0830"
              target="_blank"
              rel="noreferrer"
              className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card transition hover:border-primary hover:text-primary"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              aria-label="Telegram"
              href="https://t.me/unknown_is_me"
              target="_blank"
              rel="noreferrer"
              className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card transition hover:border-primary hover:text-primary"
            >
              <Send className="h-4 w-4" />
            </a>
            <a
              aria-label="Email"
              href="mailto:abduqayumovm1@gmail.com"
              className="grid h-10 w-10 place-items-center rounded-full border border-border bg-card transition hover:border-primary hover:text-primary"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12 }}
          className="relative"
        >
          <div className="glass-card rounded-[28px] border border-border p-3 shadow-2xl shadow-slate-950/10">
            <div className="rounded-[21px] border border-border bg-card p-5 sm:p-6">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Developer profile
                  </p>
                  <p className="mt-1 font-semibold">Muhammad.dev</p>
                </div>
                <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  {t("available")}
                </span>
              </div>

              <div className="mt-5 space-y-3">
                {(
                  [
                    ["01", "Frontend", "React · Next.js · Vue"],
                    ["02", "Backend", "Node.js · Express · Laravel"],
                    ["03", "Database", "PostgreSQL · MySQL · Prisma"],
                    ["04", "Mobile", "React Native · Expo"],
                  ] as const
                ).map(([number, title, detail]) => (
                  <div
                    key={number}
                    className="group flex items-center gap-4 rounded-2xl border border-border/80 p-4 transition hover:border-primary/40 hover:bg-primary/[0.035]"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                      {number}
                    </span>
                    <div>
                      <p className="font-semibold">{title}</p>
                      <p className="mt-0.5 text-sm text-muted-foreground">
                        {detail}
                      </p>
                    </div>
                    <ArrowDownRight className="ml-auto h-4 w-4 text-muted-foreground transition group-hover:text-primary" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="absolute -bottom-5 -left-4 rounded-2xl border border-border bg-card px-4 py-3 shadow-xl sm:-left-8">
            <p className="text-xs text-muted-foreground">Latest experience</p>
            <p className="mt-1 text-sm font-semibold">
              Japanese software internship
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
