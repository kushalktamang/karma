"use client";

const SOCIALS = [
  { label: "github", href: "https://github.com/kushalktamang" },
  { label: "linkedin", href: "https://www.linkedin.com/in/kushalktamang" },
  { label: "x", href: "https://x.com/kushalktamang" },
];

const UNDERLINE =
  "underline decoration-[color-mix(in_srgb,var(--foreground-color)_35%,transparent)] decoration-1 underline-offset-[5px] outline-none transition-opacity duration-150 hover:decoration-foreground focus-visible:decoration-foreground";

export const QuoteLines = () => (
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

export const Socials = ({ className }: { className?: string }) => (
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
