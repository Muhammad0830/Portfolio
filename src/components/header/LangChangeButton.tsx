"use client";

import { Check, ChevronDown, Globe } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Link, usePathname } from "@/i18n/navigation";
import { usePathname as nextUsePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

interface LangChangeButtonProps {
  className?: string;
  transformOrigin?:
    | "top"
    | "bottom"
    | "left"
    | "right"
    | "top-right"
    | "bottom-right"
    | "bottom-left"
    | "top-left";
  right?: boolean;
  left?: boolean;
}

const languages = [
  { locale: "en", label: "English", shortLabel: "EN" },
  { locale: "uz", label: "O'zbekcha", shortLabel: "UZ" },
  { locale: "ru", label: "Русский", shortLabel: "RU" },
];

const LangChangeButton = ({
  className,
  right,
  left,
}: LangChangeButtonProps) => {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const nextPathName = nextUsePathname();

  const currentLocale =
    languages.find((language) => nextPathName.includes(`/${language.locale}`))
      ?.locale ?? "en";
  const currentLanguage =
    languages.find((language) => language.locale === currentLocale) ??
    languages[0];

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div ref={menuRef} className="relative flex items-center">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-border bg-card px-2.5 text-sm font-semibold text-foreground shadow-sm transition-all hover:border-primary/40 hover:bg-primary/5",
          open && "border-primary/40 bg-primary/5",
          className,
        )}
      >
        <Globe className="h-4 w-4 text-primary" />
        <span className="hidden min-[420px]:inline lg:hidden xl:inline">
          {currentLanguage.shortLabel}
        </span>
        <ChevronDown
          className={cn(
            "h-3.5 w-3.5 text-muted-foreground transition-transform",
            open && "rotate-180",
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className={cn(
              "absolute top-[calc(100%+10px)] z-[200] w-44 overflow-hidden rounded-2xl border border-border bg-card p-1.5 shadow-2xl shadow-slate-950/15",
              right
                ? "right-0 origin-top-right"
                : left
                  ? "left-0 origin-top-left"
                  : "right-0 origin-top-right",
            )}
          >
            <p className="px-3 pb-1.5 pt-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Language
            </p>

            {languages.map((language) => {
              const isActive = language.locale === currentLocale;

              return (
                <Link
                  key={language.locale}
                  role="menuitem"
                  href={pathname}
                  locale={language.locale}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-foreground hover:bg-primary/5 hover:text-primary",
                  )}
                >
                  <span>{language.label}</span>
                  {isActive && <Check className="h-4 w-4" />}
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LangChangeButton;
