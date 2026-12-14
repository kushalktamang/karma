import serverOnly from "server-only";
import { z } from "zod";

void serverOnly;

const WEEKS = 53;
const DAYS = 7;
const FALLBACK_COUNT = 500;

const contributionDaySchema = z.object({
  date: z.string(),
  count: z.number(),
  level: z.number(),
});

const numericOrString = z.union([z.number(), z.string()]);
const totalSchema = z.record(z.string(), numericOrString);

const apiResponseSchema = z.object({
  total: totalSchema,
  contributions: z.array(contributionDaySchema),
});

const level = (week: number, day: number): number => {
  const seed = (week * 31 + day * 17 + 7) % 97;
  const wave = Math.sin(week / 6) * 1.5 + 2;
  const value = (seed % 5) * 0.4 + wave;
  return Math.max(0, Math.min(4, Math.round(value % 5)));
};

const toWeeks = (days: ContributionDay[]): ContributionDay[][] => {
  const weeks: ContributionDay[][] = [];

  for (let index = 0; index < days.length; index += DAYS) {
    weeks.push(days.slice(index, index + DAYS));
  }

  return weeks;
};

const buildFallback = (): ContributionDay[][] =>
  Array.from({ length: WEEKS }, (unusedWeek, weekIndex) =>
    Array.from({ length: DAYS }, (unusedDay, dayIndex) => ({
      date: `fallback-${weekIndex}-${dayIndex}`,
      count: 0,
      level: level(weekIndex, dayIndex),
    })),
  );

const readGithubData = async (username: string): Promise<GithubData> => {
  const response = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
    { next: { revalidate: 3600 } },
  );

  if (!response.ok) {
    throw new Error("Failed to fetch contribution data");
  }

  const payload: unknown = await response.json();
  const { contributions } = apiResponseSchema.parse(payload);

  if (contributions.length === 0) {
    throw new Error("Empty contribution data");
  }

  return {
    weeks: toWeeks(contributions),
    count: contributions.reduce((sum, contribution) => sum + contribution.count, 0),
    isFallback: false,
  };
};

const getGithubData = async (username: string): Promise<GithubData> => {
  try {
    return await readGithubData(username);
  } catch (error: unknown) {
    console.error("Error fetching GitHub graph data:", error);
    return { weeks: buildFallback(), count: FALLBACK_COUNT, isFallback: true };
  }
};

type ContributionDay = z.infer<typeof contributionDaySchema>;

interface GithubData {
  weeks: ContributionDay[][];
  count: number;
  isFallback: boolean;
}

export { getGithubData };
export type { ContributionDay, GithubData };
