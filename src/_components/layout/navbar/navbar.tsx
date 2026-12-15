"use client";

import { LINKS } from "@/___assets/config";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

import AnimatedThemeToggler from "../../ui/theme-toggle";

type NavProps = {
  /** The nav is sitting over a dark cover image, so it uses light text whatever the theme. */
  overCover?: boolean;
};

const ITEM =
  "transition-opacity duration-150 hover:opacity-100 focus-visible:opacity-100 outline-none leading-relaxed tracking-[0.03em]";

function Navbar({ overCover = false }: NavProps) {
  const pathname = usePathname();
  // A project's own page still counts as being in projects.
  const active = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <nav
      aria-label="main"
      // Named for view transitions, so the nav stays in place instead of fading out with the rest of the page.
      className={cn(
        "fixed inset-x-0 top-0 z-30 flex items-center justify-center gap-9 pt-8 max-lg:hidden",
        "font-instrument-serif text-2xl lowercase",
        "transition-colors duration-200 [view-transition-name:site-nav] bg-background",
        overCover ? "text-dark-foreground" : "text-foreground",
      )}
    >
      {LINKS.map(({ label, href }) => (
        <Link
          key={href}
          href={href}
          aria-current={active(href) ? "page" : undefined}
          className={`${ITEM} ${active(href) ? "opacity-100" : "opacity-50"}`}
        >
          {label}
        </Link>
      ))}
      <span className="flex">
        <AnimatedThemeToggler className={`h-9 w-9 ${ITEM} opacity-50`} />
      </span>
    </nav>
  );
}

export default Navbar;
