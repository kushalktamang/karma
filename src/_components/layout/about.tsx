import Cover from "../ui/cover";
import Line from "../ui/line";
import Motion from "../ui/motion";
// import { Socials } from "./socials";

const UNDERLINE =
  "underline decoration-[color-mix(in_srgb,var(--foreground-color)_35%,transparent)] decoration-1 underline-offset-[5px] outline-none transition-opacity duration-150 hover:decoration-foreground focus-visible:decoration-foreground font-arimo";

const About = () => {
  return (
    <Cover className="font-space-grotesk text-md leading-relaxed font-medium w-full max-w-sm md:max-w-md gap-x-4 opacity-50">
      <Line />
      <Motion>
        <p className="mt-4">
          I started programming because I was curious about how to build a website. The deeper I
          went, the more I wanted to know what happens underneath: how servers handle requests, how
          data gets stored, and how the OS schedules processes.
        </p>

        <p className="mt-4">
          Now I’m most at home in the backend with <span className={UNDERLINE}>TypeScript</span> and{" "}
          <span className={UNDERLINE}>Go</span>, building terminal tools and digging into Linux
          internals.
        </p>
        <p className="mt-4">
          Currently building <span className={UNDERLINE}>spirit-healer</span>, a GitHub Action that
          catches docs gone stale after code changes, then updates or flags them.
        </p>
        {/*<Socials className="mt-4" />*/}
      </Motion>
    </Cover>
  );
};

export default About;
