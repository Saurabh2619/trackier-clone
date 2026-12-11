import type { Metadata } from "next";
import { Urbanist } from "next/font/google";
import { Suspense } from "react";
import { NavProgress } from "@/components/enhance/NavProgress";
import "./globals.css";

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Trackier | Partner Marketing Platform",
    template: "%s | Trackier",
  },
  description:
    "One platform, multiple solutions for brands: track, manage, automate and protect your partner and affiliate marketing.",
  // Assignment recreation that uses Trackier's own assets: keep it out of search results.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${urbanist.variable} h-full antialiased`}>
      {/* suppressHydrationWarning: extensions such as ColorZilla add attributes to <body> before React loads. */}
      <body className="flex min-h-full flex-col font-sans" suppressHydrationWarning>
        <Suspense fallback={null}>
          <NavProgress />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
