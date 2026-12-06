"use client";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import LangChangeButton from "./LangChangeButton";
import ThemeSwitchButton from "./ThemeSwitchButton";

interface navLinksProps {
  name: string;
  href: string;
}

const MenuButton = ({ navLinks }: { navLinks: navLinksProps[] }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative flex sm:hidden">
      <motion.button
        onClick={() => setOpen(true)}
        initial={{ scale: 1 }}
        whileTap={{ scale: 0.9 }}
        className="cursor-pointer rounded-sm border border-foreground/20 p-1"
      >
        <Menu className="h-5 w-5" />
      </motion.button>

      <motion.div
        initial={{ x: "100%", opacity: 0 }}
        animate={open ? { x: 0, opacity: 1 } : { x: "100%", opacity: 0 }}
        transition={{ duration: 0.3, type: "tween" }}
        className="fixed inset-0 z-999 flex flex-col items-center justify-center gap-2 rounded-sm border border-foreground/20 bg-background/10 p-2 shadow-lg backdrop-blur-md"
      >
        <div className="absolute right-5 top-5 flex flex-col gap-2">
          <motion.button
            initial={{ scale: 1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setOpen(false)}
            className="cursor-pointer rounded-md border border-red-600 p-1.5 text-red-600"
          >
            <X className="h-6 w-6" />
          </motion.button>
          <ThemeSwitchButton className="border-foreground/20 bg-foreground/10" />
          <LangChangeButton
            className="border-foreground/20 bg-foreground/10"
            transformOrigin="top-right"
            right
          />
        </div>

        <div className="flex flex-col items-center gap-2 text-2xl">
          {navLinks.map(({ name, href }) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {name}
            </a>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default MenuButton;
