import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { rootShare, siteDescription, siteUrl } from "@/lib/seo";


const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mostafa Saleh | Full-Stack Developer (React, Next.js, NestJS, .NET)",
    template: "%s | Mostafa Saleh",
  },
  description: siteDescription,
  applicationName: "Mostafa Saleh Portfolio",
  authors: [{ name: "Mostafa Saleh", url: siteUrl }],
  keywords: [
    "Mostafa Saleh",
    "Full-Stack Developer",
    "React",
    "Next.js",
    "NestJS",
    ".NET",
    "Blazor",
    "Flutter",
  ],
  alternates: { canonical: "/" },
  ...rootShare,
};

export default function RootLayout({ children, }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${outfit.variable} font-inter`}>
        <main className="min-h-dvh w-full max-w-[100vw] bg-background flex flex-col premium-gradient overflow-x-clip isolate">
          <div className="grid-bg fixed inset-0 -z-10 pointer-events-none" aria-hidden />
          <Navbar />
          {children}
        </main>
      </body>
    </html>
  );
}
