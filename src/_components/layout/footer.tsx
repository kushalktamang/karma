"use client";
import type { IconType } from "react-icons";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { IoMail } from "react-icons/io5";

import Cover from "../ui/cover";
import Line from "../ui/line";

interface SocialLink {
  label: string;
  href: string;
  icon: IconType;
}

const links: SocialLink[] = [
  {
    label: "Linkedin",
    href: "https://linkedin.com/in/kushalktamang",
    icon: FaLinkedin,
  },
  {
    label: "Twitter",
    href: "https://x.com/kushalktamang",
    icon: FaTwitter,
  },
  {
    label: "Mail",
    href: "mailto:kushalktamang0926@gmail.com",
    icon: IoMail,
  },
  {
    label: "Github",
    href: "https://github.com/kushalktamang",
    icon: FaGithub,
  },
];

const Footer = () => {
  return (
    <Cover className="font-arimo mt-auto w-full max-w-md opacity-50">
      <Line />
      <div className="mx-auto max-w-185">
        <div className="mb-5 flex flex-col items-center justify-between md:flex-row md:items-center">
          <div className="mt-7 text-sm uppercase">© 2026 Kushal Tamang.</div>

          <div className="flex space-x-2">
            <ul className="mt-1 md:mt-6 flex flex-wrap items-center gap-y-3 font-libron text-sm">
              {links.map(({ label, href, icon: Icon }) => {
                const isExternal = href.startsWith("http");
                return (
                  <li key={label}>
                    <a
                      href={href}
                      {...(isExternal && {
                        target: "_blank",
                        rel: "noopener noreferrer",
                      })}
                      className="group flex items-center justify-center text-sm transition-colors duration-200 sm:p-2 gap-1"
                    >
                      <Icon
                        className="size-4 transition-all duration-200 ease-out group-hover:scale-110 group-hover:rotate-6"
                        aria-hidden="true"
                      />
                      <span
                        className="
                            max-w-0 overflow-hidden whitespace-nowrap
                            opacity-0
                            transition-all duration-200 ease-out
                            group-hover:max-w-15
                            group-hover:opacity-100
                          "
                      >
                        {label}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </Cover>
  );
};

export default Footer;
