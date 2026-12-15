"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState } from "react";

type CardKey = "Kushal" | "TypeScript" | "Go" | "spirit-healer" | "resume";

type CardData = {
  key: CardKey;
  imgSrc: string;
  rotate: number;
};

const CARDS: Record<CardKey, CardData> = {
  Kushal: {
    key: "Kushal",
    imgSrc: "/kushal.JPG",
    rotate: -1,
  },
  TypeScript: {
    key: "TypeScript",
    imgSrc: "/typescript.svg",
    rotate: 2,
  },
  Go: {
    key: "Go",
    imgSrc: "/go.svg",
    rotate: -2,
  },
  "spirit-healer": {
    key: "spirit-healer",
    imgSrc: "/spirit-healer.png",
    rotate: -2,
  },
  resume: {
    key: "resume",
    imgSrc: "/meta/resume.webp",
    rotate: 0,
  },
};

const CARD_W = 168;
const CARD_H = 136;

const SVGFilter = ({ id }: { id: string }) => (
  <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
    <defs>
      <filter id={id} x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur" />
        <feColorMatrix
          in="blur"
          type="matrix"
          values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -12"
          result="goo"
        />
        <feComposite in="SourceGraphic" in2="goo" operator="atop" />
      </filter>
    </defs>
  </svg>
);

type AnchorRect = {
  x: number;
  y: number;
  w: number;
  h: number;
};

