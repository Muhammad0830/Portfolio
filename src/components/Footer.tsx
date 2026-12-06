"use client";

import { useTranslations } from "next-intl";

const Footer = () => {
  const t = useTranslations();

  return (
    <footer className="border-t border-border px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
        <div>
          <p className="font-semibold">Muhammad Abduqayumov</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Full-stack developer
          </p>
        </div>
        <p className="text-sm text-muted-foreground">{t("copyright")}</p>
      </div>
    </footer>
  );
};

export default Footer;
