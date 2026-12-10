import { site } from "@/___assets/site";
import { buildMetadata } from "@/lib/metadata";

import "./globals.css";
import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { Arimo, Instrument_Serif, Space_Grotesk } from "next/font/google";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
});

const arimo = Arimo({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-arimo",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | ${site.role}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.userName,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: ["software engineer", "software developer", "React", "Next.js"],
  formatDetection: { email: false, address: false, telephone: false },
  ...buildMetadata({
    title: `${site.name} | ${site.role}`,
    description: site.description,
    path: "/",
  }),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // next-themes sets the theme class on <html> before React hydrates, which React would otherwise flag.
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${arimo.variable} ${spaceGrotesk.variable} ${instrumentSerif.variable}  h-full antialiased min-h-full flex flex-col`}
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          storageKey="theme"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
