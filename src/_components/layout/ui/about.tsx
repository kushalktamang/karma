import Cover from "./cover";

const About = () => {
  return (
    <Cover className="font-libron">
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone dark:text-gray-300">
        I started programming because I wanted to build a website. The more I learned, the more I
        wanted to know what happens underneath it: how servers handle requests, how the OS schedules
        processes, how data gets stored. Now I’m most at home in the backend, working in{" "}
        <span className="underline text-teal">TypeScript</span> and{" "}
        <span className="underline text-teal">Go</span> , building terminal tools, digging into
        Linux internals, and building AI-powered systems. I still enjoy frontend work, but the
        backend is where I’d choose to spend my time.
      </p>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-stone dark:text-gray-300">
        Currently building <span className="underline text-teal">spirit-healer</span> — a GitHub
        Action that detects stale documentation caused by code changes and automatically updates it
        or flags it for review.
      </p>
    </Cover>
  );
};

export default About;