const LiquidHoverPreview = () => {
  const filterId = `gooey-text-${useId()}`;
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeCard, setActiveCard] = useState<CardData | null>(null);
  const [anchor, setAnchor] = useState<AnchorRect>({ x: 0, y: 0, w: 0, h: 0 });

  const handleEnter = (key: CardKey, e: React.MouseEvent<HTMLSpanElement>) => {
    const container = containerRef.current;
    if (!container) return;

    const cRect = container.getBoundingClientRect();
    const wRect = e.currentTarget.getBoundingClientRect();

    setAnchor({
      x: wRect.left - cRect.left,
      y: wRect.top - cRect.top,
      w: wRect.width,
      h: wRect.height,
    });
    setActiveCard(CARDS[key]);
  };

  const handleLeave = () => setActiveCard(null);

  // Always place centered above the hovered word
  const cardX = anchor.x + anchor.w / 2 - CARD_W / 2;
  const cardY = anchor.y - CARD_H - 14;

  // Origin centered inside the word when emerging/collapsing
  const originX = anchor.x + anchor.w / 2 - CARD_W / 2;
  const originY = anchor.y + anchor.h / 2 - CARD_H / 2;

  // Small seed droplet at the word center so the card stretches out of the word
  const seedSize = 22;
  const seedX = anchor.x + anchor.w / 2 - seedSize / 2;
  const seedY = anchor.y + anchor.h / 2 - seedSize / 2;

  const spring = {
    type: "spring" as const,
    stiffness: 260,
    damping: 22,
    mass: 0.9,
  };

  return (
    <div ref={containerRef} className="relative z-50 overflow-visible">
      <SVGFilter id={filterId} />

      {/* ── 1. GOOEY LIQUID LAYER ───────────────────────────────────── */}
      <div
        aria-hidden="true"
        style={{ filter: `url(#${filterId})` }}
        className="pointer-events-none absolute inset-0 z-40 overflow-visible"
      >
        <AnimatePresence>
          {activeCard && (
            <>
              <motion.div
                key={`goo-seed-${activeCard.key}`}
                initial={{ opacity: 0.9, x: seedX, y: seedY, scale: 1 }}
                animate={{ opacity: 0, x: seedX, y: seedY - 12, scale: 0.2 }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                style={{ width: seedSize, height: seedSize }}
                className="absolute top-0 left-0 rounded-full bg-neutral-500 dark:bg-neutral-100"
              />

              <motion.div
                key={`goo-card-${activeCard.key}`}
                initial={{
                  opacity: 0,
                  x: originX,
                  y: originY,
                  scale: 0.2,
                  rotate: 0,
                }}
                animate={{
                  opacity: 1,
                  x: cardX,
                  y: cardY,
                  scale: 1,
                  rotate: activeCard.rotate,
                }}
                exit={{
                  opacity: 0,
                  x: originX,
                  y: originY,
                  scale: 0.2,
                  rotate: 0,
                }}
                transition={spring}
                style={{ width: CARD_W, height: CARD_H }}
                className="absolute top-0 left-0 rounded-2xl bg-neutral-900 dark:bg-neutral-100"
              />
            </>
          )}
        </AnimatePresence>
      </div>

      {/* ── 2. SHARP IMAGE OVERLAY ──────────────────────────────────── */}
      <AnimatePresence>
        {activeCard && (
          <motion.div
            key={`sharp-card-${activeCard.key}`}
            initial={{
              opacity: 0,
              x: originX,
              y: originY,
              scale: 0.2,
              rotate: 0,
            }}
            animate={{
              opacity: 1,
              x: cardX,
              y: cardY,
              scale: 1,
              rotate: activeCard.rotate,
            }}
            exit={{
              opacity: 0,
              x: originX,
              y: originY,
              scale: 0.2,
              rotate: 0,
            }}
            transition={spring}
            style={{ width: CARD_W, height: CARD_H }}
            className="pointer-events-none absolute top-0 left-0 z-50 flex flex-col p-1.5"
          >
            <div className="relative h-full w-full overflow-hidden rounded-xl bg-neutral-800 dark:bg-neutral-200">
              <Image
                src={activeCard.imgSrc}
                alt={activeCard.key}
                fill
                sizes={`${CARD_W}px`}
                className="object-cover"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── 3. PARAGRAPH TEXT ───────────────────────────────────────── */}
      <div className="relative z-20 mt-5 flex flex-col gap-5 leading-relaxed text-neutral-600 dark:text-neutral-400">
        <div>
          <p>
            Hey! I&apos;m{" "}
            <HoverTrigger
              word="Kushal"
              onMouseEnter={(e) => handleEnter("Kushal", e)}
              onMouseLeave={handleLeave}
            />
            , I started <SelectionBadge color="blue">programming</SelectionBadge> because I was
            curious about how to build a <SelectionBadge color="cyan">website</SelectionBadge>. The
            deeper I went, the more I wanted to know what happens underneath: how{" "}
            <SelectionBadge color="amber">servers</SelectionBadge> handle requests, how{" "}
            <SelectionBadge color="emerald">data</SelectionBadge> gets stored, and how the OS
            schedules processes.
          </p>
        </div>

        <p className="mt-4">
          Now I’m most at home in the <SelectionBadge color="purple">backend</SelectionBadge> with{" "}
          <HoverTrigger
            word="TypeScript"
            onMouseEnter={(e) => handleEnter("TypeScript", e)}
            onMouseLeave={handleLeave}
          />{" "}
          and{" "}
          <HoverTrigger
            word="Go"
            onMouseEnter={(e) => handleEnter("Go", e)}
            onMouseLeave={handleLeave}
          />
          , building <SelectionBadge color="indigo">terminal tools</SelectionBadge> and digging into{" "}
          <SelectionBadge color="rose">Linux internals</SelectionBadge>.
        </p>

        <p>
          Currently building{" "}
          <HoverTrigger
            word="spirit-healer"
            onMouseEnter={(e) => handleEnter("spirit-healer", e)}
            onMouseLeave={handleLeave}
          />
          , a <SelectionBadge color="purple">GitHub Action</SelectionBadge> that catches docs gone
          stale after code changes, then updates or flags them.
        </p>

        <p>
          Get my formal <SelectionBadge color="amber">resume</SelectionBadge>{" "}
          <Link href="/resume">
            <HoverTrigger
              word="here."
              onMouseEnter={(e) => handleEnter("resume", e)}
              onMouseLeave={handleLeave}
            />
          </Link>
        </p>
      </div>
    </div>
  );
};

/* ── Selection Box Hover Effect ─────────────────────────────────────── */

type BadgeColor = "blue" | "emerald" | "purple" | "amber" | "rose" | "cyan" | "indigo";

const BADGE_STYLES: Record<BadgeColor, { border: string; handle: string; bg: string }> = {
  blue: {
    border: "border-blue-600",
    handle: "bg-blue-500",
    bg: "bg-blue-500/5",
  },
  emerald: {
    border: "border-emerald-600",
    handle: "bg-emerald-500",
    bg: "bg-emerald-500/5",
  },
  purple: {
    border: "border-purple-600",
    handle: "bg-purple-500",
    bg: "bg-purple-500/5",
  },
  amber: {
    border: "border-amber-600",
    handle: "bg-amber-500",
    bg: "bg-amber-500/5",
  },
  rose: {
    border: "border-rose-600",
    handle: "bg-rose-500",
    bg: "bg-rose-500/5",
  },
  cyan: {
    border: "border-cyan-600",
    handle: "bg-cyan-500",
    bg: "bg-cyan-500/5",
  },
  indigo: {
    border: "border-indigo-600",
    handle: "bg-indigo-500",
    bg: "bg-indigo-500/5",
  },
};

const SelectionBadge = ({
  children,
  color = "blue",
}: {
  children: React.ReactNode;
  color?: BadgeColor;
}) => {
  const [hovered, setHovered] = useState(false);
  const styles = BADGE_STYLES[color];

  return (
    <span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative inline-block cursor-default px-1 py-0.5 transition-colors duration-200 hover:text-neutral-900 dark:hover:text-neutral-100"
    >
      <AnimatePresence>
        {hovered && (
          <motion.span
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 border ${styles.border} ${styles.bg}`}
          >
            <span className={`absolute -top-0.5 -left-0.5 size-1 ${styles.handle}`} />
            <span className={`absolute -top-0.5 -right-0.5 size-1 ${styles.handle}`} />
            <span className={`absolute -bottom-0.5 -left-0.5 size-1 ${styles.handle}`} />
            <span className={`absolute -right-0.5 -bottom-0.5 size-1 ${styles.handle}`} />
          </motion.span>
        )}
      </AnimatePresence>
      <span className="relative z-10">{children}</span>
    </span>
  );
};

/* ── Image Preview Trigger ──────────────────────────────────────────── */

const HoverTrigger = ({
  word,
  onMouseEnter,
  onMouseLeave,
}: {
  word: string;
  onMouseEnter: (e: React.MouseEvent<HTMLSpanElement>) => void;
  onMouseLeave: () => void;
}) => {
  return (
    <span
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="relative inline-block cursor-pointer font-medium text-neutral-900 underline decoration-neutral-400/60 decoration-dashed underline-offset-4 dark:text-neutral-100"
    >
      {word}
    </span>
  );
};

export default LiquidHoverPreview;
