import Cover from "../ui/cover";
import Line from "../ui/line";
import Motion from "../ui/motion";
import LiquidHoverPreview from "./liquid-preview";
// import { Socials } from "./socials";

// const UNDERLINE =
//   "underline decoration-[color-mix(in_srgb,var(--foreground-color)_35%,transparent)] decoration-1 underline-offset-[5px] outline-none transition-opacity duration-150 hover:decoration-foreground focus-visible:decoration-foreground font-arimo";

const About = () => {
  return (
    <Cover className="font-space-grotesk text-md leading-relaxed font-medium w-full max-w-xs sm:max-w-md md:max-w-md gap-x-4">
      <Line />
      <Motion>
        <LiquidHoverPreview />
      </Motion>
    </Cover>
  );
};

export default About;
