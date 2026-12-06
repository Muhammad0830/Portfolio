"use client";

import { useTranslations } from "next-intl";
import SectionTitle from "../SectionTitle";
import { motion } from "framer-motion";
import { Mail, Send, Phone } from "lucide-react";

const ContactSection = () => {
  const t = useTranslations("contact");

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65 }}
      viewport={{ once: true, amount: 0.15 }}
      className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10"
    >
      <SectionTitle>{t("title")}</SectionTitle>

      <div className="mt-12 overflow-hidden rounded-[28px] border border-border bg-card">
        <div className="p-6 sm:p-8">
          <p className="text-2xl font-semibold">{t("description_1")}</p>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            {t("description_2")}
          </p>

          <div className="mt-8 grid gap-3 md:grid-cols-3">
            <a
              href="mailto:abduqayumovm1@gmail.com"
              className="flex items-center gap-3 rounded-xl border border-border p-4 transition hover:border-primary/40"
            >
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                <Mail className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="mt-1 text-sm font-semibold">
                  abduqayumovm1@gmail.com
                </p>
              </div>
            </a>
            <a
              href="tel:+998944101551"
              className="flex items-center gap-3 rounded-xl border border-border p-4 transition hover:border-primary/40"
            >
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                <Phone className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs text-muted-foreground">Phone</p>
                <p className="mt-1 text-sm font-semibold">+998 94 410 15 51</p>
              </div>
            </a>
            <a
              href="https://t.me/unknown_is_me"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl border border-border p-4 transition hover:border-primary/40"
            >
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                <Send className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs text-muted-foreground">Telegram</p>
                <p className="mt-1 text-sm font-semibold">@unknown_is_me</p>
              </div>
            </a>
          </div>

          {/* Contact form temporarily disabled until email delivery is configured:
          <form ...>Name, Email, Message and Submit</form>
          */}
        </div>
      </div>
    </motion.section>
  );
};

export default ContactSection;
