import type { Metadata } from "next";
import "./globals.css";

// NOTE: next/font/google (Space Grotesk / Inter / JetBrains Mono) is used in
// development and production once the machine has normal internet access.
// This sandbox has no route to fonts.googleapis.com, so the font loaders are
// swapped for CSS variables pointing at close system-font fallbacks here.
// To restore the intended type pairing, replace this block with:
//
//   import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
//   const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"], weight: ["500","600","700"] });
//   const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["400","500","600"] });
//   const jetbrainsMono = JetBrains_Mono({ variable: "--font-jetbrains-mono", subsets: ["latin"], weight: ["400","500","600"] });
//
// and add `${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`
// back onto the <html> className below.

export const metadata: Metadata = {
  title: "Hema Ramachandran — AI Lab",
  description:
    "Hema Ramachandran — AI & Data Science undergraduate building intelligent systems: data analytics, machine learning, and RAG pipelines.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-background text-text-primary font-sans">
        {children}
      </body>
    </html>
  );
}
