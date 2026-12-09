"use client";

import { LINKS, SOCIAL_LINKS } from "@/___assets/config";
import Github from "@/_components/svg/github";
import { ExternalLink } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { useState } from "react";

import AnimatedThemeToggler from "../ui/theme-toggle";

const fg = "var(--foreground)";
const fgDim = "color-mix(in srgb, var(--foreground) 35%, transparent)";
const fgIcon = "color-mix(in srgb, var(--foreground) 50%, transparent)";
const bg = "var(--background)";
const pillBg = "color-mix(in srgb, var(--foreground) 6%, transparent)";

function MobileNavbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Single persistent pill — always on top */}
      <div className="fixed top-[3vw] left-[3vw] right-[3vw] z-50 lg:hidden rounded-full">
        <button
          onClick={() => setOpen((v) => !v)}
          className="w-full flex items-center justify-between px-[5vw] py-[3.5vw] rounded-full cursor-pointer"
          style={{
            background: pillBg,
          }}
        >
          <span
            className="font-instrument-serif font-normal text-xl tracking-normal text-glitch"
            style={{ color: fg }}
          >
            kushalktamang
          </span>
          <NavToggleIcon isOpen={open} color={fgIcon} />
        </button>
      </div>

      {/* Full screen overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col lg:hidden"
            style={{ backgroundColor: bg }}
          >
            <div className="flex-1 flex flex-col items-center justify-center  gap-[0.5vh]">
              {LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: i * 0.07 + 0.08,
                    duration: 0.28,
                    ease: "easeOut",
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="font-playfairDisplay font-bold text-[14vw] leading-[17vw] block text-center uppercase font-instrument-serif"
                    style={{ color: fg }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="shrink-0 flex justify-center items-center gap-[8vw] pb-[10vh]">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-instrument-serif text-[3.5vw] tracking-wide flex items-center gap-[1.5vw]"
                  style={{ color: fgDim }}
                >
                  {link.label}
                  {link.label === "GitHub" ? (
                    <Github size="3vw" />
                  ) : (
                    <ExternalLink size="3vw" strokeWidth={1.5} />
                  )}
                </a>
              ))}
              <div style={{ color: fgDim }}>
                <AnimatedThemeToggler className="h-10 w-10" />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavToggleIcon({ isOpen, color }: { isOpen: boolean; color: string }) {
  return (
    <motion.div
      animate={{ rotate: isOpen ? 90 : 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      style={{ color }}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-8 w-8"
        aria-hidden="true"
      >
        <motion.path
          d="M4 9V4h5"
          initial={false}
          animate={{ x: isOpen ? 0 : 3, y: isOpen ? 0 : 3 }}
          transition={{ duration: 0.3 }}
        />
        <motion.path
          d="M20 9V4h-5"
          initial={false}
          animate={{ x: isOpen ? 0 : -3, y: isOpen ? 0 : 3 }}
          transition={{ duration: 0.3 }}
        />
        <motion.path
          d="M4 15v5h5"
          initial={false}
          animate={{ x: isOpen ? 0 : 3, y: isOpen ? 0 : -3 }}
          transition={{ duration: 0.3 }}
        />
        <motion.path
          d="M20 15v5h-5"
          initial={false}
          animate={{ x: isOpen ? 0 : -3, y: isOpen ? 0 : -3 }}
          transition={{ duration: 0.3 }}
        />
      </svg>
    </motion.div>
  );
}

export default MobileNavbar;
