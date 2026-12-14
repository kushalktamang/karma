"use client";

import Github from "@/_components/svg/github";
import Verified from "@/_components/svg/verified";

interface links {
  label: string;
  href: string;
}

export const LINKS: links[] = [
  { label: "home", href: "/" },
  { label: "projects", href: "/projects" },
  { label: "tools", href: "/tools" },
  { label: "others", href: "/others" },
];

export const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kushalktamang" },
  { label: "GitHub", href: "https://github.com/kushalktamang" },
];

export const links = [
  {
    label: "Linkedin",
    href: "https://linkedin.com/in/kushalktamang",
    icon: Github,
  },
  {
    label: "Twitter",
    href: "https://x.com/kushalktamang",
    icon: Verified,
  },

  {
    label: "Github",
    href: "https://github.com/kushalktamang",
    icon: Github,
  },
];
