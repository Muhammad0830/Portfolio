"use client";

import LangChangeButton from "./LangChangeButton";
import ThemeSwitchButton from "./ThemeSwitchButton";
import MenuButton from "./Menu";
import { useTranslations } from "next-intl";

interface NavLinkProps {
  name: string;
  href: string;
}

const Header = () => {
  const t = useTranslations("header");
  const navLinks: NavLinkProps[] = [
    { name: t("home"), href: "#hero" },
    { name: t("about"), href: "#about" },
    { name: t("skills"), href: "#skills" },
    { name: t("projects"), href: "#projects" },
    { name: t("contact"), href: "#contact" },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-100 px-4 py-3 sm:px-6 lg:px-10">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between rounded-2xl border border-border/80 bg-card/85 px-3 shadow-sm backdrop-blur-xl sm:px-4">
        <a href="#hero" className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20">
            MA
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold leading-none">Muhammad A.</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Full-stack developer
            </p>
          </div>
        </a>

        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-xl border border-border/60 bg-background/70 p-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-4 py-2 text-sm font-medium text-muted-foreground transition hover:bg-primary/5 hover:text-foreground"
            >
              {link.name}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <LangChangeButton />
          <ThemeSwitchButton />
        </div>

        <MenuButton navLinks={navLinks} />
      </div>
    </header>
  );
};

export default Header;
