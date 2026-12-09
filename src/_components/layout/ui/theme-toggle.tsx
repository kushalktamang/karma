"use client";

import { cn } from "@/lib/utils";
import { Variants } from "motion";
import { motion } from "motion/react";
import { useTheme } from "next-themes";
import { useCallback, useRef, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

const DURATION = 0.5;

// theme switcher amination
const SUN_PATHS = [
  "M12.4058 17.7625C15.1672 17.7625 17.4058 15.5239 17.4058 12.7625C17.4058 10.0011 15.1672 7.76251 12.4058 7.76251C9.64434 7.76251 7.40576 10.0011 7.40576 12.7625C7.40576 15.5239 9.64434 17.7625 12.4058 17.7625Z",
  "M12.4058 1.76251V3.76251",
  "M12.4058 21.7625V23.7625",
  "M4.62598 4.98248L6.04598 6.40248",
  "M18.7656 19.1225L20.1856 20.5425",
  "M1.40576 12.7625H3.40576",
  "M21.4058 12.7625H23.4058",
  "M4.62598 20.5425L6.04598 19.1225",
  "M18.7656 6.40248L20.1856 4.98248",
] as const;

const MOON_PATH =
  "M21.1918 13.2013C21.0345 14.9035 20.3957 16.5257 19.35 17.8781C18.3044 19.2305 16.8953 20.2571 15.2875 20.8379C13.6797 21.4186 11.9398 21.5294 10.2713 21.1574C8.60281 20.7854 7.07479 19.9459 5.86602 18.7371C4.65725 17.5283 3.81774 16.0003 3.4457 14.3318C3.07367 12.6633 3.18451 10.9234 3.76526 9.31561C4.346 7.70783 5.37263 6.29868 6.72501 5.25307C8.07739 4.20746 9.69959 3.56862 11.4018 3.41132C10.4052 4.75958 9.92564 6.42077 10.0503 8.09273C10.175 9.76469 10.8957 11.3364 12.0812 12.5219C13.2667 13.7075 14.8384 14.4281 16.5104 14.5528C18.1823 14.6775 19.8435 14.1979 21.1918 13.2013Z";

const sunVariants: Variants = {
  checked: { pathLength: 0, scale: 0 },
  unchecked: { pathLength: 1, scale: 1 },
};
const moonVariants: Variants = {
  checked: { pathLength: 1, scale: 1 },
  unchecked: { pathLength: 0, scale: 0 },
};

const SolarSwitch = ({ isDark }: { isDark: boolean }) => (
  <motion.svg
    width="20"
    height="20"
    viewBox="0 0 25 25"
    fill="none"
    aria-hidden="true"
    initial={false}
    animate={isDark ? "unchecked" : "checked"}
  >
    {SUN_PATHS.map((d) => (
      <motion.path
        key={d}
        d={d}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        variants={sunVariants}
        transition={{ duration: DURATION }}
        style={{ transformOrigin: "center" }}
      />
    ))}
    <motion.path
      d={MOON_PATH}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      variants={moonVariants}
      transition={{ duration: DURATION }}
      style={{ transformOrigin: "center" }}
    />
  </motion.svg>
);

interface AnimatedThemeTogglerProps {
  className?: string;
  onToggle?: () => void;
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { ready: Promise<void> };
};

const animateThemeTransition = (button: HTMLButtonElement) => {
  const { left, top, width, height } = button.getBoundingClientRect();
  const centerX = left + width / 2;
  const centerY = top + height / 2;
  const maxDistance = Math.hypot(
    Math.max(centerX, window.innerWidth - centerX),
    Math.max(centerY, window.innerHeight - centerY),
  );

  document.documentElement.animate(
    {
      clipPath: [
        `circle(0px at ${centerX}px ${centerY}px)`,
        `circle(${maxDistance}px at ${centerX}px ${centerY}px)`,
      ],
    },
    {
      duration: 700,
      easing: "ease-in-out",
      pseudoElement: "::view-transition-new(root)",
    },
  );
};

const AnimatedThemeToggler = ({ className, onToggle }: AnimatedThemeTogglerProps) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );
  const darkMode = mounted && resolvedTheme === "dark";

  const handleToggle = useCallback(async () => {
    const button = buttonRef.current;
    if (button === null) {
      return;
    }

    onToggle?.();
    const nextIsDark = resolvedTheme !== "dark";
    const updateTheme = () => {
      flushSync(() => {
        setTheme(nextIsDark ? "dark" : "light");
      });
    };
    const transitionDocument = document as ViewTransitionDocument;
    const transition = transitionDocument.startViewTransition;
    const reduceMotion = globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (transition === undefined || reduceMotion) {
      updateTheme();
      return;
    }

    await transition.call(transitionDocument, updateTheme).ready;
    animateThemeTransition(button);
  }, [onToggle, resolvedTheme, setTheme]);

  return (
    <button
      ref={buttonRef}
      onClick={() => {
        void handleToggle();
      }}
      aria-label={`Switch to ${darkMode ? "light" : "dark"} theme`}
      aria-pressed={darkMode}
      className={cn(
        "flex items-center justify-center rounded-full p-2 outline-none focus:outline-none active:outline-none focus:ring-0 cursor-pointer",
        className,
      )}
      type="button"
    >
      <SolarSwitch isDark={darkMode} />
    </button>
  );
};

export default AnimatedThemeToggler;
