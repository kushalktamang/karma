import { Fragment } from "react";

import QuoteSVG from "../svg/quote";
import Cover from "../ui/cover";
import Line from "../ui/line";

const QUOTE_LINES = [
  "Respect The Craft,",
  "Build Obsession With The Basics,",
  "Fall In Love with the Repetition",
];
const AUTHOR = "The Art of Doing Anything Exceptionally Well ( even if you are not pro )";

const Quote = () => {
  return (
    <Cover className="w-full max-w-md">
      <Line />
      <figure className="flex flex-col items-center justify-center text-center p-5 font-space-grotesk">
        <div className="mb-6 opacity-90">
          <QuoteSVG />
        </div>

        <blockquote className="text-[15px] font-medium leading-[1.75] tracking-tight text-background md:text-[16px] dark:text-foreground mb-8">
          &ldquo;
          {QUOTE_LINES.map((line, i) => (
            <Fragment key={line}>
              {i > 0 && <br />}
              {line}
            </Fragment>
          ))}
          &rdquo;
        </blockquote>

        <figcaption className="flex items-center gap-3 mt-2">
          <div className="h-px w-6 bg-background dark:bg-foreground dark:opacity-50" />
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone/60 dark:text-foreground dark:opacity-50 font-space-grotesk">
            {AUTHOR}
          </span>
          <div className="h-px w-6 bg-background dark:bg-foreground dark:opacity-50" />
        </figcaption>
      </figure>
    </Cover>
  );
};

export default Quote;
