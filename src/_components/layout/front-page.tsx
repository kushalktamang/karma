"use client";
import { motion } from "motion/react";
import Image from "next/image";

import Container from "./container";

const SOCIALS = [
  { label: "github", href: "https://github.com/kushalktamang" },
  { label: "linkedin", href: "https://www.linkedin.com/in/kushalktamang" },
  { label: "x", href: "https://x.com/kushalktamang" },
];

const UNDERLINE =
  "underline decoration-[color-mix(in_srgb,var(--foreground-color)_35%,transparent)] decoration-1 underline-offset-[5px] outline-none transition-opacity duration-150 hover:decoration-foreground focus-visible:decoration-foreground";

const QuoteLines = () => (
  <>
    Respect The Craft,
    <br />
    Build Obsession With The Basics,
    <br />
    Fall In Love with the Repetition.
    <span
      aria-hidden="true"
      className="ml-1 inline-block h-[1em] w-[0.1em] translate-y-[0.15em] animate-blink bg-foreground motion-reduce:animate-none"
    />
  </>
);

const Socials = ({ className }: { className?: string }) => (
  <p className={className}>
    {SOCIALS.map(({ label, href }, i) => (
      <span key={label}>
        {i > 0 && <span className="opacity-40 m-1"> / </span>}
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${UNDERLINE} opacity-40 hover:opacity-100 focus-visible:opacity-100 font-instrument-serif`}
        >
          {label}
        </a>
      </span>
    ))}
  </p>
);
const FrontPage = () => (
  <>
    {mobilePage()}
    {desktopPage()}
  </>
);

const desktopPage = () => {
  return (
    <Container
      as="header"
      className="relative flex h-full flex-col justify-end gap-10 max-lg:hidden bg-transparent pb-32 pt-32 [@media(max-height:720px)]:gap-6 [@media(max-height:720px)]:pb-12 [@media(max-height:720px)]:pt-20"
    >
      <motion.div
        className="group relative aspect-square w-20 shrink-0 sm:w-30"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="absolute inset-0 translate-x-1 translate-y-1 border border-stone-700 opacity-70 transition duration-700 group-hover:translate-x-2 group-hover:translate-y-2 group-hover:opacity-40" />

        <div className="border-stone-600 p-1 absolute top-0 left-0 h-full w-full border">
          <div className="relative size-full overflow-hidden border border-stone-600">
            <Image
              src="/profile.svg"
              alt="kushal"
              width={50}
              height={50}
              className="size-full object-top object-cover"
            />

            {/* CRT scanline overlay */}
            <div className="absolute inset-0 pointer-events-none rounded-xl overflow-hidden opacity-[0.18] group-hover:opacity-30 transition-opacity bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-size-[100%_4px]">
              <div className="absolute inset-0 h-1 bg-white/20 blur-[1px] animate-scanline" />
            </div>
          </div>
        </div>
      </motion.div>
      <motion.blockquote
        className="font-instrument-serif text-xl lowercase leading-relaxed tracking-[0.02em]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ duration: 0.4 }}
      >
        <QuoteLines />
      </motion.blockquote>
      <motion.div
        data-koi-avoid
        className="max-w-216 font-instrument-serif text-xl flex flex-col gap-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <h1>Hey, I&apos;m Kushal.</h1>
        <p className="font-instrument-serif opacity-40">
          Self-taught developer focused on backend and AI engineering.
        </p>
        <p>Currently building quillcode, a terminal app inspired by opencode.</p>
        <p>
          I work mostly in TypeScript and Go, and like digging into Linux internals and terminal
          tooling.
        </p>
        <Socials className="mt-[1.5vh]" />
      </motion.div>
    </Container>
  );
};

const mobilePage = () => {
  return (
    // Top padding clears the floating nav pill.
    <Container
      as="header"
      className="flex h-full flex-col justify-end gap-8 lg:hidden bg-transparent pb-12 pt-28 font-geistMono text-foreground [@media(max-height:640px)]:gap-5 [@media(max-height:640px)]:pb-8"
    >
      <motion.div
        className="group relative aspect-square w-20 shrink-0 sm:w-30"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="absolute inset-0 translate-x-1 translate-y-1 border border-stone-700 opacity-70 transition duration-700 group-hover:translate-x-2 group-hover:translate-y-2 group-hover:opacity-40" />

        <div className="border-stone-600 p-1 absolute top-0 left-0 h-full w-full border">
          <div className="relative size-full overflow-hidden border border-stone-600">
            <Image
              src="/profile.svg"
              alt="kushal"
              width={50}
              height={50}
              className="size-full object-top object-cover"
            />

            {/* CRT scanline overlay */}
            <div className="absolute inset-0 pointer-events-none rounded-xl overflow-hidden opacity-[0.18] group-hover:opacity-30 transition-opacity bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-size-[100%_4px]">
              <div className="absolute inset-0 h-1 bg-white/20 blur-[1px] animate-scanline" />
            </div>
          </div>
        </div>
      </motion.div>
      <motion.blockquote
        data-koi-avoid
        className="text-[13px] lowercase leading-relaxed tracking-[0.02em]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ duration: 0.4 }}
      >
        <QuoteLines />
      </motion.blockquote>
      <motion.div
        data-koi-avoid
        className="flex flex-col gap-3 text-[14px] leading-[1.6]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, delay: 0.2 }}
      >
        <h1>Hey, I&apos;m Kushal.</h1>
        <p className="font-instrument-serif opacity-40">
          Self-taught developer focused on backend and AI engineering.
        </p>
        <p>Currently building quillcode, a terminal app inspired by opencode.</p>
        <p>
          I work mostly in TypeScript and Go, and like digging into Linux internals and terminal
          tooling.
        </p>
        <Socials className="mt-[1.5vh]" />
      </motion.div>
    </Container>
  );
};

export default FrontPage;
